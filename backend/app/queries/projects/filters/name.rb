module Projects
  module Filters
    class Name < ::QueryFilters::Base
      def apply
        return scope unless normalized_name.present?

        scope.where("projects.name ILIKE ?", "%#{normalized_name}%")
      end

      private

      def normalized_name
        filters[:name].to_s.strip.presence
      end
    end
  end
end
