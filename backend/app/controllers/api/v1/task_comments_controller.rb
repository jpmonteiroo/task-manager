module Api
  module V1
    class TaskCommentsController < ApplicationController
      before_action :set_task

      def index
        render json: @task.comments.includes(:user).order(created_at: :asc)
      end

      def create
        comment = Tasks::Comments::Create.new(
          task: @task,
          user: current_user,
          body: params.require(:comment).require(:body)
        ).call
        render json: comment, status: :created
      end

      private

      def set_task
        @task = current_user.tasks.find(params[:task_id])
      end
    end
  end
end
