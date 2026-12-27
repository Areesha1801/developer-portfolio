import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { Project } from "@/content/schema";
import { ProjectIndex } from "./ProjectIndex";

const project: Project = {
  slug: "first-project",
  title: "First project",
  stack: "TypeScript",
  summary: "One sentence about the project.",
  technologies: ["TypeScript"],
  repositories: [],
};

test("the list has one row for each project, in order, with its name and stack", () => {
  const second = { ...project, slug: "second-project", title: "Second project", stack: "Python" };
  const html = renderToStaticMarkup(<ProjectIndex projects={[project, second]} />);

  // Each row's address and text, without the tags inside it.
  const rows = [...html.matchAll(/<a href="([^"]*)".*?>(.*?)<\/a>/g)].map(([, href, content]) => [
    href,
    content?.replace(/<[^>]+>/g, "|"),
  ]);
  expect(rows).toEqual([
    ["#project-first-project", "|First project||TypeScript|"],
    ["#project-second-project", "|Second project||Python|"],
  ]);
});
