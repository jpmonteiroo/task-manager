import { TASK_STATUSES } from "../domain/catalogs/taskCatalog";
import { TaskCard } from "./TaskCard";

const BOARD_STATUSES = ["pending", "in_progress", "completed", "archived"];

export function TaskBoard({ tasks, commands, executingTaskId, onDeleteSuccess }) {
  function drop(event, status) {
    event.preventDefault();
    const taskId = event.dataTransfer.getData("text/task-id");
    const task = tasks.find((item) => item.id.toString() === taskId);
    if (task && task.status !== status) commands.move(task, status);
  }

  return (
    <div className="grid items-start gap-4 overflow-x-auto lg:grid-cols-4">
      {BOARD_STATUSES.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status);
        return (
          <section
            key={status}
            className="min-w-64 rounded-2xl bg-slate-200/70 p-3"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => drop(event, status)}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <h3 className="font-semibold">{TASK_STATUSES[status].label}</h3>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500">{columnTasks.length}</span>
            </div>
            <div className="space-y-3">
              {columnTasks.map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(event) => event.dataTransfer.setData("text/task-id", task.id)}
                >
                  <TaskCard
                    task={task}
                    commands={commands}
                isExecuting={executingTaskId === task.id}
                onDeleteSuccess={onDeleteSuccess}
                    compact
                  />
                </div>
              ))}
              {columnTasks.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500">Arraste uma tarefa para cá</p>}
            </div>
          </section>
        );
      })}
    </div>
  );
}
