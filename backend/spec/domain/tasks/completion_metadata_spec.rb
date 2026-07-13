require "rails_helper"

RSpec.describe Tasks::CompletionMetadata do
  it "returns the completion metadata for a known task kind" do
    expect(described_class.for("bug")).to eq(
      kind: "bug",
      message: "Bug fixed and closed"
    )
  end

  it "rejects an unknown task kind" do
    expect { described_class.for("unknown") }
      .to raise_error(KeyError, /unknown/)
  end
end
