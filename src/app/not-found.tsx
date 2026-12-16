import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mb-4">404</p>
      <h1 className="font-serif text-4xl md:text-6xl font-bold text-black mb-6">
        Page Not Found
      </h1>
      <p className="text-gray-500 text-sm md:text-base max-w-md mb-10 font-light">
        The page or project you are looking for may have been moved or removed.
      </p>
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="uppercase tracking-[0.3em] text-xs text-black border-b border-black pb-1 hover:opacity-60 transition-opacity"
        >
          Back Home
        </Link>
        <Link
          href="/films"
          className="uppercase tracking-[0.3em] text-xs text-gray-500 hover:text-black transition-colors"
        >
          View Films
        </Link>
      </div>
    </div>
  );
}
