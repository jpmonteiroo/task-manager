export function makeListTasksByProject({ taskRepository }) {
  return function listTasksByProject(projectId, filters) {
    return taskRepository.listByProject(projectId, filters);
  };
}
