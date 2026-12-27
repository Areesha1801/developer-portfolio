import { expect, test } from "vitest";
import { profileSchema, projectSchema, projectsSchema, type Profile, type Project } from "./schema";

const project: Project = {
  slug: "sample-project",
  title: "Sample project",
  stack: "TypeScript",
  summary: "One sentence about the project.",
  technologies: ["TypeScript"],
  repositories: [{ label: "Repository", url: "https://github.com/example/sample" }],
};

const profile: Profile = {
  name: "Sample Name",
  headline: "Sample developer",
  introduction: "One sentence about the person.",
  github: "https://github.com/example",
};

// The place of every broken rule, such as "repositories.0.url". Empty when the content is fine.
function problems(
  schema: typeof profileSchema | typeof projectSchema | typeof projectsSchema,
  content: unknown,
): string[] {
  const result = schema.safeParse(content);
  return result.success ? [] : result.error.issues.map((issue) => issue.path.join("."));
}

test("complete content is accepted, with or without the optional parts", () => {
  expect(problems(projectSchema, project)).toEqual([]);
  expect(
    problems(projectSchema, {
      ...project,
      demo: "https://example.com/demo",
      image: { src: "/images/sample.png", alt: "The start screen" },
    }),
  ).toEqual([]);

  expect(problems(profileSchema, profile)).toEqual([]);
  expect(
    problems(profileSchema, {
      ...profile,
      email: "name@example.com",
      linkedIn: "https://www.linkedin.com/in/example/",
    }),
  ).toEqual([]);
});

test.each([
  ["title", { title: "[YOUR WEB APP]" }],
  ["stack", { stack: "TypeScript, [HOSTING]" }],
  ["summary", { summary: "Built for [who it is for]." }],
  ["technologies.0", { technologies: ["[FRAMEWORK]"] }],
  ["repositories.0.label", { repositories: [{ ...project.repositories[0], label: "[LABEL]" }] }],
  [
    "repositories.0.url",
    { repositories: [{ label: "Repository", url: "https://github.com/example/[REPO]" }] },
  ],
  ["demo", { demo: "https://example.com/[DEMO]" }],
  ["image.src", { image: { src: "/images/[SCREENSHOT].png", alt: "The start screen" } }],
  ["image.alt", { image: { src: "/sample.png", alt: "[Describe the picture]" } }],
])("a bracketed placeholder in a project's %s is rejected", (place, change) => {
  expect(problems(projectSchema, { ...project, ...change })).toEqual([place]);
});

test.each([
  ["name", { name: "[YOUR NAME]" }],
  ["headline", { headline: "[JOB TITLE]" }],
  ["introduction", { introduction: "I build [what you build]." }],
  ["email", { email: "[YOUR EMAIL]" }],
  ["linkedIn", { linkedIn: "https://www.linkedin.com/in/[YOU]" }],
  ["github", { github: "https://github.com/[YOU]" }],
])("a bracketed placeholder in the profile's %s is rejected", (place, change) => {
  expect(problems(profileSchema, { ...profile, ...change })).toEqual([place]);
});

test.each([
  ["no https://", "github.com/example/sample"],
  ["not secure", "http://github.com/example/sample"],
  ["runs code", "javascript:alert(1)"],
  // Browsers read this as a page on our own site, not as a link to GitHub.
  ["no slashes", "https:github.com/example/sample"],
  ["another website", "https://example.com/example/sample"],
  ["a lookalike website", "https://github.com.example.com/sample"],
  ["empty", ""],
])("a bad repository link is rejected: %s", (_reason, url) => {
  const repositories = [{ label: "Repository", url }];

  expect(problems(projectSchema, { ...project, repositories })).toContain("repositories.0.url");
});

test("a bad demo, GitHub or LinkedIn link is rejected", () => {
  expect(problems(projectSchema, { ...project, demo: "http://example.com" })).toEqual(["demo"]);
  expect(problems(profileSchema, { ...profile, github: "github.com/example" })).toEqual(["github"]);
  expect(problems(profileSchema, { ...profile, linkedIn: "https://example.com/me" })).toEqual([
    "linkedIn",
  ]);
});

test.each(["", "name", "name@example", "mailto:name@example.com"])(
  "a bad email address is rejected: %j",
  (email) => {
    expect(problems(profileSchema, { ...profile, email })).toEqual(["email"]);
  },
);

test("text that is missing or only spaces is rejected", () => {
  expect(problems(profileSchema, { ...profile, name: "  " })).toEqual(["name"]);
  expect(problems(profileSchema, { ...profile, headline: "" })).toEqual(["headline"]);
  expect(problems(profileSchema, { ...profile, introduction: undefined })).toEqual([
    "introduction",
  ]);
  expect(problems(projectSchema, { ...project, title: "" })).toEqual(["title"]);
  expect(problems(projectSchema, { ...project, summary: undefined })).toEqual(["summary"]);
  expect(problems(projectSchema, { ...project, technologies: [] })).toEqual(["technologies"]);
});

test("two projects cannot share an address", () => {
  const other = { ...project, slug: "other-project" };

  expect(problems(projectsSchema, [project, other])).toEqual([]);
  expect(problems(projectsSchema, [project, other, project])).toEqual(["2.slug"]);
});

test.each(["Sample Project", "sample/project", "-sample", ""])(
  "an address that would not work in a link is rejected: %j",
  (slug) => {
    expect(problems(projectSchema, { ...project, slug })).toContain("slug");
  },
);

test("an image without alt text is rejected", () => {
  const src = "/images/sample.png";

  expect(problems(projectSchema, { ...project, image: { src } })).toEqual(["image.alt"]);
  expect(problems(projectSchema, { ...project, image: { src, alt: "" } })).toEqual(["image.alt"]);
  expect(problems(projectSchema, { ...project, image: { src, alt: "  " } })).toEqual(["image.alt"]);
});

test.each([
  ["no slash at the start", "images/sample.png"],
  ["only a slash", "/"],
  ["another website", "https://example.com/sample.png"],
  ["another website without https:", "//example.com/sample.png"],
])("an image that is not a file on this site is rejected: %s", (_reason, src) => {
  const image = { src, alt: "The start screen" };

  expect(problems(projectSchema, { ...project, image })).toEqual(["image.src"]);
});

test("a misspelled detail is rejected instead of quietly going missing", () => {
  const misspelled = { ...profile, linkedin: "https://www.linkedin.com/in/example/" };

  expect(profileSchema.safeParse(misspelled).success).toBe(false);
  expect(projectSchema.safeParse({ ...project, demoLink: "x" }).success).toBe(false);
});
