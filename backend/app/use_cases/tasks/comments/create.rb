module Tasks
  module Comments
    class Create
      def initialize(task:, user:, body:, event_recorder: TaskEvents::Recorder)
        @task = task
        @user = user
        @body = body
        @event_recorder = event_recorder
      end

      def call
        ActiveRecord::Base.transaction do
          comment = @task.comments.create!(user: @user, body: @body)
          record_event
          comment
        end
      end

      private

      def record_event
        @event_recorder.call(
          task: @task,
          event_type: "comment_added",
          actor: @user
        )
      end
    end
  end
end
