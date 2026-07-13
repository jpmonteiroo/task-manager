import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { projectKeys } from "./projectKeys";

export function useCreateProject() {
  const queryClient = useQueryClient();
  const { projects } = useDependencies();

  return useMutation({
    mutationFn: projects.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
}
