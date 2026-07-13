export function makeListCommentsByTask({ commentRepository }) {
  return function listCommentsByTask(taskId) {
    return commentRepository.listByTask(taskId);
  };
}
