import { Link } from "react-router-dom";

export function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="rounded-2xl border bg-white p-5 shadow-sm hover:border-indigo-500"
    >
      <h3 className="font-semibold">{project.name}</h3>
      <p className="mt-2 text-sm text-slate-500">{project.description}</p>
      <p className="mt-4 text-xs text-slate-400">
        {project.tasksCount} tasks
      </p>
    </Link>
  );
}
