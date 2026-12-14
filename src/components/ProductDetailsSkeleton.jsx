
export default function ProductDetailsSkeleton() {
  return (
    <div
      className="mx-auto max-w-5xl animate-pulse rounded-xl bg-white p-6 shadow"
      aria-hidden="true"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="aspect-square rounded-xl bg-slate-200" />

        <div className="space-y-5">
          <div className="h-6 w-3/4 rounded bg-slate-200" />
          <div className="h-4 w-1/3 rounded bg-slate-200" />
          <div className="h-8 w-1/4 rounded bg-slate-200" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-full rounded bg-slate-200" />
            <div className="h-4 w-2/3 rounded bg-slate-200" />
          </div>
          <div className="h-10 w-40 rounded-lg bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
