import { browserSessionStorage } from "../features/auth/infrastructure/browserSessionStorage";
import { createActivityDependencies } from "../features/activities/dependencies";
import { createAuthDependencies } from "../features/auth/dependencies";
import { createCommentDependencies } from "../features/comments/dependencies";
import { createProjectDependencies } from "../features/projects/dependencies";
import { createTaskDependencies } from "../features/tasks/dependencies";
import { createHttpClient } from "../shared/api/httpClient";

const httpClient = createHttpClient({
  sessionStorage: browserSessionStorage,
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3000/api/v1",
});

export const dependencies = {
  auth: createAuthDependencies({
    httpClient,
    sessionStorage: browserSessionStorage,
  }),
  projects: createProjectDependencies({ httpClient }),
  tasks: createTaskDependencies({ httpClient }),
  comments: createCommentDependencies({ httpClient }),
  activities: createActivityDependencies({ httpClient }),
};
