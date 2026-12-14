export default function EmptyState({
  title,
  description,
  action,
}) {
  return (
    <div className="mx-auto max-w-sm py-12 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>

      {description && (
        <p className="mt-1 text-slate-600">{description}</p>
      )}

      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}