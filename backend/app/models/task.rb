class Task < ApplicationRecord
  COMPLETABLE_STATUSES = %w[pending in_progress].freeze

  belongs_to :project
  belongs_to :assignee, class_name: "User", optional: true
  has_many :task_events, dependent: :destroy
  has_many :comments, class_name: "TaskComment", dependent: :destroy

  validates :title, presence: true
  validates :status, inclusion: { in: Tasks::Catalog::STATUSES }
  validates :priority, inclusion: { in: Tasks::Catalog::PRIORITIES }
  validates :kind, inclusion: { in: Tasks::Catalog::KINDS }
  validate :assignee_belongs_to_project_owner
  validate :completion_uses_domain_operation, on: :update

  before_validation :set_defaults, on: :create

  def complete!
    unless status.in?(COMPLETABLE_STATUSES)
      errors.add(:status, "cannot transition from #{status} to completed")
      raise ActiveRecord::RecordInvalid, self
    end

    @completing = true
    update!(status: "completed", completed_at: Time.current)
    self
  ensure
    @completing = false
  end

  private

  def set_defaults
    self.status ||= "pending"
    self.priority ||= "medium"
    self.kind ||= "feature"
  end

  def completion_uses_domain_operation
    return unless will_save_change_to_status?
    return unless status == "completed"
    return if @completing

    errors.add(:status, "must be changed through complete!")
  end

  def assignee_belongs_to_project_owner
    return if project.blank?
    return if Tasks::AssignmentPolicy.allowed?(project: project, assignee: assignee)

    errors.add(:assignee, "must belong to the project")
  end
end
