require "rails_helper"

RSpec.describe Tasks::AssignmentPolicy do
  subject(:allowed) { described_class.allowed?(project: project, assignee: assignee) }

  let(:owner) { Object.new }
  let(:project) { Struct.new(:user).new(owner) }

  context "when the task is unassigned" do
    let(:assignee) { nil }

    it { is_expected.to be(true) }
  end

  context "when the assignee owns the project" do
    let(:assignee) { owner }

    it { is_expected.to be(true) }
  end

  context "when the assignee does not own the project" do
    let(:assignee) { Object.new }

    it { is_expected.to be(false) }
  end
end
