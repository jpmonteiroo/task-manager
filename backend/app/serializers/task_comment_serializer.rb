class TaskCommentSerializer < ActiveModel::Serializer
  attributes :id, :body, :created_at, :author

  def author
    { id: object.user.id, name: object.user.name }
  end
end
