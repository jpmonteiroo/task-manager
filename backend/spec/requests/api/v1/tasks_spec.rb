require "rails_helper"

RSpec.describe "Tasks API", type: :request do
  let(:user) { create(:user) }
  let(:project) { create(:project, user: user) }
  let(:headers) { auth_headers(user) }

  it "executes the create, update, complete and activity-history flow" do
    post "/api/v1/projects/#{project.id}/tasks", headers: headers, params: {
      task: { title: "Define boundaries", kind: "bug", priority: "high" }
    }

    expect(response).to have_http_status(:created)
    task_id = json_response.fetch("id")
    expect(json_response).to include(
      "title" => "Define boundaries",
      "status" => "pending",
      "priority" => "high"
    )

    patch "/api/v1/tasks/#{task_id}", headers: headers, params: {
      task: { description: "Document the modules", status: "in_progress" }
    }

    expect(response).to have_http_status(:ok)
    expect(json_response).to include(
      "description" => "Document the modules",
      "status" => "in_progress"
    )

    patch "/api/v1/tasks/#{task_id}/complete", headers: headers

    expect(response).to have_http_status(:ok)
    expect(json_response).to include("status" => "completed")
    expect(json_response.fetch("completed_at")).to be_present

    get "/api/v1/tasks/#{task_id}/events", headers: headers

    expect(response).to have_http_status(:ok)
    expect(json_response.pluck("event_type")).to eq(
      %w[task_completed task_updated task_created]
    )
    expect(json_response.first.fetch("metadata")).to include(
      "kind" => "bug",
      "actor" => { "id" => user.id, "name" => user.name }
    )
  end

  it "rejects direct completion through the generic update endpoint" do
    task = create(:task, project: project)

    patch "/api/v1/tasks/#{task.id}", headers: headers, params: {
      task: { status: "completed" }
    }

    expect(response).to have_http_status(:unprocessable_entity)
    expect(json_response.fetch("errors")).to include(
      "Status must be changed through complete!"
    )
    expect(task.reload.status).to eq("pending")
  end

  it "does not expose tasks owned by another user" do
    foreign_task = create(:task)

    get "/api/v1/tasks/#{foreign_task.id}", headers: headers

    expect(response).to have_http_status(:not_found)
    expect(json_response).to eq("error" => "Record not found")
  end

  it "does not create tasks under another user's project" do
    foreign_project = create(:project)

    post "/api/v1/projects/#{foreign_project.id}/tasks", headers: headers, params: {
      task: { title: "Unauthorized task" }
    }

    expect(response).to have_http_status(:not_found)
    expect(foreign_project.tasks).to be_empty
  end

  it "ignores unpermitted project ownership attributes when updating" do
    task = create(:task, project: project)
    foreign_project = create(:project)

    patch "/api/v1/tasks/#{task.id}", headers: headers, params: {
      task: { title: "Allowed change", project_id: foreign_project.id }
    }

    expect(response).to have_http_status(:ok)
    expect(task.reload).to have_attributes(title: "Allowed change", project_id: project.id)
  end
end
