export function makeListProjects({ projectRepository }) {
  return function listProjects() {
    return projectRepository.list();
  };
}
