import { createComment } from "../domain/factories/createComment";

function mapComment(data) {
  return createComment({
    ...data,
    createdAt: data.created_at,
  });
}

export function createHttpCommentRepository(httpClient) {
  return {
    async listByTask(taskId) {
      const { data } = await httpClient.get(`/tasks/${taskId}/comments`);
      return data.map(mapComment);
    },

    async create(taskId, comment) {
      const { data } = await httpClient.post(`/tasks/${taskId}/comments`, {
        comment: { body: comment.body },
      });
      return mapComment(data);
    },
  };
}
