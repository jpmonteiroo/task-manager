module Api
  module V1
    class TaskEventsController < ApplicationController
      def index
        task = current_user.tasks.find(params[:task_id])
        render json: task.task_events.order(created_at: :desc)
      end
    end
  end
end
