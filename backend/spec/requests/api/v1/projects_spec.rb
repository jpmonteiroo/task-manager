require "rails_helper"

RSpec.describe "Projects API", type: :request do
  let(:user) { create(:user) }
  let(:headers) { auth_headers(user) }

  describe "GET /api/v1/projects" do
    it "returns only projects owned by the authenticated user" do
      owned_project = create(:project, user: user)
      create(:project)

      get "/api/v1/projects", headers: headers

      expect(response).to have_http_status(:ok)
      expect(json_response.pluck("id")).to eq([ owned_project.id ])
    end
  end

  describe "POST /api/v1/projects" do
    it "creates the project for the authenticated user and ignores unpermitted ownership" do
      another_user = create(:user)

      post "/api/v1/projects", headers: headers, params: {
        project: { name: "Architecture", description: "Demo", user_id: another_user.id }
      }

      expect(response).to have_http_status(:created)
      project = Project.find(json_response.fetch("id"))
      expect(project).to have_attributes(name: "Architecture", user_id: user.id)
    end
  end

  describe "GET /api/v1/projects/:id" do
    it "does not expose another user's project" do
      foreign_project = create(:project)

      get "/api/v1/projects/#{foreign_project.id}", headers: headers

      expect(response).to have_http_status(:not_found)
      expect(json_response).to eq("error" => "Record not found")
    end
  end
end
