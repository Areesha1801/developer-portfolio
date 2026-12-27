import type { ReactNode } from "react";
import type { Project } from "@/content/schema";

// The id of a project's card on the home page. The list below links to it.
export function projectCardId({ slug }: Project): string {
  return `project-${slug}`;
}

export function ProjectIndex({ projects }: { projects: Project[] }): ReactNode {
  return (
    <nav aria-label="Selected projects">
      <ul className="border-t-2 border-text text-[1.0625rem]">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-line">
            <a
              href={`#${projectCardId(project)}`}
              className="flex flex-wrap justify-between gap-x-space-4 py-space-3 transition-colors hover:text-accent"
            >
              <span className="font-semibold">{project.title}</span>
              <span className="text-text-muted">{project.stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
