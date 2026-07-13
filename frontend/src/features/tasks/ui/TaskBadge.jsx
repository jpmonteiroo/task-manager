export function TaskBadge({ value, catalog }) {
  const metadata = catalog[value] ?? {
    label: value,
    badgeClassName: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs ${metadata.badgeClassName ?? "bg-slate-100 text-slate-700"}`}
    >
      {metadata.label}
    </span>
  );
}
