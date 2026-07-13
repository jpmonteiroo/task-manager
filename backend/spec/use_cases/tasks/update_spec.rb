require "rails_helper"

RSpec.describe Tasks::Update do
  it "updates a task and records its changes" do
    task = create(:task)
    user = task.project.user
    original_title = task.title

    described_class.new(
      task: task,
      user: user,
      attributes: { title: "Updated task" }
    ).call

    event = task.task_events.sole
    expect(task.reload.title).to eq("Updated task")
    expect(event).to have_attributes(event_type: "task_updated")
    expect(event.metadata.fetch("changes").fetch("title"))
      .to eq("from" => original_title, "to" => "Updated task")
  end

  it "does not record an event when nothing changes" do
    task = create(:task)

    described_class.new(
      task: task,
      user: task.project.user,
      attributes: { title: task.title }
    ).call

    expect(task.task_events).to be_empty
  end
end
