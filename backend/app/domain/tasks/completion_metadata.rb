module Tasks
  class CompletionMetadata
    BY_KIND = {
      "feature" => { kind: "feature", message: "Feature delivered successfully" }.freeze,
      "bug" => { kind: "bug", message: "Bug fixed and closed" }.freeze,
      "chore" => { kind: "chore", message: "Maintenance task completed" }.freeze,
      "study" => { kind: "study", message: "Study task completed" }.freeze
    }.freeze

    def self.for(kind)
      BY_KIND.fetch(kind).dup
    end
  end
end
