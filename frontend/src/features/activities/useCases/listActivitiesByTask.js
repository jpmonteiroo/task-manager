export function makeListActivitiesByTask({ activityRepository }) {
  return function listActivitiesByTask(taskId) {
    return activityRepository.listByTask(taskId);
  };
}
