import { useForm } from "react-hook-form";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import { Select } from "../../../shared/components/Select";
import {
  catalogOptions,
  TASK_KINDS,
  TASK_PRIORITIES,
} from "../domain/catalogs/taskCatalog";

export function TaskForm({ onCreate, isCreating, user }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: { kind: "feature", priority: "medium" },
  });

  async function submit(task) {
    clearErrors("root");

    try {
      await onCreate({ ...task, title: task.title.trim() });
      reset();
    } catch (error) {
      setError("root.server", { message: error.message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="mb-8 grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-3"
    >
      <Input
        label="Título"
        error={errors.title?.message}
        {...register("title", {
          required: "O título é obrigatório.",
          validate: (value) =>
            value.trim().length > 0 || "O título é obrigatório.",
        })}
      />
      <Input label="Descrição" {...register("description")} />
      <Select
        label="Tipo"
        options={catalogOptions(TASK_KINDS)}
        {...register("kind")}
      />
      <Input label="Prazo" type="date" {...register("due_date")} />
      <Select
        label="Responsável"
        options={[
          { value: "", label: "Sem responsável" },
          { value: user.id, label: user.name },
        ]}
        {...register("assignee_id")}
      />
      <Select
        label="Prioridade"
        options={catalogOptions(TASK_PRIORITIES)}
        {...register("priority")}
      />
      <div className="flex items-end">
        <Button type="submit" disabled={isCreating}>
          {isCreating ? "Criando..." : "Criar task"}
        </Button>
      </div>
      {errors.root?.server && (
        <p role="alert" className="text-sm text-red-700 font-bold md:col-span-3">
          {errors.root.server.message}
        </p>
      )}
    </form>
  );
}
