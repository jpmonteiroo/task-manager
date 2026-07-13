export function createHttpActivityRepository(httpClient) {
  return {
    async listByTask(taskId) {
      const { data } = await httpClient.get(`/tasks/${taskId}/events`);
      return data;
    },
  };
}
