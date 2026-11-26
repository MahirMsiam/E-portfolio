import { Metadata } from "next";
import { HiUserGroup } from "react-icons/hi";
import { activities } from "../data/activities";
import PageHeading from "../components/shared/PageHeading";
import Timeline from "../components/shared/Timeline";
import EmptyState from "../components/shared/EmptyState";
import { Slide } from "../animation/Slide";

export const metadata: Metadata = {
  title: "Activities | Your Name",
  description: "Extracurricular activities, clubs and volunteering",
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
          <Timeline items={activities} fallbackIcon={<HiUserGroup />} />
        ) : (
          <EmptyState value="Activities" />
        )}
      </Slide>
    </main>
  );
}
