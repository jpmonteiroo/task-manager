FactoryBot.define do
  factory :task_comment do
    body { Faker::Lorem.sentence }
    association :task
    association :user
  end
end
