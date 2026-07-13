module Api
  module V1
    class TasksController < ApplicationController
      before_action :set_project, only: %i[index create]
      before_action :set_task, only: %i[show update destroy complete]

      def index
        tasks = Tasks::IndexQuery.new(
          project: @project,
          filters: params
        ).call

        render json: tasks
      end

      def show
        render json: @task
      end

      def create
        task = Tasks::Create.new(
          project: @project,
          user: current_user,
          attributes: task_params
        ).call
        render json: task, status: :created
      end

      def update
        task = Tasks::Update.new(
          task: @task,
          user: current_user,
          attributes: task_params
        ).call
        render json: task
      end

      def destroy
        @task.destroy!
        head :no_content
      end

      def complete
        task = Tasks::Complete.new(
          task: @task,
          user: current_user
        ).call

        render json: task
      end

      private

      def set_project
        @project = current_user.projects.find(params[:project_id])
      end

      def set_task
        @task = current_user.tasks.find(params[:id])
      end

      def task_params
        params.require(:task).permit(
          :title,
          :description,
          :priority,
          :kind,
          :due_date,
          :status,
          :assignee_id
        )
      end
    end
  end
end
