require "rails_helper"

RSpec.describe Tasks::Comments::Create do
  it "creates a comment and its event" do
    task = create(:task)
    user = task.project.user

    comment = described_class.new(
      task: task,
      user: user,
      body: "Looks good"
    ).call

    expect(comment).to be_persisted
    expect(task.task_events.sole).to have_attributes(event_type: "comment_added")
  end
end
