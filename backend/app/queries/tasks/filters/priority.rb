module Tasks
  module Filters
    class Priority < ::QueryFilters::Base
      def apply
        return scope unless priority.present?

        scope.where(priority: priority)
      end

      private

      def priority
        filters[:priority].to_s.strip.presence
      end
    end
  end
end
