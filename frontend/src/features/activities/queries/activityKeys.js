export const activityKeys = {
  all: ["activities"],
  byTask: (taskId) => [...activityKeys.all, "task", taskId],
};
