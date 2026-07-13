import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectKeys } from "../../projects/queries/projectKeys";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { taskKeys } from "./taskKeys";

export function useCreateTask(projectId) {
  const queryClient = useQueryClient();
  const { tasks } = useDependencies();

  return useMutation({
    mutationFn: (task) => tasks.create(projectId, task),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: taskKeys.project(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: projectKeys.detail(projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
}
