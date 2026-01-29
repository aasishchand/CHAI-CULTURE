export default function ProductCardSkeleton() {
  return (
    <article className="flex min-w-[280px] flex-col overflow-hidden rounded-3xl border border-lightGold/60 bg-softBeige/70 shadow-sm sm:min-w-[320px]">
      <div className="aspect-[3/4] w-full animate-pulse bg-lightGold/50" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="h-5 w-3/4 animate-pulse rounded bg-lightGold/50" />
        <div className="h-4 w-full animate-pulse rounded bg-lightGold/40" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-lightGold/40" />
        <div className="mt-2 h-5 w-16 animate-pulse rounded bg-lightGold/50" />
      </div>
    </article>
  )
}
