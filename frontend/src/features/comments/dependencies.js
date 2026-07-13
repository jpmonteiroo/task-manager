import { createHttpCommentRepository } from "./infrastructure/httpCommentRepository";
import { makeCreateComment } from "./useCases/createComment";
import { makeListCommentsByTask } from "./useCases/listCommentsByTask";

export function createCommentDependencies({ httpClient }) {
  const commentRepository = createHttpCommentRepository(httpClient);

  return {
    listByTask: makeListCommentsByTask({ commentRepository }),
    create: makeCreateComment({ commentRepository }),
  };
}
