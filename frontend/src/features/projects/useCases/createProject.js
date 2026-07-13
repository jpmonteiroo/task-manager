import { createProject as createProjectEntity } from "../domain/factories/createProject";

export function makeCreateProject({ projectRepository }) {
  return function createProject(project) {
    return projectRepository.create(createProjectEntity(project));
  };
}
