import { useCreateProject } from "../queries/useCreateProject";
import { useProjects } from "../queries/useProjects";
import { ProjectForm } from "../ui/ProjectForm";
import { ProjectList } from "../ui/ProjectList";

export function ProjectsPage() {
  const projects = useProjects();
  const createProject = useCreateProject();

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Projetos</h2>
        <p className="text-slate-500">Gerencie seus projetos técnicos.</p>
      </div>

      <ProjectForm
        onCreate={createProject.mutateAsync}
        isCreating={createProject.isPending}
      />

      {projects.isPending && <p>Carregando projetos...</p>}
      {projects.isError && (
        <p className="text-red-600">Não foi possível carregar os projetos.</p>
      )}
      {projects.isSuccess && <ProjectList projects={projects.data} />}
    </main>
  );
}
