import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import { useAuth } from "../context/useAuth";
import { AuthCard } from "../ui/AuthCard";

export function RegisterPage() {
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register: signUp } = useAuth();
  const navigate = useNavigate();

  async function submit(user) {
    setError(null);
    setIsSubmitting(true);

    try {
      await signUp(user);
      navigate("/projects");
    } catch {
      setError("Não foi possível criar a conta.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Criar conta"
      footer={
        <>
          Já tem conta?{" "}
          <Link to="/login" className="text-indigo-600">
            Entrar
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Input label="Nome" {...register("name")} />
        <Input label="Email" type="email" {...register("email")} />
        <Input label="Senha" type="password" {...register("password")} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Criando..." : "Criar conta"}
        </Button>
      </form>
    </AuthCard>
  );
}
