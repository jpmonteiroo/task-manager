import { useQuery } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { activityKeys } from "./activityKeys";

export function useTaskActivities(taskId) {
  const { activities } = useDependencies();

  return useQuery({
    queryKey: activityKeys.byTask(taskId),
    queryFn: () => activities.listByTask(taskId),
    enabled: Boolean(taskId),
  });
}
