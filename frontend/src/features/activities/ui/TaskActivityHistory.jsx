const ACTIVITY_LABELS = {
  task_created: "criou a tarefa",
  task_updated: "atualizou a tarefa",
  task_completed: "concluiu a tarefa",
  comment_added: "adicionou um comentário",
};

export function TaskActivityHistory({ activities, isLoading }) {
  return (
    <section className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold">Histórico de atividades</h3>
      {isLoading && <p className="mt-4 text-sm text-slate-500">Carregando histórico...</p>}
      <ol className="mt-4 space-y-3">
        {activities?.map((activity) => (
          <li key={activity.id} className="border-l-2 border-indigo-200 pl-4 text-sm">
            <p>
              <strong>{activity.metadata.actor?.name ?? "Sistema"}</strong>{" "}
              {ACTIVITY_LABELS[activity.event_type] ?? activity.event_type}
            </p>
            {activity.metadata.changes && (
              <p className="mt-1 text-xs text-slate-500">
                Campos alterados: {Object.keys(activity.metadata.changes).join(", ")}
              </p>
            )}
            <time className="text-xs text-slate-400">
              {new Date(activity.created_at).toLocaleString("pt-BR")}
            </time>
          </li>
        ))}
      </ol>
    </section>
  );
}
