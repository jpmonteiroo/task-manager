module Tasks
  module Filters
    class Status < ::QueryFilters::Base
      def apply
        return scope unless status.present?

        scope.where(status: status)
      end

      private

      def status
        filters[:status].to_s.strip.presence
      end
    end
  end
end
