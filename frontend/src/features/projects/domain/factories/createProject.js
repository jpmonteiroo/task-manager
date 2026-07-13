import { Project } from "../entities/Project";

export function createProject(attributes) {
  const name = attributes.name?.trim();

  if (!name) {
    throw new Error("Project name is required");
  }

  return new Project({
    id: attributes.id,
    name,
    description: attributes.description?.trim() ?? "",
    tasksCount: attributes.tasksCount ?? 0,
  });
}
