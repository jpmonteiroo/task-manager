require "rails_helper"

RSpec.describe Task, type: :model do
  describe "assignee" do
    it "accepts the project owner" do
      project = create(:project)
      task = build(:task, project: project, assignee: project.user)

      expect(task).to be_valid
    end

    it "rejects a user outside the project" do
      task = build(:task, assignee: create(:user))

      expect(task).not_to be_valid
      expect(task.errors[:assignee]).to include("must belong to the project")
    end
  end

  describe "#complete!" do
    %w[pending in_progress].each do |status|
      it "transitions from #{status} to completed" do
        task = create(:task, status: status)

        task.complete!

        expect(task).to have_attributes(status: "completed")
        expect(task.completed_at).to be_present
      end
    end

    %w[completed archived].each do |status|
      it "rejects a transition from #{status} to completed" do
        task = create(:task, status: status)

        expect { task.complete! }
          .to raise_error(ActiveRecord::RecordInvalid, /cannot transition/)
      end
    end

    it "rejects updates that bypass the domain operation" do
      task = create(:task)

      expect { task.update!(status: "completed") }
        .to raise_error(ActiveRecord::RecordInvalid, /through complete!/)

      expect(task.reload.status).to eq("pending")
    end
  end
end
