import { createHttpTaskRepository } from "./infrastructure/httpTaskRepository";
import { makeCompleteTask } from "./useCases/completeTask";
import { makeCreateTask } from "./useCases/createTask";
import { makeDeleteTask } from "./useCases/deleteTask";
import { makeGetTask } from "./useCases/getTask";
import { makeListTasksByProject } from "./useCases/listTasksByProject";
import { makeUpdateTask } from "./useCases/updateTask";

export function createTaskDependencies({ httpClient }) {
  const taskRepository = createHttpTaskRepository(httpClient);

  return {
    listByProject: makeListTasksByProject({ taskRepository }),
    find: makeGetTask({ taskRepository }),
    create: makeCreateTask({ taskRepository }),
    complete: makeCompleteTask({ taskRepository }),
    update: makeUpdateTask({ taskRepository }),
    delete: makeDeleteTask({ taskRepository }),
  };
}
