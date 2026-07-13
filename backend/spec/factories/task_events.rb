FactoryBot.define do
  factory :task_event do
    event_type { "MyString" }
    metadata { "" }
    task { nil }
  end
end
