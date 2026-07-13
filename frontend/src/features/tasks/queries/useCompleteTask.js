import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "../../projects/queries/projectKeys";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { taskKeys } from "./taskKeys";
import { activityKeys } from "../../activities/queries/activityKeys";

export function useCompleteTask(projectId) {
  const queryClient = useQueryClient();
  const { tasks } = useDependencies();

  return useMutation({
    mutationFn: tasks.complete,
    onSuccess: (_data, taskId) => {
      queryClient.invalidateQueries({
        queryKey: taskKeys.project(projectId),
      });
      queryClient.invalidateQueries({ queryKey: taskKeys.detail(taskId) });
      queryClient.invalidateQueries({ queryKey: activityKeys.byTask(taskId) });
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(projectId),
      });
    },
  });
}
