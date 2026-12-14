
export default function RefreshingBadge() {
  return (
    <div
      role="status"
      className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
      Refreshing products...
    </div>
  );
}
