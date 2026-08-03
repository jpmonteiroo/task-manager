export const commentKeys = {
  all: ["comments"],
  byTask: (taskId) => [...commentKeys.all, "task", taskId],
};
