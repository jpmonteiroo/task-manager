module Tasks
  module Catalog
    STATUSES = %w[pending in_progress completed archived].freeze
    PRIORITIES = %w[low medium high urgent].freeze
    KINDS = %w[feature bug chore study].freeze
  end
end
