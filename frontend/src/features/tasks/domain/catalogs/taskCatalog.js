export const TASK_KINDS = {
  feature: {
    label: "Funcionalidade",
    badgeClassName: "bg-indigo-50 text-indigo-700",
  },
  bug: {
    label: "Erro",
    badgeClassName: "bg-red-50 text-red-700",
  },
  chore: {
    label: "Manutenção",
    badgeClassName: "bg-slate-100 text-slate-700",
  },
  study: {
    label: "Estudo",
    badgeClassName: "bg-violet-50 text-violet-700",
  },
};

export const TASK_PRIORITIES = {
  low: { label: "Baixa", badgeClassName: "bg-slate-100 text-slate-700" },
  medium: { label: "Média", badgeClassName: "bg-blue-50 text-blue-700" },
  high: { label: "Alta", badgeClassName: "bg-orange-50 text-orange-700" },
  urgent: { label: "Urgente", badgeClassName: "bg-red-50 text-red-700" },
};

export const TASK_STATUSES = {
  pending: { label: "Pendente" },
  in_progress: { label: "Em andamento" },
  completed: { label: "Concluída" },
  archived: { label: "Arquivada" },
};

export function catalogOptions(catalog) {
  return Object.entries(catalog).map(([value, metadata]) => ({
    value,
    label: metadata.label,
  }));
}
