FactoryBot.define do
  factory :task do
    title { Faker::Lorem.sentence }
    description { Faker::Lorem.paragraph }
    status { "pending" }
    priority { "medium" }
    kind { "feature" }
    association :project
  end
end
