module Tasks
  module Filters
    class Sort < ::QueryFilters::Base
      ORDERS = {
        "created_at_asc" => { created_at: :asc },
        "due_date_asc" => { due_date: :asc },
        "priority_desc" => Arel.sql(
          "CASE priority WHEN 'urgent' THEN 1 WHEN 'high' THEN 2 " \
          "WHEN 'medium' THEN 3 ELSE 4 END"
        )
      }.freeze

      def apply
        scope.order(ORDERS.fetch(filters[:sort], created_at: :desc))
      end
    end
  end
end
