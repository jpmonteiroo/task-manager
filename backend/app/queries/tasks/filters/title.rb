module Tasks
  module Filters
    class Title < ::QueryFilters::Base
      def apply
        return scope unless normalized_title.present?

        scope.where("tasks.title ILIKE ?", "%#{normalized_title}%")
      end

      private

      def normalized_title
        filters[:title].to_s.strip.presence
      end
    end
  end
end
