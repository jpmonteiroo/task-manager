class TaskEventSerializer < ActiveModel::Serializer
  attributes :id, :event_type, :metadata, :created_at
end
