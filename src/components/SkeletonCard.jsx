export default function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white dark:border-white/10 dark:bg-ink-soft">
      <div className="aspect-[4/3] animate-pulse bg-porcelain-dim dark:bg-white/5" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-porcelain-dim dark:bg-white/5" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-porcelain-dim dark:bg-white/5" />
        <div className="h-3 w-full animate-pulse rounded bg-porcelain-dim dark:bg-white/5" />
      </div>
    </div>
  );
}
