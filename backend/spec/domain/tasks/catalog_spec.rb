require "rails_helper"

RSpec.describe Tasks::Catalog do
  it "defines the accepted task vocabulary" do
    expect(described_class::STATUSES).to eq(%w[pending in_progress completed archived])
    expect(described_class::PRIORITIES).to eq(%w[low medium high urgent])
    expect(described_class::KINDS).to eq(%w[feature bug chore study])
  end

  it "keeps its values immutable" do
    expect(described_class::STATUSES).to be_frozen
    expect(described_class::PRIORITIES).to be_frozen
    expect(described_class::KINDS).to be_frozen
  end
end
