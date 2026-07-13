module Projects
  class IndexQuery
    FILTERS = [
      ::Projects::Filters::Name
    ].freeze

    def initialize(user:, filters: {})
      @user = user
      @filters = filters
    end

    def call
      apply_filters(base_scope).to_a
    end

    private

    def base_scope
      @user.projects.includes(:tasks).order(created_at: :desc)
    end

    def apply_filters(scope)
      FILTERS.reduce(scope) do |current_scope, filter|
        filter.apply(current_scope, @filters)
      end
    end
  end
end
