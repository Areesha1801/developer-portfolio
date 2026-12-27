import { Introduction } from "@/components/Introduction";
import { projectCardId } from "@/components/ProjectIndex";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

// Task 8 fills these sections. Until then the header links need somewhere to go.
const emptySections = [
  { id: "skills", title: "Skills" },
  { id: "experience", title: "Experience" },
  { id: "about", title: "About" },
];

export default function HomePage() {
  return (
    <main className="page-width pb-space-10">
      <Introduction profile={profile} projects={projects} />
      <section id="projects" className="pt-20 tablet:pt-space-10">
        <h2 className="mb-space-6 text-h2">Projects</h2>
        {/* Plain cards, so the project list has somewhere to jump. Tasks 7b and 7c design them. */}
        {projects.map((project) => (
          <article key={project.slug} id={projectCardId(project)}>
            <h3 className="text-h3">{project.title}</h3>
            <p className="mt-space-3 max-w-[34em] text-pretty text-text-soft">{project.summary}</p>
          </article>
        ))}
      </section>
      {emptySections.map(({ id, title }) => (
        <section key={id} id={id} className="pt-20 tablet:pt-space-10">
          <h2 className="text-h2">{title}</h2>
        </section>
      ))}
    </main>
  );
}
