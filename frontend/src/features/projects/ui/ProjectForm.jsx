import { useForm } from "react-hook-form";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";

export function ProjectForm({ onCreate, isCreating }) {
  const { register, handleSubmit, reset } = useForm();

  async function submit(project) {
    await onCreate(project);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="mb-8 grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-3"
    >
      <Input label="Nome" {...register("name", { required: true })} />
      <Input label="Descrição" {...register("description")} />
      <div className="flex items-end">
        <Button type="submit" disabled={isCreating}>
          {isCreating ? "Criando..." : "Criar projeto"}
        </Button>
      </div>
    </form>
  );
}
