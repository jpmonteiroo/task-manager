export function AuthCard({ title, children, footer }) {
  return (
    <div className="mx-auto mt-20 max-w-md rounded-2xl bg-white p-8 shadow">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {children}
      <div className="mt-4 text-sm">{footer}</div>
    </div>
  );
}
