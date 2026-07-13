import { createTask } from "../domain/factories/createTask";

function normalizeTaskError(error, fallbackMessage) {
  const errors = error.response?.data?.errors;
  const message = Array.isArray(errors) && errors.length > 0
    ? errors.join(". ")
    : fallbackMessage;

  return new Error(message, { cause: error });
}

export function createHttpTaskRepository(httpClient) {
  return {
    async listByProject(projectId, filters = {}) {
      const { data } = await httpClient.get(`/projects/${projectId}/tasks`, {
        params: filters,
      });
      return data.map(createTask);
    },

    async create(projectId, task) {
      try {
        const { data } = await httpClient.post(`/projects/${projectId}/tasks`, {
          task,
        });
        return createTask(data);
      } catch (error) {
        throw normalizeTaskError(
          error,
          "Não foi possível criar a tarefa. Verifique os dados e tente novamente.",
        );
      }
    },

    async find(taskId) {
      const { data } = await httpClient.get(`/tasks/${taskId}`);
      return createTask(data);
    },

    async complete(taskId) {
      const { data } = await httpClient.patch(`/tasks/${taskId}/complete`);
      return createTask(data);
    },

    async update(taskId, task) {
      const { data } = await httpClient.patch(`/tasks/${taskId}`, { task });
      return createTask(data);
    },

    async delete(taskId) {
      await httpClient.delete(`/tasks/${taskId}`);
    },
  };
}
