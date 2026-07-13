import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../../shared/components/Button";
import { Input } from "../../../shared/components/Input";
import { useAuth } from "../context/useAuth";
import { AuthCard } from "../ui/AuthCard";

export function LoginPage() {
  const { register, handleSubmit } = useForm();
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(credentials) {
    setError(null);
    setIsSubmitting(true);

    try {
      await login(credentials);
      navigate("/projects");
    } catch {
      setError("Email ou senha inválidos.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Entrar"
      footer={
        <>
          Não tem conta?{" "}
          <Link to="/register" className="text-indigo-600">
            Criar conta
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Input label="Email" type="email" {...register("email")} />
        <Input label="Senha" type="password" {...register("password")} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </AuthCard>
  );
}
