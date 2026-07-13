import { TaskCard } from "./TaskCard";

export function TaskList({ tasks, commands, executingTaskId, onDeleteSuccess }) {
  if (tasks.length === 0) {
    return <p className="text-sm text-slate-500">Nenhuma task criada.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          commands={commands}
          isExecuting={executingTaskId === task.id}
          onDeleteSuccess={onDeleteSuccess}
        />
      ))}
    </div>
  );
}
