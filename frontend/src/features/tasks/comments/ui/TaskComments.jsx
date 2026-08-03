import { useState } from "react";
import { Button } from "../../../../shared/components/Button";

export function TaskComments({ comments, isLoading, isSending, onAdd }) {
  const [body, setBody] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (!body.trim()) return;
    await onAdd(body.trim());
    setBody("");
  }

  return (
    <section className="mt-6 rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold">Comentários</h3>
      <form className="mt-4 flex gap-3" onSubmit={submit}>
        <textarea
          className="min-h-20 flex-1 rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Escreva um comentário..."
          aria-label="Novo comentário"
        />
        <Button type="submit" disabled={isSending || !body.trim()}>
          {isSending ? "Enviando..." : "Comentar"}
        </Button>
      </form>
      <div className="mt-5 space-y-4">
        {isLoading && <p className="text-sm text-slate-500">Carregando comentários...</p>}
        {comments?.map((comment) => (
          <article key={comment.id} className="border-t pt-4">
            <div className="flex justify-between gap-4 text-sm">
              <strong>{comment.author.name}</strong>
              <time className="text-slate-400">
                {new Date(comment.createdAt).toLocaleString("pt-BR")}
              </time>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{comment.body}</p>
          </article>
        ))}
        {!isLoading && comments?.length === 0 && (
          <p className="text-sm text-slate-500">Nenhum comentário ainda.</p>
        )}
      </div>
    </section>
  );
}
