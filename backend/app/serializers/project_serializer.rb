class ProjectSerializer < ActiveModel::Serializer
  attributes :id, :name, :description, :tasks_count

  def tasks_count
    object.tasks.size
  end
end
