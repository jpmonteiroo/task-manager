module Api
  module V1
    class UsersController < ApplicationController
      skip_before_action :authenticate_user!, only: :create

      def create
        user = User.create!(user_params)
        token = JsonWebToken.encode(user_id: user.id)

        render json: { user: UserSerializer.new(user), token: token }, status: :created
      end

      private

      def user_params
        params.require(:user).permit(:name, :email, :password)
      end
    end
  end
end
