import { Metadata } from "next";
import { HiUserGroup } from "react-icons/hi";
import { activities } from "../data/activities";
import { site } from "../data/site";
import { sortNewest } from "../utils/content";
import PageHeading from "../components/shared/PageHeading";
import Timeline from "../components/shared/Timeline";
import EmptyState from "../components/shared/EmptyState";
import { Slide } from "../animation/Slide";

const description = "Extracurricular activities, clubs and volunteering";

export const metadata: Metadata = {
  title: "Activities",
  description,
  openGraph: {
    title: `Activities | ${site.name}`,
    description,
    url: "/activities",
    siteName: site.name,
    locale: "en-US",
    type: "website",
    images: site.ogImage,
  },
};

export default function Activities() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6">
      <PageHeading
        title="Extracurricular Activities"
        description="Clubs, communities, events and volunteering I've been part of outside of work and the classroom."
      />

      <Slide delay={0.1}>
        {activities.length > 0 ? (
          <Timeline
            items={sortNewest(activities, (a) => a.startDate)}
            fallbackIcon={<HiUserGroup />}
          />
        ) : (
          <EmptyState value="Activities" />
        )}
      </Slide>
    </main>
  );
}
