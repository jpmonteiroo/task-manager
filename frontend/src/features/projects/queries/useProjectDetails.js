import { useQuery } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { projectKeys } from "./projectKeys";

export function useProjectDetails(id) {
  const { projects } = useDependencies();

  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: () => projects.find(id),
    enabled: Boolean(id),
  });
}
