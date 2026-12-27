import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { profile } from "@/content/profile";
import HomePage from "./page";

test("the home page has Areesha's name as its main heading", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toMatch(/<h1[^>]*>Areesha Asif<\/h1>/);
});

test("the introduction comes from the profile", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toContain(profile.headline);
  expect(html).toContain(profile.introduction);
});

// Task 8 adds the button together with the PDF, and replaces this test.
test("Download CV stays out until the PDF exists", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).not.toContain("Download CV");
});
