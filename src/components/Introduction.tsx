import type { ReactNode } from "react";
import type { Profile, Project } from "@/content/schema";
import { ProjectIndex } from "./ProjectIndex";

type IntroductionProps = { profile: Profile; projects: Project[] };

export function Introduction({ profile, projects }: IntroductionProps): ReactNode {
  return (
    <section className="pt-[clamp(48px,7vw,96px)]">
      {/* The small negative margin lines the big "A" up with the text below it. */}
      <h1 className="-ml-[0.04em] text-display text-balance">{profile.name}</h1>
      <div className="mt-[clamp(32px,5vw,64px)] grid items-start gap-x-[clamp(32px,6vw,88px)] gap-y-14 desktop:grid-cols-2">
        <div className="flex flex-col items-start gap-5">
          <p className="text-[clamp(1.625rem,2.5vw,2.125rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-accent">
            {profile.headline}
          </p>
          <p className="max-w-[30em] text-lead text-pretty text-text-soft">
            {profile.introduction}
          </p>
          {/* Task 8 adds "Download CV" beside this button, once the PDF exists. */}
          <a
            href="#projects"
            className="mt-space-3 inline-flex min-h-12 items-center rounded-control bg-accent px-5.5 text-[1.0625rem] font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            View projects
          </a>
        </div>
        <ProjectIndex projects={projects} />
      </div>
    </section>
  );
}
