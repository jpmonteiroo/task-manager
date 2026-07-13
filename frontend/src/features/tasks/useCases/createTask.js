export function makeCreateTask({ taskRepository }) {
  return function createTask(projectId, task) {
    return taskRepository.create(projectId, task);
  };
}
