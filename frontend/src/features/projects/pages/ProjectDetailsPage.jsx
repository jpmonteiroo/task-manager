import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../auth/context/useAuth";
import { useCompleteTask } from "../../tasks/queries/useCompleteTask";
import { useCreateTask } from "../../tasks/queries/useCreateTask";
import { useProjectTasks } from "../../tasks/queries/useProjectTasks";
import { TaskForm } from "../../tasks/ui/TaskForm";
import { TaskList } from "../../tasks/ui/TaskList";
import { useProjectDetails } from "../queries/useProjectDetails";
import { useDeleteTask } from "../../tasks/queries/useDeleteTask";
import { useUpdateTask } from "../../tasks/queries/useUpdateTask";
import { TaskBoard } from "../../tasks/ui/TaskBoard";
import { TaskFilters } from "../../tasks/ui/TaskFilters";
import { Button } from "../../../shared/components/Button";
import { Modal } from "../../../shared/components/Modal";

export function ProjectDetailsPage() {
  const { id: projectId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [deletedTaskTitle, setDeletedTaskTitle] = useState(
    location.state?.deletedTaskTitle ?? null,
  );
  const [view, setView] = useState("board");
  const [filters, setFilters] = useState({ title: "", status: "", priority: "", kind: "", assignee: "", sort: "created_at_desc" });
  const project = useProjectDetails(projectId);
  const tasks = useProjectTasks(projectId, filters);
  const createTask = useCreateTask(projectId);
  const completeTask = useCompleteTask(projectId);
  const deleteTask = useDeleteTask(projectId);
  const updateTask = useUpdateTask(projectId);

  function moveTask(task, status) {
    if (status === "completed") completeTask.mutate(task.id);
    else updateTask.mutate({ taskId: task.id, changes: { status } });
  }

  const taskCommands = {
    complete: completeTask.mutate,
    delete: deleteTask.mutateAsync,
    move: moveTask,
  };

  function closeDeleteSuccessModal() {
    setDeletedTaskTitle(null);
    if (location.state?.deletedTaskTitle) {
      navigate(location.pathname, { replace: true, state: {} });
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <Link
        to="/projects"
        className="mb-6 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        ← Voltar para projetos
      </Link>
      <div className="mb-8">
        {project.isPending && <p>Carregando projeto...</p>}
        {project.isError && (
          <p className="text-red-600">Não foi possível carregar o projeto.</p>
        )}
        {project.data && (
          <>
            <h2 className="text-3xl font-bold">{project.data.name}</h2>
            <p className="text-slate-500">{project.data.description}</p>
          </>
        )}
      </div>

      <TaskForm
        onCreate={createTask.mutateAsync}
        isCreating={createTask.isPending}
        user={user}
      />

      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-semibold">Tarefas</h3>
        <div className="flex gap-2">
          <Button variant={view === "board" ? "primary" : "secondary"} onClick={() => setView("board")}>Kanban</Button>
          <Button variant={view === "list" ? "primary" : "secondary"} onClick={() => setView("list")}>Lista</Button>
        </div>
      </div>
      <TaskFilters filters={filters} onChange={setFilters} user={user} />

      {tasks.isPending && <p>Carregando tasks...</p>}
      {tasks.isError && (
        <p className="text-red-600">Não foi possível carregar as tasks.</p>
      )}
      {tasks.isSuccess && view === "list" && (
        <TaskList
          tasks={tasks.data}
          commands={taskCommands}
          executingTaskId={
            completeTask.isPending
              ? completeTask.variables
              : deleteTask.isPending
                ? deleteTask.variables
                : null
          }
          onDeleteSuccess={(task) => setDeletedTaskTitle(task.title)}
        />
      )}
      {tasks.isSuccess && view === "board" && (
        <TaskBoard
          tasks={tasks.data}
          commands={taskCommands}
          executingTaskId={completeTask.isPending ? completeTask.variables : null}
          onDeleteSuccess={(task) => setDeletedTaskTitle(task.title)}
        />
      )}
      <Modal
        isOpen={Boolean(deletedTaskTitle)}
        onClose={closeDeleteSuccessModal}
        title="Tarefa excluída"
        footer={<Button onClick={closeDeleteSuccessModal}>Entendi</Button>}
      >
        A tarefa “{deletedTaskTitle}” foi excluída com sucesso.
      </Modal>
    </main>
  );
}
