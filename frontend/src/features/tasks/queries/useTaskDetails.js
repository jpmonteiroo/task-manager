import { useQuery } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { taskKeys } from "./taskKeys";

export function useTaskDetails(taskId) {
  const { tasks } = useDependencies();

  return useQuery({
    queryKey: taskKeys.detail(taskId),
    queryFn: () => tasks.find(taskId),
    enabled: Boolean(taskId),
  });
}
