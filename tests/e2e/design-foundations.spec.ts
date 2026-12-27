import { expect, test, type Page } from "@playwright/test";

// These tests check CSS only. Without scripts, React cannot remove what they add.
test.use({ javaScriptEnabled: false });

// The home page has no links or buttons yet, so each test adds what it needs.
async function addToPage(page: Page, html: string): Promise<void> {
  await page.evaluate((markup) => {
    document.querySelector("main")?.insertAdjacentHTML("beforeend", markup);
  }, html);
}

test("both fonts load from our own site", async ({ page, baseURL }) => {
  const fontRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") fontRequests.push(request.url());
  });

  await page.goto("/");
  await addToPage(page, `<code style="font-family: var(--font-mono)">/Order1</code>`);

  // Asks the browser which loaded fonts it really uses, not only which were named.
  const loadedFonts = () =>
    page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts]
        .filter((font) => font.status === "loaded")
        .map((font) => font.family.replaceAll('"', ""));
    });
  await expect.poll(loadedFonts).toContain("Schibsted Grotesk");
  await expect.poll(loadedFonts).toContain("IBM Plex Mono");

  expect(fontRequests.length).toBeGreaterThan(0);
  for (const url of fontRequests) {
    expect(new URL(url).origin).toBe(baseURL);
  }
});

for (const { width, display, h1, h2 } of [
  { width: 390, display: 54, h1: 44, h2: 38 },
  { width: 1440, display: 168, h1: 100, h2: 60 },
]) {
  test(`heading sizes reach the design's limits at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await addToPage(
      page,
      ["display", "h1", "h2"]
        .map((name) => `<p data-testid="${name}" style="font-size: var(--text-${name})">Text</p>`)
        .join(""),
    );

    await expect(page.getByTestId("display")).toHaveCSS("font-size", `${display}px`);
    await expect(page.getByTestId("h1")).toHaveCSS("font-size", `${h1}px`);
    await expect(page.getByTestId("h2")).toHaveCSS("font-size", `${h2}px`);
  });
}

test("links and buttons show the focus ring when reached by keyboard", async ({ page }) => {
  await page.goto("/");
  await addToPage(page, `<a href="#top">Link</a> <button type="button">Button</button>`);

  for (const control of [page.getByRole("link"), page.getByRole("button")]) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
    // Checked one by one, because browsers list the parts of "outline" in different orders.
    await expect(control).toHaveCSS("outline-width", "3px");
    await expect(control).toHaveCSS("outline-style", "solid");
    await expect(control).toHaveCSS("outline-color", "rgb(29, 63, 216)");
    await expect(control).toHaveCSS("outline-offset", "3px");
  }
});

test("Reduce Motion stops all movement", async ({ page }) => {
  await page.goto("/");
  await addToPage(
    page,
    `<div data-testid="moving" style="animation: var(--animate-order); transition: color 1s">Dot</div>`,
  );
  const moving = page.getByTestId("moving");

  await expect(moving).toHaveCSS("animation-duration", "1.6s");
  await expect(moving).toHaveCSS("transition-duration", "1s");

  await page.emulateMedia({ reducedMotion: "reduce" });

  await expect(moving).toHaveCSS("animation-name", "none");
  await expect(moving).toHaveCSS("transition-property", "none");
});
