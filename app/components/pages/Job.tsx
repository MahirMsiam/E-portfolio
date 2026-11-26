import { jobs } from "../../data/jobs";
import { Slide } from "../../animation/Slide";
import Timeline from "../shared/Timeline";
import EmptyState from "../shared/EmptyState";
import { RiBriefcase3Fill } from "react-icons/ri";

export default function Job() {
  return (
    <section className="mt-32">
      <Slide delay={0.16}>
        <div className="mb-16">
          <h2 className="font-incognito text-4xl mb-4 font-bold tracking-tight">
            Work Experience
          </h2>
        </div>
      </Slide>

      {jobs.length > 0 ? (
        <Slide delay={0.18}>
          <Timeline items={jobs} fallbackIcon={<RiBriefcase3Fill />} />
        </Slide>
      ) : (
        <EmptyState
          icon={<RiBriefcase3Fill />}
          title="Work Experience Not Provided"
          message="No work experience yet. Add entries in app/data/jobs.ts."
        />
      )}
    </section>
  );
}
