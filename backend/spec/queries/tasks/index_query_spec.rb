require "rails_helper"

RSpec.describe Tasks::IndexQuery do
  let(:project) { create(:project) }

  def query(filters = {})
    described_class.new(project: project, filters: filters).call
  end

  it "searches and filters tasks" do
    matching = create(:task, project: project, title: "Corrigir login", priority: "urgent")
    create(:task, project: project, title: "Criar dashboard", priority: "low")

    expect(query(title: "login", priority: "urgent")).to contain_exactly(matching)
  end

  it "orders tasks by business priority" do
    low = create(:task, project: project, priority: "low")
    urgent = create(:task, project: project, priority: "urgent")

    expect(query(sort: "priority_desc")).to eq([ urgent, low ])
  end

  it "filters unassigned tasks" do
    unassigned = create(:task, project: project)
    create(:task, project: project, assignee: project.user)

    expect(query(assignee: "unassigned")).to contain_exactly(unassigned)
  end
end
