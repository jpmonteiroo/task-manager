module Tasks
  module Filters
    class Assignee < ::QueryFilters::Base
      def apply
        return scope unless assignee.present?
        return scope.where(assignee_id: nil) if assignee == "unassigned"

        scope.where(assignee_id: assignee)
      end

      private

      def assignee
        filters[:assignee].to_s.strip.presence
      end
    end
  end
end
