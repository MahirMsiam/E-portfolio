import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BiLinkExternal, BiLogoGithub } from "react-icons/bi";
import { projects } from "../../data/projects";
import Paragraphs from "../../components/shared/Paragraphs";
import { Slide } from "../../animation/Slide";

type Props = {
  params: {
    project: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }));
}

const fallbackImage = "/images/placeholder.png";

const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export function generateMetadata({ params }: Props): Metadata {
  const project = findProject(params.project);
  if (!project) return {};
  return {
    title: `${project.name} | Project`,
    description: project.tagline,
    openGraph: {
      images: project.coverImage?.image ?? fallbackImage,
      title: project.name,
      description: project.tagline,
      url: `/projects/${project.slug}`,
    },
  };
}

export default function Project({ params }: Props) {
  const project = findProject(params.project);
  if (!project) notFound();

  return (
    <main className="max-w-6xl mx-auto lg:px-16 px-8">
      <Slide>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start justify-between flex-wrap mb-4">
            <h1 className="font-incognito font-black tracking-tight sm:text-5xl text-3xl mb-4 max-w-md">
              {project.name}
            </h1>

            <div className="flex items-center gap-x-2">
              <a
                href={project.projectUrl}
                rel="noreferrer noopener"
                target="_blank"
                className={`flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg dark:text-white text-zinc-700 border border-transparent rounded-md px-4 py-2 duration-200 ${
                  !project.projectUrl
                    ? "cursor-not-allowed opacity-80"
                    : "cursor-pointer hover:dark:border-zinc-700 hover:border-zinc-200"
                }`}
              >
                <BiLinkExternal aria-hidden="true" />
                {project.projectUrl ? "Live URL" : "Coming Soon"}
              </a>

              <a
                href={project.repository}
                rel="noreferrer noopener"
                target="_blank"
                className={`flex items-center gap-x-2 dark:bg-primary-bg bg-secondary-bg dark:text-white text-zinc-700 border border-transparent rounded-md px-4 py-2 duration-200 ${
                  !project.repository
                    ? "cursor-not-allowed opacity-80"
                    : "cursor-pointer hover:dark:border-zinc-700 hover:border-zinc-200"
                }`}
              >
                <BiLogoGithub aria-hidden="true" />
                {project.repository ? "GitHub" : "No Repo"}
              </a>
            </div>
          </div>

          <div className="relative w-full h-40 pt-[52.5%]">
            <Image
              className="rounded-xl border dark:border-zinc-800 border-zinc-100 object-cover"
              fill
              src={project.coverImage?.image ?? fallbackImage}
              alt={project.coverImage?.alt ?? project.name}
              quality={100}
            />
          </div>

          <div className="mt-8 dark:text-zinc-400 text-zinc-600 leading-relaxed">
            <Paragraphs items={project.description} />
          </div>
        </div>
      </Slide>
    </main>
  );
}
