
export default function ProductCardSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-xl bg-white shadow motion-safe:animate-pulse"
      aria-hidden="true"
    >
      <div className="aspect-square bg-slate-200" />

      <div className="space-y-2 p-4">
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-1/3 rounded bg-slate-200" />
      </div>
    </div>
  );
}
