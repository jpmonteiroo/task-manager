import { createProject } from "../domain/factories/createProject";

function mapProject(data) {
  return createProject({
    ...data,
    tasksCount: data.tasks_count,
  });
}

export function createHttpProjectRepository(httpClient) {
  return {
    async list() {
      const { data } = await httpClient.get("/projects");
      return data.map(mapProject);
    },

    async find(id) {
      const { data } = await httpClient.get(`/projects/${id}`);
      return mapProject(data);
    },

    async create(project) {
      const { data } = await httpClient.post("/projects", {
        project: { name: project.name, description: project.description },
      });
      return mapProject(data);
    },
  };
}
