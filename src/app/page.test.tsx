import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import HomePage from "./page";

test("the home page has Areesha's name as its main heading", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toContain("<h1>Areesha Asif</h1>");
});
