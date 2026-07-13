module Tasks
  module Filters
    class Kind < ::QueryFilters::Base
      def apply
        return scope unless kind.present?

        scope.where(kind: kind)
      end

      private

      def kind
        filters[:kind].to_s.strip.presence
      end
    end
  end
end
