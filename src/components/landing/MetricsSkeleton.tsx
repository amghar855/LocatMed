export function MetricsSkeleton() {
  return (
    <div className="space-y-24">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10 h-10 max-w-md rounded-lg landing-shimmer" />
        <div className="grid auto-rows-[220px] grid-cols-1 gap-6 md:grid-cols-12">
          <div className="min-h-[300px] rounded-[2rem] landing-shimmer md:col-span-8 md:row-span-2" />
          <div className="min-h-[420px] rounded-[2rem] landing-shimmer md:col-span-4 md:row-span-3" />
          <div className="min-h-[140px] rounded-[2rem] landing-shimmer md:col-span-8" />
        </div>
      </div>
      <div className="border-y border-white/5 bg-surface-container-low/30 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 h-12 max-w-sm rounded-lg landing-shimmer" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-40 rounded-[2rem] landing-shimmer"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
