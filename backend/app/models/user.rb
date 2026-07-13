class User < ApplicationRecord
  has_secure_password

  has_many :projects, dependent: :destroy
  has_many :tasks, through: :projects
  has_many :assigned_tasks, class_name: "Task", foreign_key: :assignee_id,
                            inverse_of: :assignee, dependent: :nullify
  has_many :task_comments, dependent: :destroy

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
end
