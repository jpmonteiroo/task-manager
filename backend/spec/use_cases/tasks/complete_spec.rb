require "rails_helper"

RSpec.describe Tasks::Complete do
  describe "#call" do
    it "completes the task" do
      user = create(:user)
      project = create(:project, user: user)
      task = create(:task, project: project, kind: "feature")

      described_class.new(task: task, user: user).call

      expect(task.reload.status).to eq("completed")
      expect(task.completed_at).to be_present
    end

    it "creates only the task completion event with complete metadata" do
      user = create(:user)
      project = create(:project, user: user)
      task = create(:task, project: project, kind: "bug")

      expect {
        described_class.new(task: task, user: user).call
      }.to change(TaskEvent, :count).by(1)

      event = task.task_events.reload.sole
      expect(event).to have_attributes(event_type: "task_completed")
      expect(event.metadata).to include(
        "kind" => "bug",
        "message" => "Bug fixed and closed",
        "occurred_at" => task.completed_at.as_json,
        "actor" => { "id" => user.id, "name" => user.name }
      )
    end

    it "does not complete a task more than once" do
      user = create(:user)
      task = create(:task, project: create(:project, user: user), status: "completed")
      event_count = TaskEvent.count

      expect {
        described_class.new(task: task, user: user).call
      }.to raise_error(ActiveRecord::RecordInvalid, /cannot transition/)

      expect(TaskEvent.count).to eq(event_count)
    end

    it "rolls the completion back when recording the event fails" do
      user = create(:user)
      task = create(:task, project: create(:project, user: user))
      event_recorder = class_double(TaskEvents::Recorder)

      allow(event_recorder).to receive(:call).and_raise("recording failed")

      expect {
        described_class.new(
          task: task,
          user: user,
          event_recorder: event_recorder
        ).call
      }.to raise_error("recording failed")

      expect(task.reload).to have_attributes(status: "pending", completed_at: nil)
      expect(task.task_events).to be_empty
    end

    it "fails explicitly when the task kind is unknown" do
      user = create(:user)
      task = create(:task, project: create(:project, user: user))
      task.update_column(:kind, "unknown")

      expect {
        described_class.new(task: task, user: user).call
      }.to raise_error(KeyError, /unknown/)
    end
  end
end
