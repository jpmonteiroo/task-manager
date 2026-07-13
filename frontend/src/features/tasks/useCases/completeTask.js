export function makeCompleteTask({ taskRepository }) {
  return function completeTask(taskId) {
    return taskRepository.complete(taskId);
  };
}
