module Tasks
  class Complete
    def initialize(task:, user:, event_recorder: TaskEvents::Recorder)
      @task = task
      @user = user
      @event_recorder = event_recorder
    end

    def call
      @task.with_lock do
        metadata = Tasks::CompletionMetadata.for(@task.kind)
        @task.complete!
        record_task_completed(metadata)
        @task
      end
    end

    private

    def record_task_completed(metadata)
      @event_recorder.call(
        task: @task,
        event_type: "task_completed",
        actor: @user,
        metadata: metadata.merge(occurred_at: @task.completed_at)
      )
    end
  end
end
