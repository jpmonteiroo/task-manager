import { createHttpActivityRepository } from "./infrastructure/httpActivityRepository";
import { makeListActivitiesByTask } from "./useCases/listActivitiesByTask";

export function createActivityDependencies({ httpClient }) {
  const activityRepository = createHttpActivityRepository(httpClient);

  return {
    listByTask: makeListActivitiesByTask({ activityRepository }),
  };
}
