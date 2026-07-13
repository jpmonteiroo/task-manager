require "rails_helper"

RSpec.describe Tasks::Create do
  it "creates a task and its event" do
    user = create(:user)
    project = create(:project, user: user)

    task = described_class.new(
      project: project,
      user: user,
      attributes: { title: "New task" }
    ).call

    expect(task).to be_persisted
    expect(task.task_events.sole).to have_attributes(event_type: "task_created")
  end

  it "rolls the task back when recording the event fails" do
    user = create(:user)
    project = create(:project, user: user)
    allow_any_instance_of(TaskEvent).to receive(:save!).and_raise("event failed")

    expect {
      described_class.new(
        project: project,
        user: user,
        attributes: { title: "New task" }
      ).call
    }.to raise_error("event failed")

    expect(project.tasks.reload).to be_empty
  end
end
