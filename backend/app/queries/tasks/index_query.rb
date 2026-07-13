module Tasks
  class IndexQuery
    FILTERS = [
      ::Tasks::Filters::Status,
      ::Tasks::Filters::Priority,
      ::Tasks::Filters::Kind,
      ::Tasks::Filters::Title,
      ::Tasks::Filters::Assignee,
      ::Tasks::Filters::Sort
    ].freeze

    def initialize(project:, filters: {})
      @project = project
      @filters = filters
    end

    def call
      apply_filters(base_scope).to_a
    end

    private

    def base_scope
      @project.tasks.includes(:assignee)
    end

    def apply_filters(scope)
      FILTERS.reduce(scope) do |current_scope, filter|
        filter.apply(current_scope, @filters)
      end
    end
  end
end
