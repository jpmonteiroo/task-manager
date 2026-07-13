export function makeDeleteTask({ taskRepository }) {
  return function deleteTask(taskId) {
    return taskRepository.delete(taskId);
  };
}
