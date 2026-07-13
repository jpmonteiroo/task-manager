export function makeGetProject({ projectRepository }) {
  return function getProject(projectId) {
    return projectRepository.find(projectId);
  };
}
