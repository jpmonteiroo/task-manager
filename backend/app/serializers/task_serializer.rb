class TaskSerializer < ActiveModel::Serializer
  attributes :id, :title, :description, :status, :priority, :kind, :due_date,
             :completed_at, :project_id, :assignee

  def assignee
    return if object.assignee.blank?

    { id: object.assignee.id, name: object.assignee.name }
  end
end
