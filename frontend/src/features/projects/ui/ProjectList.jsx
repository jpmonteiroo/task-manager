import { ProjectCard } from "./ProjectCard";

export function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <p className="text-sm text-slate-500">Nenhum projeto criado.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
