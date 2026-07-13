export function makeUpdateTask({ taskRepository }) {
  return function updateTask(taskId, task) {
    return taskRepository.update(taskId, task);
  };
}
