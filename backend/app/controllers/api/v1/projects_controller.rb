module Api
  module V1
    class ProjectsController < ApplicationController
      before_action :set_project, only: %i[show update destroy]

      def index
        projects = Projects::IndexQuery.new(
          user: current_user,
          filters: params
        ).call

        render json: projects
      end

      def show
        render json: @project
      end

      def create
        project = current_user.projects.create!(project_params)
        render json: project, status: :created
      end

      def update
        @project.update!(project_params)
        render json: @project
      end

      def destroy
        @project.destroy!
        head :no_content
      end

      private

      def set_project
        @project = current_user.projects.find(params[:id])
      end

      def project_params
        params.require(:project).permit(:name, :description)
      end
    end
  end
end
