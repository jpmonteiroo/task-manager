require "rails_helper"

RSpec.describe "Authentication API", type: :request do
  describe "POST /api/v1/signup" do
    it "creates a user and returns a session without exposing the password" do
      post "/api/v1/signup", params: {
        user: { name: "Jane Doe", email: "jane@example.com", password: "password" }
      }

      expect(response).to have_http_status(:created)
      expect(json_response).to include("token" => a_kind_of(String))
      expect(json_response.fetch("user")).to include(
        "id" => a_kind_of(Integer),
        "name" => "Jane Doe",
        "email" => "jane@example.com"
      )
      expect(json_response.fetch("user")).not_to have_key("password_digest")
    end

    it "returns validation errors for invalid input" do
      post "/api/v1/signup", params: {
        user: { name: "", email: "jane@example.com", password: "password" }
      }

      expect(response).to have_http_status(:unprocessable_entity)
      expect(json_response.fetch("errors")).to include("Name can't be blank")
    end
  end

  describe "POST /api/v1/login" do
    it "returns the user and token for valid credentials" do
      user = create(:user, email: "jane@example.com", password: "password")

      post "/api/v1/login", params: { email: user.email, password: "password" }

      expect(response).to have_http_status(:ok)
      expect(json_response.fetch("user")).to include("id" => user.id, "email" => user.email)
      expect(json_response.fetch("token")).to be_present
    end

    it "rejects invalid credentials" do
      user = create(:user, password: "password")

      post "/api/v1/login", params: { email: user.email, password: "wrong" }

      expect(response).to have_http_status(:unauthorized)
      expect(json_response).to eq("error" => "Invalid email or password")
    end
  end

  it "rejects access to a protected endpoint without a token" do
    get "/api/v1/projects"

    expect(response).to have_http_status(:unauthorized)
    expect(json_response).to eq("error" => "Unauthorized")
  end
end
