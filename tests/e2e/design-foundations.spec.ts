import { expect, test, type Page } from "@playwright/test";

// These tests check CSS only. Without scripts, React cannot remove what they add.
test.use({ javaScriptEnabled: false });

// Adds an example of a token that the home page does not use yet.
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
  { width: 1440, display: 135, h1: 100, h2: 60 },
]) {
  test(`heading sizes reach their limits at ${width} px`, async ({ page }) => {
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

// Browser zoom makes the page behave like a narrower window, drawn larger.
// WCAG 2.2 (1.4.4) needs text to reach twice its size. 5 is the 500% limit in Chrome, Edge and Firefox.
const maxZoom = 5;

for (const width of [1280, 1440, 1920]) {
  test(`headings can be zoomed to twice their size at ${width} px`, async ({ page }) => {
    await page.goto("/");

    for (const name of ["display", "h1", "h2"]) {
      await addToPage(page, `<p data-testid="${name}" style="font-size: var(--text-${name})">Text</p>`);
      const fontSizeAt = async (windowWidth: number): Promise<number> => {
        await page.setViewportSize({ width: windowWidth, height: 900 });
        return page
          .getByTestId(name)
          .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
      };

      const normalSize = await fontSizeAt(width);
      const zoomedSize = (await fontSizeAt(width / maxZoom)) * maxZoom;
      expect(zoomedSize / normalSize, `growth of ${name}`).toBeGreaterThanOrEqual(2);
    }
  });
}

// Copied from the Foundations board, so a value changed by mistake in globals.css fails here.
const designColours = {
  bg: "#fbfbfc",
  surface: "#e9ecf1",
  line: "#dadde3",
  "line-strong": "#b9bfca",
  text: "#12151c",
  "text-soft": "#3b414d",
  "text-muted": "#565d6b",
  accent: "#1d3fd8",
  "accent-hover": "#142da3",
  "dark-line": "#4a5160",
  "dark-muted": "#c3c8d2",
  "dark-accent": "#afc0ff",
};

const designSpacing = {
  "space-1": "4px",
  "space-2": "8px",
  "space-3": "12px",
  "space-4": "16px",
  "space-5": "24px",
  "space-6": "32px",
  "space-7": "48px",
  "space-8": "72px",
  "space-9": "96px",
  "space-10": "136px",
};

// Reads the tokens from the built CSS. A missing token fails the test too.
async function readTokens(page: Page, prefix: string): Promise<Record<string, string>> {
  return page.evaluate((start) => {
    const styles = getComputedStyle(document.documentElement);
    return Object.fromEntries(
      [...styles]
        .filter((name) => name.startsWith(start))
        .map((name) => [name.slice(start.length), styles.getPropertyValue(name).trim()]),
    );
  }, prefix);
}

test("colours match the design", async ({ page }) => {
  await page.goto("/");

  expect(await readTokens(page, "--color-")).toMatchObject(designColours);
});

test("spacing matches the design", async ({ page }) => {
  await page.goto("/");

  expect(await readTokens(page, "--spacing-")).toEqual(designSpacing);
});

test("links and buttons show the focus ring when reached by keyboard", async ({ page }) => {
  // At phone width the page starts with "Skip to content", the name and the Menu button.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const header = page.getByRole("banner");
  const footer = page.getByRole("contentinfo");

  const blue = "rgb(29, 63, 216)";
  const white = "rgb(255, 255, 255)";
  for (const { control, colour } of [
    { control: page.getByRole("link", { name: "Skip to content" }), colour: blue },
    { control: header.getByRole("link"), colour: blue },
    { control: header.getByRole("button"), colour: blue },
    { control: page.getByRole("link", { name: "View projects" }), colour: blue },
    { control: page.getByRole("link", { name: "Produce ordering system" }), colour: blue },
    // The footer is dark, so its ring is white.
    { control: footer.getByRole("link").first(), colour: white },
  ]) {
    await page.keyboard.press("Tab");
    await expect(control).toBeFocused();
    // Checked one by one, because browsers list the parts of "outline" in different orders.
    await expect(control).toHaveCSS("outline-width", "3px");
    await expect(control).toHaveCSS("outline-style", "solid");
    await expect(control).toHaveCSS("outline-color", colour);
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
