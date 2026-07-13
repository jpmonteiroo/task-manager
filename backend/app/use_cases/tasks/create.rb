module Tasks
  class Create
    def initialize(project:, user:, attributes:, event_recorder: TaskEvents::Recorder)
      @project = project
      @user = user
      @attributes = attributes
      @event_recorder = event_recorder
    end

    def call
      ActiveRecord::Base.transaction do
        task = @project.tasks.create!(@attributes)
        record_event(task)
        task
      end
    end

    private

    def record_event(task)
      @event_recorder.call(
        task: task,
        event_type: "task_created",
        actor: @user
      )
    end
  end
end
