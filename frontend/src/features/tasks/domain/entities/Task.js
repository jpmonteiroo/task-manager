const COMPLETABLE_STATUSES = new Set(["pending", "in_progress"]);

export class Task {
  constructor({
    id,
    title,
    description,
    status,
    priority,
    kind,
    due_date,
    completed_at,
    project_id,
    assignee,
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.priority = priority;
    this.kind = kind;
    this.due_date = due_date;
    this.completed_at = completed_at;
    this.project_id = project_id;
    this.assignee = assignee;
  }

  canComplete() {
    return COMPLETABLE_STATUSES.has(this.status);
  }

  isCompleted() {
    return this.status === "completed";
  }
}
