import { createHttpTaskRepository } from "./infrastructure/httpTaskRepository";
import { createHttpCommentRepository } from "./comments/infrastructure/httpCommentRepository";
import { makeCreateComment } from "./comments/useCases/createComment";
import { makeListCommentsByTask } from "./comments/useCases/listCommentsByTask";
import { makeCompleteTask } from "./useCases/completeTask";
import { makeCreateTask } from "./useCases/createTask";
import { makeDeleteTask } from "./useCases/deleteTask";
import { makeGetTask } from "./useCases/getTask";
import { makeListTasksByProject } from "./useCases/listTasksByProject";
import { makeUpdateTask } from "./useCases/updateTask";

export function createTaskDependencies({ httpClient }) {
  const taskRepository = createHttpTaskRepository(httpClient);
  const commentRepository = createHttpCommentRepository(httpClient);

  return {
    listByProject: makeListTasksByProject({ taskRepository }),
    find: makeGetTask({ taskRepository }),
    create: makeCreateTask({ taskRepository }),
    complete: makeCompleteTask({ taskRepository }),
    update: makeUpdateTask({ taskRepository }),
    delete: makeDeleteTask({ taskRepository }),
    comments: {
      list: makeListCommentsByTask({ commentRepository }),
      create: makeCreateComment({ commentRepository }),
    },
  };
}
