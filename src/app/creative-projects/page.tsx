import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export const metadata = {
  title: "Creative Projects | Omar Shady",
  description: "Creative photography and visual art projects by Omar Shady.",
};

export default async function CreativeProjectsPage() {
  const { data: projects } = await supabase
    .from("projects")
    .select("id, title, cover_image_url, cover_position, year, role")
    .eq("category", "creative")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="pt-28 md:pt-36 px-6 md:px-14 max-w-7xl mx-auto w-full min-h-screen pb-20 md:pb-24">

      {/* Header */}
      <div className="mb-10 md:mb-16 animate-fade-in-up flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-black/10 pb-8 md:pb-10">
        <div>
          <p className="text-xs tracking-[0.4em] text-gray-500 uppercase mb-2 md:mb-3">Selected Work</p>
          <h1 className="font-serif text-4xl md:text-7xl font-bold leading-none text-black">Creative</h1>
        </div>
        {projects && projects.length > 0 && (
          <p className="text-gray-500 text-xs tracking-widest uppercase">{projects.length} {projects.length === 1 ? "project" : "projects"}</p>
        )}
      </div>

      {projects && projects.length > 0 ? (
        /* Clean 3-column Symmetrical Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <Link
              href={`/project/${project.id}`}
              key={project.id}
              className="group block animate-fade-in-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden mb-4 bg-black/5">
                {project.cover_image_url ? (
                  <Image
                    src={project.cover_image_url}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={80}
                    className="object-cover transform group-hover:scale-105 transition-all duration-1000 ease-out"
                    style={{ objectPosition: project.cover_position || "center" }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-neutral-100">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-300">No Image</span>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center text-center mt-2 gap-1">
                <h2 className="font-serif text-sm md:text-base font-semibold tracking-widest text-black group-hover:opacity-60 transition-opacity duration-300">
                  {project.title}
                </h2>
                {(project.role || project.year) && (
                  <p className="text-[11px] tracking-[0.2em] uppercase text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[project.role, project.year].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 md:py-32 text-center animate-fade-in-up animation-delay-200">
          <p className="text-gray-500 text-sm tracking-[0.3em] uppercase">No projects published yet</p>
          <p className="text-gray-400 text-xs mt-2">Check back soon.</p>
        </div>
      )}

      {/* Bottom Cross-Navigation */}
      <div className="mt-20 md:mt-24 pt-8 border-t border-black/10 flex justify-end">
        <Link
          href="/films"
          className="group inline-flex items-center gap-3 uppercase tracking-[0.3em] text-xs md:text-sm font-light text-gray-500 hover:text-black transition-colors duration-300"
        >
          <span>Explore Films</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
