import Image from "next/image";
import Link from "next/link";
import { projects } from "../../data/projects";

export default function ProjectGrid() {
  return (
    <section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 mb-12">
      {projects.map((project) => (
        <Link
          href={`/projects/${project.slug}`}
          key={project.slug}
          className="overflow-hidden dark:bg-primary-bg bg-zinc-50 border dark:border-zinc-800 border-zinc-100 dark:hover:border-zinc-700 hover:border-zinc-200 rounded-lg"
        >
          <div className="relative w-full aspect-[40/21]">
            <Image
              src={project.coverImage?.image ?? "/images/placeholder.png"}
              alt={project.coverImage?.alt ?? project.name}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="text-lg tracking-wide mb-1">{project.name}</h3>
            <div className="text-sm dark:text-zinc-400 text-zinc-600">
              {project.tagline}
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
