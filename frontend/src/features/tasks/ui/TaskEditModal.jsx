import { useForm } from "react-hook-form";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import { Modal } from "../../../shared/components/Modal";
import { Select } from "../../../shared/components/Select";
import { catalogOptions, TASK_KINDS, TASK_PRIORITIES } from "../domain/catalogs/taskCatalog";

export function TaskEditModal({ task, user, isOpen, isSaving, onClose, onSave }) {
  const { register, handleSubmit } = useForm({
    values: {
      title: task.title,
      description: task.description ?? "",
      kind: task.kind,
      priority: task.priority,
      due_date: task.due_date ?? "",
      assignee_id: task.assignee?.id ?? "",
    },
  });

  async function submit(values) {
    await onSave(values);
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Editar tarefa"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button type="submit" form="task-edit-form" disabled={isSaving}>{isSaving ? "Salvando..." : "Salvar"}</Button>
        </>
      }
    >
      <form id="task-edit-form" className="grid gap-4" onSubmit={handleSubmit(submit)}>
        <Input label="Título" {...register("title", { required: true })} />
        <Input label="Descrição" {...register("description")} />
        <Select label="Tipo" options={catalogOptions(TASK_KINDS)} {...register("kind")} />
        <Select label="Prioridade" options={catalogOptions(TASK_PRIORITIES)} {...register("priority")} />
        <Input label="Prazo" type="date" {...register("due_date")} />
        <Select label="Responsável" options={[{ value: "", label: "Sem responsável" }, { value: user.id, label: user.name }]} {...register("assignee_id")} />
      </form>
    </Modal>
  );
}
