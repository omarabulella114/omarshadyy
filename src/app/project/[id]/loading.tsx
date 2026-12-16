export default function ProjectDetailLoading() {
  return (
    <div className="pt-28 md:pt-36 px-6 md:px-14 max-w-6xl mx-auto w-full min-h-screen pb-20 md:pb-24">
      <div className="h-3 w-24 bg-black/10 animate-pulse mb-8" />
      <div className="h-12 md:h-16 w-3/4 max-w-xl bg-black/10 animate-pulse mb-6" />
      <div className="flex gap-8 mb-14 pb-8 border-b border-black/10">
        <div className="h-4 w-24 bg-black/10 animate-pulse" />
        <div className="h-4 w-16 bg-black/10 animate-pulse" />
      </div>
      <div className="aspect-video w-full bg-black/5 animate-pulse mb-16" />
      <div className="space-y-3 max-w-2xl">
        <div className="h-4 w-full bg-black/10 animate-pulse" />
        <div className="h-4 w-5/6 bg-black/10 animate-pulse" />
        <div className="h-4 w-2/3 bg-black/10 animate-pulse" />
      </div>
    </div>
  );
}
