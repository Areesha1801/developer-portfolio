import { expect, test } from "vitest";
import { profile } from "./profile";
import { projects } from "./projects";

// Importing the real content checks it: a broken rule stops this file, and the build, with an error.
test("the profile and every project follow the content rules", () => {
  expect(profile.name).toBe("Areesha Asif");
  expect(projects.length).toBeGreaterThan(0);
});

test("the ordering system is the first project", () => {
  expect(projects[0]?.slug).toBe("produce-ordering-system");
});
