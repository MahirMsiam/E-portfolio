import { Metadata } from "next";
import { projects } from "../data/projects";
import { site } from "../data/site";
import EmptyState from "../components/shared/EmptyState";
import { Slide } from "../animation/Slide";
import PageHeading from "../components/shared/PageHeading";
import ProjectGrid from "../components/shared/ProjectGrid";

const description = `Explore projects built by ${site.name}`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: {
    title: `Projects | ${site.name}`,
    description,
    url: "/projects",
    siteName: site.name,
    locale: "en-US",
    type: "website",
    images: site.ogImage,
  },
};

export default function Project() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Projects"
        description="I've worked on tons of little projects over the years but these are the ones that I'm most proud of. Many of them are open-source, so if you see something that piques your interest, check out the code and contribute if you have ideas on how it can be improved."
      />

      <Slide delay={0.1}>
        {projects.length > 0 ? (
          <ProjectGrid />
        ) : (
          <EmptyState value="Projects" />
        )}
      </Slide>
    </main>
  );
}
