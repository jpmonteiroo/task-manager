export function makeGetTask({ taskRepository }) {
  return function getTask(taskId) {
    return taskRepository.find(taskId);
  };
}
