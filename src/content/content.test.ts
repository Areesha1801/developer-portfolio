import { afterEach, expect, test, vi } from "vitest";
import { profile } from "./profile";
import { projects } from "./projects";
import { produceOrderingSystem } from "./projects/produce-ordering-system";

afterEach(() => {
  vi.doUnmock("./projects/produce-ordering-system");
  vi.resetModules();
});

// Importing the real content checks it: a broken rule stops this file, and the build, with an error.
test("the profile and every project follow the content rules", () => {
  expect(profile.name).toBe("Areesha Asif");
  expect(projects.length).toBeGreaterThan(0);
});

test("the ordering system is the first project", () => {
  expect(projects[0]?.slug).toBe("produce-ordering-system");
});

test("a placeholder left in a project file stops the content from loading", async () => {
  vi.resetModules();
  vi.doMock("./projects/produce-ordering-system", () => ({
    produceOrderingSystem: { ...produceOrderingSystem, title: "[YOUR WEB APP]" },
  }));

  await expect(import("./projects")).rejects.toThrow("Replace the [placeholder]");
});
