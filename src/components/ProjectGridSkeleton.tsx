export default function ProjectGridSkeleton() {
  return (
    <div className="pt-28 md:pt-36 px-6 md:px-14 max-w-7xl mx-auto w-full min-h-screen pb-20 md:pb-24">
      <div className="mb-10 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-black/10 pb-8 md:pb-10">
        <div className="space-y-3">
          <div className="h-3 w-28 bg-black/10 animate-pulse" />
          <div className="h-12 md:h-16 w-48 md:w-64 bg-black/10 animate-pulse" />
        </div>
        <div className="h-3 w-20 bg-black/10 animate-pulse" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[4/3] w-full bg-black/5 animate-pulse mb-4" />
            <div className="h-4 w-2/3 mx-auto bg-black/10 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
