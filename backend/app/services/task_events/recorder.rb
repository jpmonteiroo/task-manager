module TaskEvents
  class Recorder
    def self.call(task:, event_type:, actor:, metadata: {})
      task.task_events.create!(
        event_type: event_type,
        metadata: metadata.merge(
          actor: { id: actor.id, name: actor.name }
        )
      )
    end
  end
end
