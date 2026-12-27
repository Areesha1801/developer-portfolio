import { z } from "zod";

// The design marks a missing fact as "[YOUR EMAIL]". Square brackets never reach the site.
const noPlaceholder = /^[^[\]]*$/;
const placeholderMessage = "Replace the [placeholder] with the real text, or leave the detail out";

const text = z.string().trim().min(1, "Write some text").regex(noPlaceholder, placeholderMessage);

// "hostname" is the pattern the link's website must match, and "website" names it in the message.
function link(hostname: RegExp, website: string) {
  const error = `Use a full https:// link to ${website}`;

  // z.url alone accepts "https:github.com/me", which browsers open as a page on our own site.
  return text.regex(/^https:\/\//, error).pipe(z.url({ hostname, error }));
}

// One slash, then a name: "//example.com/a.png" would load from another website.
const publicFile = text.regex(/^\/[^/\\]/, "Use the path of a file in public/, such as /images/app.png");

const githubLink = link(/^github\.com$/, "github.com");

// strictObject also rejects names it does not know, which catches spelling mistakes.
export const profileSchema = z.strictObject({
  name: text,
  // The short line under the name, and the paragraph that follows it.
  headline: text,
  introduction: text,
  github: githubLink,
  // Optional: the footer leaves a row out until its value is filled in.
  email: z.email().optional(),
  linkedIn: link(/^(www\.)?linkedin\.com$/, "linkedin.com").optional(),
});

export const projectSchema = z.strictObject({
  // The last part of the project's address: /projects/<slug>
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and single hyphens"),
  title: text,
  // The short version for the project list, such as "Flutter, Firebase".
  stack: text,
  summary: text,
  technologies: z.array(text).min(1),
  repositories: z.array(z.strictObject({ label: text, url: githubLink })),
  demo: link(z.regexes.domain, "a website").optional(),
  // "src" is a file in public/, and "alt" describes it for people who cannot see it.
  image: z.strictObject({ src: publicFile, alt: text }).optional(),
});

export const projectsSchema = z.array(projectSchema).superRefine((projects, context) => {
  const seen = new Set<string>();

  projects.forEach(({ slug }, index) => {
    if (seen.has(slug)) {
      context.addIssue({
        code: "custom",
        path: [index, "slug"],
        message: `Two projects use the address "${slug}"`,
      });
    }
    seen.add(slug);
  });
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
