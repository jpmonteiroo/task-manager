import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { taskKeys } from "./taskKeys";
import { activityKeys } from "../../activities/queries/activityKeys";

export function useUpdateTask(projectId) {
  const queryClient = useQueryClient();
  const { tasks } = useDependencies();

  return useMutation({
    mutationFn: ({ taskId, changes }) => tasks.update(taskId, changes),
    onSuccess: (task) => {
      queryClient.setQueryData(taskKeys.detail(task.id.toString()), task);
      queryClient.invalidateQueries({ queryKey: taskKeys.project(projectId) });
      queryClient.invalidateQueries({
        queryKey: activityKeys.byTask(task.id.toString()),
      });
    },
  });
}
