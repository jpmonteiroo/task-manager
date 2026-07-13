import {
  TASK_KINDS,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from "../domain/catalogs/taskCatalog";
import { TaskActions } from "./TaskActions";
import { TaskBadge } from "./TaskBadge";
import { Link } from "react-router-dom";

export function TaskCard({ task, commands, isExecuting, compact = false, onDeleteSuccess }) {
  return (
    <article className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            to={`/tasks/${task.id}`}
            className="font-semibold hover:text-indigo-600"
          >
            {task.title}
          </Link>
          <p className="break-words text-sm text-slate-500">{task.description}</p>
        </div>
        <TaskBadge value={task.status} catalog={TASK_STATUSES} />
      </div>

      <div className="mb-4 flex gap-2">
        <TaskBadge value={task.kind} catalog={TASK_KINDS} />
        <TaskBadge value={task.priority} catalog={TASK_PRIORITIES} />
      </div>
      <p className="mb-3 text-xs text-slate-500">
        Responsável: {task.assignee?.name ?? "Não atribuído"}
      </p>

      <div
        className={`mt-4 grid items-center gap-3 ${
          compact ? "grid-cols-2" : "grid-cols-3"
        }`}
      >
        <Link
          to={`/tasks/${task.id}`}
          className={`justify-self-start text-sm font-medium text-indigo-600 hover:text-indigo-700 ${
            compact ? "col-span-2" : ""
          }`}
        >
          Ver detalhes
        </Link>
        <TaskActions
          task={task}
          commands={commands}
          isExecuting={isExecuting}
          onDeleteSuccess={onDeleteSuccess}
          actionNames={["complete"]}
          className={compact ? "justify-self-start" : "justify-self-center"}
        />
        <TaskActions
          task={task}
          commands={commands}
          isExecuting={isExecuting}
          actionNames={["delete"]}
          onDeleteSuccess={onDeleteSuccess}
          className="justify-self-end"
        />
      </div>
    </article>
  );
}
