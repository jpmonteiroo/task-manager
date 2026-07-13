import { Task } from "../entities/Task";

const VALID_STATUSES = new Set([
  "pending",
  "in_progress",
  "completed",
  "archived",
]);

export function createTask(attributes) {
  const title = attributes.title?.trim();
  const status = attributes.status ?? "pending";

  if (!title) {
    throw new Error("Task title is required");
  }

  if (!VALID_STATUSES.has(status)) {
    throw new Error(`Invalid task status: ${status}`);
  }

  return new Task({
    ...attributes,
    title,
    description: attributes.description?.trim() ?? "",
    status,
    priority: attributes.priority ?? "medium",
    kind: attributes.kind ?? "feature",
    assignee: attributes.assignee ?? null,
  });
}
