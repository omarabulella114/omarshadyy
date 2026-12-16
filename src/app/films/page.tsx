import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export const metadata = {
  title: "Films | Omar Shady",
  description: "A curated selection of cinematic films directed and produced by Omar Shady.",
};

export default async function FilmsPage() {
  const { data: films } = await supabase
    .from("projects")
    .select("id, title, cover_image_url, cover_position, year, role")
    .eq("category", "film")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="pt-28 md:pt-36 px-6 md:px-14 max-w-7xl mx-auto w-full min-h-screen pb-20 md:pb-24">

      {/* Header */}
      <div className="mb-10 md:mb-16 animate-fade-in-up flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-black/10 pb-8 md:pb-10">
        <div>
          <p className="text-xs tracking-[0.4em] text-gray-500 uppercase mb-2 md:mb-3">Selected Work</p>
          <h1 className="font-serif text-4xl md:text-7xl font-bold leading-none text-black">Films</h1>
        </div>
        {films && films.length > 0 && (
          <p className="text-gray-500 text-xs tracking-widest uppercase">{films.length} {films.length === 1 ? "project" : "projects"}</p>
        )}
      </div>

      {films && films.length > 0 ? (
        /* Clean 2-column Symmetrical Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {films.map((film, index) => (
            <Link
              href={`/project/${film.id}`}
              key={film.id}
              className="group block animate-fade-in-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden mb-4 bg-black/5">
                {film.cover_image_url ? (
                  <Image
                    src={film.cover_image_url}
                    alt={film.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={80}
                    className="object-cover transform group-hover:scale-105 transition-all duration-1000 ease-out"
                    style={{ objectPosition: film.cover_position || "center" }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-neutral-100">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-300">No Image</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center text-center mt-2 gap-1">
                <h2 className="font-serif text-base md:text-lg font-semibold tracking-widest text-black group-hover:opacity-60 transition-opacity duration-300">
                  {film.title}
                </h2>
                {(film.role || film.year) && (
                  <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[film.role, film.year].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 md:py-32 text-center animate-fade-in-up animation-delay-200">
          <p className="text-gray-500 text-sm tracking-[0.3em] uppercase">No films published yet</p>
          <p className="text-gray-400 text-xs mt-2">Check back soon.</p>
        </div>
      )}

      {/* Bottom Cross-Navigation */}
      <div className="mt-20 md:mt-24 pt-8 border-t border-black/10 flex justify-end">
        <Link
          href="/creative-projects"
          className="group inline-flex items-center gap-3 uppercase tracking-[0.3em] text-xs md:text-sm font-light text-gray-500 hover:text-black transition-colors duration-300"
        >
          <span>Explore Creative Projects</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
