import { Input } from "../../../shared/components/Input";
import { Select } from "../../../shared/components/Select";
import { catalogOptions, TASK_KINDS, TASK_PRIORITIES, TASK_STATUSES } from "../domain/catalogs/taskCatalog";

const ALL_OPTION = { value: "", label: "Todos" };

export function TaskFilters({ filters, onChange, user }) {
  function change(name, value) {
    onChange((current) => ({ ...current, [name]: value }));
  }

  return (
    <div className="mb-6 grid gap-3 rounded-2xl border bg-white p-4 md:grid-cols-3 lg:grid-cols-6">
      <Input
        label="Buscar"
        value={filters.title}
        placeholder="Título da tarefa"
        onChange={(event) => change("title", event.target.value)}
      />
      <Select label="Status" value={filters.status} options={[ALL_OPTION, ...catalogOptions(TASK_STATUSES)]} onChange={(event) => change("status", event.target.value)} />
      <Select label="Prioridade" value={filters.priority} options={[ALL_OPTION, ...catalogOptions(TASK_PRIORITIES)]} onChange={(event) => change("priority", event.target.value)} />
      <Select label="Tipo" value={filters.kind} options={[ALL_OPTION, ...catalogOptions(TASK_KINDS)]} onChange={(event) => change("kind", event.target.value)} />
      <Select label="Responsável" value={filters.assignee} options={[ALL_OPTION, { value: user.id, label: user.name }, { value: "unassigned", label: "Sem responsável" }]} onChange={(event) => change("assignee", event.target.value)} />
      <Select
        label="Ordenar"
        value={filters.sort}
        options={[
          { value: "created_at_desc", label: "Mais recentes" },
          { value: "created_at_asc", label: "Mais antigas" },
          { value: "due_date_asc", label: "Prazo" },
          { value: "priority_desc", label: "Prioridade" },
        ]}
        onChange={(event) => change("sort", event.target.value)}
      />
    </div>
  );
}
