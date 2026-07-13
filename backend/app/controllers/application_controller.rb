class ApplicationController < ActionController::API
  before_action :authenticate_user!

  rescue_from ActiveRecord::RecordNotFound, with: :not_found
  rescue_from ActiveRecord::RecordInvalid, with: :record_invalid

  attr_reader :current_user

  private

  def authenticate_user!
    header = request.headers["Authorization"]
    token = header&.split(" ")&.last

    decoded = JsonWebToken.decode(token)

    return render json: { error: "Unauthorized" }, status: :unauthorized unless decoded

    @current_user = User.find_by(id: decoded[:user_id])

    render json: { error: "Unauthorized" }, status: :unauthorized unless @current_user
  end

  def not_found
    render json: { error: "Record not found" }, status: :not_found
  end

  def record_invalid(exception)
    render json: { errors: exception.record.errors.full_messages }, status: :unprocessable_entity
  end
end
