import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../auth/context/useAuth";
import { useCompleteTask } from "../queries/useCompleteTask";
import { useDeleteTask } from "../queries/useDeleteTask";
import { useTaskDetails } from "../queries/useTaskDetails";
import { TASK_KINDS, TASK_PRIORITIES, TASK_STATUSES } from "../domain/catalogs/taskCatalog";
import { TaskActions } from "../ui/TaskActions";
import { TaskBadge } from "../ui/TaskBadge";
import { useUpdateTask } from "../queries/useUpdateTask";
import { TaskEditModal } from "../ui/TaskEditModal";
import { Button } from "../../../shared/components/Button";
import { useCreateComment, useTaskComments } from "../../comments/queries/useTaskComments";
import { TaskComments } from "../../comments/ui/TaskComments";
import { useTaskActivities } from "../../activities/queries/useTaskActivities";
import { TaskActivityHistory } from "../../activities/ui/TaskActivityHistory";

function formatDate(value) {
  if (!value) return "Não definida";
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(
    new Date(`${value}T00:00:00Z`),
  );
}

export function TaskDetailsPage() {
  const { id: taskId } = useParams();
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const task = useTaskDetails(taskId);
  const projectId = task.data?.project_id;
  const completeTask = useCompleteTask(projectId);
  const deleteTask = useDeleteTask(projectId, {
    onSuccess: () => navigate(`/projects/${projectId}`, {
      state: { deletedTaskTitle: task.data?.title },
    }),
  });
  const updateTask = useUpdateTask(projectId);
  const comments = useTaskComments(taskId);
  const createComment = useCreateComment(taskId);
  const activities = useTaskActivities(taskId);

  const commands = {
    complete: completeTask.mutate,
    delete: deleteTask.mutateAsync,
  };

  if (task.isPending) {
    return <main className="mx-auto max-w-3xl px-6 py-8">Carregando tarefa...</main>;
  }

  if (task.isError) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-8">
        <p className="text-red-600">Não foi possível carregar a tarefa.</p>
        <Link to="/projects" className="mt-4 inline-block text-indigo-600">
          ← Voltar para projetos
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <Link
        to={`/projects/${projectId}`}
        className="mb-6 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        ← Voltar para o projeto
      </Link>

      <article className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-4 flex justify-end">
          <Button variant="secondary" onClick={() => setIsEditing(true)}>Editar tarefa</Button>
        </div>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">{task.data.title}</h2>
            <p className="mt-2 text-slate-500">
              {task.data.description || "Sem descrição."}
            </p>
          </div>
          <TaskBadge value={task.data.status} catalog={TASK_STATUSES} />
        </div>

        <div className="mb-6 grid gap-4 border-y py-5 sm:grid-cols-3">
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-slate-400">Tipo</p>
            <TaskBadge value={task.data.kind} catalog={TASK_KINDS} />
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-slate-400">Prioridade</p>
            <TaskBadge value={task.data.priority} catalog={TASK_PRIORITIES} />
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase text-slate-400">Prazo</p>
            <p className="text-sm">{formatDate(task.data.due_date)}</p>
          </div>
        </div>

        <TaskActions
          task={task.data}
          commands={commands}
          isExecuting={completeTask.isPending || deleteTask.isPending}
        />
      </article>
      <TaskComments
        comments={comments.data}
        isLoading={comments.isPending}
        isSending={createComment.isPending}
        onAdd={createComment.mutateAsync}
      />
      <TaskActivityHistory
        activities={activities.data}
        isLoading={activities.isPending}
      />
      <TaskEditModal
        task={task.data}
        user={user}
        isOpen={isEditing}
        isSaving={updateTask.isPending}
        onClose={() => setIsEditing(false)}
        onSave={(changes) => updateTask.mutateAsync({ taskId, changes })}
      />
    </main>
  );
}
