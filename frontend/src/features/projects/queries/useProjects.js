import { useQuery } from "@tanstack/react-query";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { projectKeys } from "./projectKeys";

export function useProjects() {
  const { projects } = useDependencies();

  return useQuery({
    queryKey: projectKeys.lists(),
    queryFn: projects.list,
  });
}
