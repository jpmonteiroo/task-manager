import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { activityKeys } from "../../../activities/queries/activityKeys";
import { useDependencies } from "../../../../shared/dependencies/useDependencies";
import { commentKeys } from "./commentKeys";

export function useTaskComments(taskId) {
  const { tasks } = useDependencies();

  return useQuery({
    queryKey: commentKeys.byTask(taskId),
    queryFn: () => tasks.comments.list(taskId),
    enabled: Boolean(taskId),
  });
}

export function useCreateComment(taskId) {
  const queryClient = useQueryClient();
  const { tasks } = useDependencies();

  return useMutation({
    mutationFn: (body) => tasks.comments.create(taskId, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: commentKeys.byTask(taskId) });
      queryClient.invalidateQueries({ queryKey: activityKeys.byTask(taskId) });
    },
  });
}
