module Tasks
  class AssignmentPolicy
    def self.allowed?(project:, assignee:)
      assignee.nil? || assignee == project.user
    end
  end
end
