import { createHttpProjectRepository } from "./infrastructure/httpProjectRepository";
import { makeCreateProject } from "./useCases/createProject";
import { makeGetProject } from "./useCases/getProject";
import { makeListProjects } from "./useCases/listProjects";

export function createProjectDependencies({ httpClient }) {
  const projectRepository = createHttpProjectRepository(httpClient);

  return {
    list: makeListProjects({ projectRepository }),
    find: makeGetProject({ projectRepository }),
    create: makeCreateProject({ projectRepository }),
  };
}
