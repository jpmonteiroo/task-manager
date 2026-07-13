export function Input({ label, error, ...props }) {
  const errorId = error && props.name ? `${props.name}-error` : undefined;

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        className={`w-full rounded-xl border px-3 py-2 outline-none ${
          error
            ? "border-red-500 bg-red-50 focus:border-red-600"
            : "border-slate-300 focus:border-indigo-500"
        }`}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        {...props}
      />
      {error && (
        <span id={errorId} role="alert" className="mt-1 block text-xs text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
