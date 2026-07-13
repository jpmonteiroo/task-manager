export const taskKeys = {
  all: ["tasks"],
  project: (projectId) => [...taskKeys.all, "project", projectId],
  listByProject: (projectId, filters = {}) => [
    ...taskKeys.project(projectId),
    filters,
  ],
  detail: (taskId) => [...taskKeys.all, "detail", taskId],
};
