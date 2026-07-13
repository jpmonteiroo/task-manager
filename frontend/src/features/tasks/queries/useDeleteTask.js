import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "../../projects/queries/projectKeys";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { taskKeys } from "./taskKeys";

export function useDeleteTask(projectId, options = {}) {
  const queryClient = useQueryClient();
  const { tasks } = useDependencies();

  return useMutation({
    mutationFn: tasks.delete,
    onSuccess: (_data, taskId) => {
      queryClient.removeQueries({ queryKey: taskKeys.detail(taskId) });
      queryClient.invalidateQueries({
        queryKey: taskKeys.project(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      options.onSuccess?.();
    },
  });
}
