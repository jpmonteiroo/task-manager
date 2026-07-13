require "rails_helper"

RSpec.describe TaskEvents::Recorder do
  it "persists an event with standardized actor metadata" do
    task = create(:task)
    actor = task.project.user

    event = described_class.call(
      task: task,
      event_type: "task_created",
      actor: actor,
      metadata: { source: "api" }
    )

    expect(event).to be_persisted
    expect(event.metadata).to eq(
      "source" => "api",
      "actor" => { "id" => actor.id, "name" => actor.name }
    )
  end
end
