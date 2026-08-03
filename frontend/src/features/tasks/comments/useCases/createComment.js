import { createComment as createCommentEntity } from "../domain/factories/createComment";

export function makeCreateComment({ commentRepository }) {
  return function createComment(taskId, body) {
    return commentRepository.create(taskId, createCommentEntity({ body }));
  };
}
