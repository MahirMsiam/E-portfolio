import { profile } from "./data/profile";
import HeroShape from "./components/shared/HeroShape";
import ProjectGrid from "./components/shared/ProjectGrid";
import Social from "./components/shared/Social";
import { Slide } from "./animation/Slide";
import ContributionGraph from "./components/pages/GithubCalendarComponent";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto md:px-16 px-6 lg:mt-32 mt-20">
      <section className="flex xl:flex-row flex-col xl:items-center items-start xl:justify-center justify-between gap-x-12 mb-16">
        <div className="lg:max-w-2xl max-w-2xl">
          <Slide>
            <h1 className="font-incognito font-semibold tracking-tight text-3xl sm:text-5xl mb-6 lg:leading-[3.7rem] leading-tight w-full">
              {profile.headline}
            </h1>
            <p className="text-base dark:text-zinc-400 text-zinc-600 leading-relaxed">
              {profile.shortBio}
            </p>
          </Slide>
          <Slide delay={0.1}>
            <Social type="social" />
          </Slide>
        </div>
        <Slide delay={0.14}>
          <HeroShape />
        </Slide>
      </section>
      <ContributionGraph />
      <section className="mt-32">
        <Slide delay={0.16}>
          <h2 className="font-incognito text-4xl mb-8 font-bold tracking-tight">
            Projects
          </h2>
        </Slide>
        <Slide delay={0.18}>
          <ProjectGrid />
        </Slide>
      </section>
    </main>
  );
}
