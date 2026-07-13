import { useQuery } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { taskKeys } from "./taskKeys";

export function useProjectTasks(projectId, filters = {}) {
  const { tasks } = useDependencies();

  return useQuery({
    queryKey: taskKeys.listByProject(projectId, filters),
    queryFn: () => tasks.listByProject(projectId, filters),
    enabled: Boolean(projectId),
  });
}
