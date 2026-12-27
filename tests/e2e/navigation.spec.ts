import { expect, test, type Locator, type Page } from "@playwright/test";

const sections = ["Projects", "Skills", "Experience", "About", "Contact"];

const mainNav = (page: Page): Locator => page.getByRole("navigation", { name: "Main" });
const sectionLink = (page: Page, name: string): Locator =>
  mainNav(page).getByRole("link", { name, exact: true });
const sectionHeading = (page: Page, name: string): Locator =>
  page.getByRole("heading", { level: 2, name, exact: true });

test.describe("on a laptop, 1440 px", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("each header link goes to its section", async ({ page }) => {
    await page.goto("/");
    await expect(mainNav(page).getByRole("button")).toBeHidden();

    for (const name of sections) {
      await sectionLink(page, name).click();

      await expect(page).toHaveURL(`/#${name.toLowerCase()}`);
      await expect(sectionHeading(page, name)).toBeInViewport();
    }
  });

  test("the keyboard continues from the chosen section", async ({ page }) => {
    await page.goto("/");

    // The first two stops are "Skip to content" and the name, then the five links in order.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    for (const name of sections) {
      await page.keyboard.press("Tab");
      await expect(sectionLink(page, name)).toBeFocused();
    }
    await sectionLink(page, "Projects").focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/#projects");

    // The next stop is past the header: the sections have no links yet, so it is the footer.
    await page.keyboard.press("Tab");
    await expect(page.getByRole("contentinfo").getByRole("link").first()).toBeFocused();
  });

  test("Back to top returns to the start of the page", async ({ page }) => {
    await page.goto("/#contact");
    await page.getByRole("link", { name: "Back to top" }).click();

    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });
});

test.describe("on a phone, 390 px", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("Menu opens the list and closes when a link is chosen", async ({ page }) => {
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");
    await expect(menu).toHaveText("Menu");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(sectionLink(page, "Projects")).toBeHidden();

    await menu.click();
    await expect(menu).toHaveText("Close");
    await expect(menu).toHaveAttribute("aria-expanded", "true");

    await sectionLink(page, "Skills").click();
    await expect(page).toHaveURL("/#skills");
    await expect(sectionHeading(page, "Skills")).toBeInViewport();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(sectionLink(page, "Projects")).toBeHidden();
  });

  test("pressing the button again closes the menu", async ({ page }) => {
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");

    await menu.click();
    await expect(sectionLink(page, "Projects")).toBeVisible();
    await menu.click();

    await expect(menu).toHaveText("Menu");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(sectionLink(page, "Projects")).toBeHidden();
  });

  test("choosing the name closes the menu", async ({ page }) => {
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");

    await menu.click();
    await expect(sectionLink(page, "Projects")).toBeVisible();
    await sectionLink(page, "Areesha Asif").click();

    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(sectionLink(page, "Projects")).toBeHidden();
  });

  test("the button tells screen readers which list it opens", async ({ page }) => {
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");
    await menu.click();

    const listId = await menu.getAttribute("aria-controls");
    await expect(page.locator(`[id="${listId}"]`).getByRole("link")).toHaveText(sections);
  });

  test("Escape leaves the keyboard where it is while the menu is closed", async ({ page }) => {
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");
    // Opened and closed first, so a leftover Escape listener would be noticed.
    await menu.click();
    await menu.click();
    const footerLink = page.getByRole("contentinfo").getByRole("link").first();
    await footerLink.focus();

    await page.keyboard.press("Escape");

    await expect(footerLink).toBeFocused();
  });

  test("the menu works with the keyboard alone", async ({ page }) => {
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");

    // Past "Skip to content" and the name.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(menu).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(sectionLink(page, "Projects")).toBeFocused();

    // Escape closes the list and puts the keyboard back on the button.
    await page.keyboard.press("Escape");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(sectionLink(page, "Projects")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/#projects");
    await expect(menu).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("Tab");
    await expect(page.getByRole("contentinfo").getByRole("link").first()).toBeFocused();
  });
});

test("the menu button is used up to 680 px, and the links from 681 px", async ({ page }) => {
  await page.goto("/");

  await page.setViewportSize({ width: 680, height: 900 });
  await expect(mainNav(page).getByRole("button")).toBeVisible();
  await expect(sectionLink(page, "Projects")).toBeHidden();

  await page.setViewportSize({ width: 681, height: 900 });
  await expect(mainNav(page).getByRole("button")).toBeHidden();
  await expect(sectionLink(page, "Projects")).toBeVisible();
});

test("header links also work from another page", async ({ page }) => {
  // The "not found" page is the only other page so far.
  await page.goto("/no-such-page");
  await sectionLink(page, "Skills").click();

  await expect(page).toHaveURL("/#skills");
  await expect(sectionHeading(page, "Skills")).toBeInViewport();
});

// 320 px is the narrowest phone, and 681 px is the narrowest page with all links in one row.
for (const width of [320, 390, 681, 1440]) {
  test(`nothing scrolls sideways at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const menu = mainNav(page).getByRole("button");
    if (await menu.isVisible()) await menu.click();
    await expect(sectionLink(page, "Contact")).toBeVisible();

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(pageWidth).toBeLessThanOrEqual(width);
  });
}

test("the footer links to Areesha's GitHub profile", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("contentinfo").getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Areesha1801",
  );
});
