module Tasks
  class Update
    def initialize(task:, user:, attributes:, event_recorder: TaskEvents::Recorder)
      @task = task
      @user = user
      @attributes = attributes
      @event_recorder = event_recorder
    end

    def call
      ActiveRecord::Base.transaction do
        changes = changes_for(@attributes)
        @task.update!(@attributes)
        record_event(changes) if changes.present?
        @task
      end
    end

    private

    def changes_for(attributes)
      attributes.to_h.each_with_object({}) do |(attribute, value), result|
        previous = @task.public_send(attribute)
        result[attribute] = { from: previous, to: value } if previous.to_s != value.to_s
      end
    end

    def record_event(changes)
      @event_recorder.call(
        task: @task,
        event_type: "task_updated",
        actor: @user,
        metadata: { changes: changes }
      )
    end
  end
end
