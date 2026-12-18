import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { formatLineSum } from "../../src/lib/format";
import { buildQuote } from "../../src/lib/quote";

function track(page: Page) {
  const consoleErrors: string[] = [];
  const failed: string[] = [];
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("response", (response) => {
    const status = response.status();
    if (status >= 400) failed.push(`${status} ${response.url()}`);
  });
  return { consoleErrors, failed };
}

async function expectClean(tracker: { consoleErrors: string[]; failed: string[] }) {
  expect(tracker.consoleErrors, tracker.consoleErrors.join("\n")).toEqual([]);
  expect(tracker.failed, tracker.failed.join("\n")).toEqual([]);
}

async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBe(false);
}

async function expectAxe(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
}

function widthOf(testInfo: TestInfo): number {
  const viewport = testInfo.project.use.viewport;
  return viewport?.width ?? 1280;
}

async function openBookings(page: Page, width: number) {
  await expect(page.locator("header")).toHaveAttribute("data-bookings-ready", "true");
  if (width < 1024) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
  }
  await page.getByRole("button", { name: "My demo bookings" }).filter({ visible: true }).click();
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("gloss-row.theme", "light");
  });
});

test("booking studio works at this viewport", async ({ page }, testInfo) => {
  const width = widthOf(testInfo);
  const tracker = track(page);
  const quote = buildQuote({
    packageId: "ceramic",
    vehicleSizeId: "large",
    cadenceId: "weekly",
    addonIds: ["pet-hair"],
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "We come to you." })).toBeVisible();
  const bookHrefs = await page
    .locator('a[href*="/book"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
  expect(bookHrefs.length).toBeGreaterThan(0);
  for (const href of bookHrefs) expect(href).not.toContain("addons");
  await expect(page.locator('[aria-current="page"]')).toHaveCount(1);
  await expect(page.getByTestId("header-home")).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("contentinfo")).toContainText("fictional sample data");
  await expect(page.getByRole("link", { name: "Resume" })).toHaveAttribute(
    "href",
    "https://zighresume.com",
  );
  await expect(page.getByRole("link", { name: "zighsecdev@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:zighsecdev@gmail.com",
  );
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  await expectNoOverflow(page);
  await expectAxe(page);

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

  if (width < 1024) {
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(page.locator('[aria-current="page"]')).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  } else {
    await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
    await page.getByRole("link", { name: "Packages", exact: true }).click();
    await expect(page.locator("#pricing")).toBeInViewport();
  }

  await page.getByRole("button", { name: "Switch color theme" }).filter({ visible: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch color theme" }).filter({ visible: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  const subtotal = page.getByTestId("subtotal");
  await page.getByTestId("cadence-once").click();
  const once = Number(await subtotal.getAttribute("data-cents"));
  await page.getByTestId("cadence-weekly").click();
  const weekly = Number(await subtotal.getAttribute("data-cents"));
  expect(weekly).toBeLessThan(once);

  const beforeSize = Number(await page.getByTestId("price-full").getAttribute("data-cents"));
  await page.getByTestId("vehicle-large").click();
  const afterSize = Number(await page.getByTestId("price-full").getAttribute("data-cents"));
  expect(afterSize).toBeGreaterThan(beforeSize);

  await page.getByRole("button", { name: "Exterior", exact: true }).click();
  await expect(page.getByTestId("package-express")).toBeVisible();
  await expect(page.getByTestId("package-interior")).toHaveCount(0);
  await page.getByRole("button", { name: "All", exact: true }).click();

  const ceramic = page.getByTestId("package-ceramic");
  await ceramic.getByRole("button", { name: "More info" }).click();
  await expect(ceramic.getByText("Ceramic on painted panels")).toBeVisible();
  await ceramic.getByRole("button", { name: "Hide info" }).click();
  await expect(ceramic.getByText("Ceramic on painted panels")).toBeHidden();
  await ceramic.getByText("Signature Ceramic", { exact: true }).click();

  const beforeAddon = Number(await subtotal.getAttribute("data-cents"));
  const beforeMinutes = Number(await page.getByTestId("duration").getAttribute("data-minutes"));
  await page.getByTestId("addon-pet-hair").click();
  const afterAddon = Number(await subtotal.getAttribute("data-cents"));
  const afterMinutes = Number(await page.getByTestId("duration").getAttribute("data-minutes"));
  expect(afterAddon).toBeGreaterThan(beforeAddon);
  expect(afterMinutes).toBeGreaterThan(beforeMinutes);
  expect(afterAddon).toBe(quote.subtotalCents);
  await expect(subtotal).toHaveText(
    formatLineSum([quote.packageCents, ...quote.addonLines.map((line) => line.cents)]),
  );

  await page.locator("#faq summary", { hasText: "Do you bring water and power?" }).click();
  await expect(page.getByText(/fresh water, recovery, and power/)).toBeVisible();
  await page.locator("#faq summary", { hasText: "How do cancellations work?" }).click();
  await expect(page.getByText(/My Demo Bookings/)).toBeVisible();

  await page.getByLabel("Service-area ZIP").fill("90210");
  await expect(page.getByTestId("zip-result")).toContainText("outside");
  await page.getByRole("button", { name: "East Nashville" }).click();
  await expect(page.getByLabel("Service-area ZIP")).toHaveValue("37206");
  await expect(page.getByTestId("zip-result")).toContainText("East Nashville");

  await page.getByTestId("book-this-package").click();
  await expect(page).toHaveURL(/pkg=ceramic/);
  await expect(page).toHaveURL(/vehicle=large/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Book a driveway visit" }),
  ).toBeVisible();
  await expect(page.getByTestId("summary-package")).toHaveText("Signature Ceramic");
  await expect(page.getByTestId("summary-vehicle")).toHaveText("Large SUV / Van");
  await expect(page.getByTestId("summary-cadence")).toHaveText("Weekly");
  await expect(page.getByTestId("summary-addons")).toContainText("Pet hair removal");
  await expect(page.getByTestId("subtotal")).toHaveAttribute(
    "data-cents",
    String(quote.subtotalCents),
  );
  await expect(page.locator('[aria-current="page"]')).toHaveCount(1);
  await expect(page.getByTestId("header-book")).toHaveAttribute("aria-current", "page");
  await expect(page.getByTestId("header-home")).not.toHaveAttribute("aria-current", "page");
  await expectNoOverflow(page);

  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Enter the vehicle make.")).toBeVisible();
  await page.getByLabel("Make").fill("Chevrolet");
  await page.getByLabel("Model").fill("Suburban");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();

  await expect(page.getByTestId("day").first()).toBeVisible();
  const firstDate = await page.getByTestId("day").nth(0).getAttribute("data-date");
  await page.getByTestId("day").nth(3).click();
  await expect(page.getByTestId("day").nth(3)).toHaveAttribute("aria-pressed", "true");
  const laterDate = await page.getByTestId("day").nth(3).getAttribute("data-date");
  expect(laterDate).not.toBe(firstDate);

  await page.getByLabel("Service-area ZIP").fill("30301");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "outside" })).toBeVisible();
  await page.getByRole("button", { name: "Green Hills" }).click();

  let picked = false;
  const dayCount = await page.getByTestId("day").count();
  for (let index = 1; index < dayCount; index += 1) {
    await page.getByTestId("day").nth(index).click();
    const open = page.locator('[data-testid="slot"][data-status="open"]');
    if ((await open.count()) > 0) {
      await open.first().click();
      picked = true;
      break;
    }
  }
  expect(picked).toBe(true);
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByRole("button", { name: "Confirm demo booking" }).click();
  await expect(page.getByText("Enter the name we should put on the booking.")).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Confirm you understand this is a portfolio demo.")).toBeVisible();
  await page.locator("#guest-name").fill("Ada Lovelace");
  await page.locator("#guest-email").fill("ada@example.com");
  await page.getByRole("checkbox", { name: /portfolio demo/ }).check();
  await page.getByRole("button", { name: "Confirm demo booking" }).click();

  const confirm = page.getByRole("dialog", { name: "Demo booking saved" });
  await expect(confirm).toBeVisible();
  await expect(confirm).toContainText("fictional sample data");
  const reference = confirm.getByTestId("booking-reference");
  await expect(reference).toHaveText(/^GR-[A-Z2-9]{6}$/);
  const bookingId = ((await reference.textContent()) ?? "").trim();
  await expectAxe(page);
  await page.keyboard.press("Escape");
  await expect(confirm).toBeHidden();

  await openBookings(page, width);
  const drawer = page.getByRole("dialog", { name: "My demo bookings" });
  await expect(drawer.getByText(bookingId)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();

  await page.reload();
  await openBookings(page, width);
  await expect(drawer.getByText(bookingId)).toBeVisible();
  await drawer.getByRole("button", { name: `Reschedule booking ${bookingId}` }).click();
  await expect(page).toHaveURL(new RegExp(`rs=${bookingId}`));
  await expect(
    page.getByRole("heading", { level: 1, name: `Reschedule demo booking ${bookingId}` }),
  ).toBeVisible();
  await expect(page.locator("#zip")).toHaveValue("37215");
  await expect(page.getByText("Chevrolet Suburban")).toBeVisible();
  await expect(page.locator('[data-testid="day"][aria-pressed="true"]')).toHaveCount(1);
  await expect(page.locator('[data-testid="slot"][aria-pressed="true"]')).toHaveCount(1);

  const selectedDate = await page
    .locator('[data-testid="day"][aria-pressed="true"]')
    .getAttribute("data-date");
  const dayButtons = page.getByTestId("day");
  const rescheduleDayCount = await dayButtons.count();
  let nextLabel = "";
  for (let index = 0; index < rescheduleDayCount; index += 1) {
    const date = await dayButtons.nth(index).getAttribute("data-date");
    if (date === selectedDate) continue;
    await dayButtons.nth(index).click();
    const open = page.locator('[data-testid="slot"][data-status="open"]');
    if ((await open.count()) === 0) continue;
    nextLabel = ((await open.first().locator("span").first().textContent()) ?? "").trim();
    await open.first().click();
    break;
  }
  expect(nextLabel).not.toBe("");

  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator("#guest-name")).toHaveValue("Ada Lovelace");
  await expect(page.locator("#guest-email")).toHaveValue("ada@example.com");
  await page.getByRole("button", { name: "Save new time" }).click();
  const updated = page.getByRole("dialog", { name: "Demo booking rescheduled" });
  await expect(updated.getByTestId("booking-reference")).toHaveText(bookingId);
  await expect(updated).toContainText(nextLabel);
  await expect(updated).toContainText("fictional sample data");
  await page.keyboard.press("Escape");
  await expect(updated).toBeHidden();

  await page.reload();
  await openBookings(page, width);
  await expect(drawer.getByTestId("saved-booking")).toHaveCount(1);
  await expect(drawer.getByText(bookingId)).toBeVisible();
  await expect(drawer.getByText(nextLabel)).toBeVisible();

  const storedCount = await page.evaluate((id) => {
    const raw = localStorage.getItem("gloss-row.demo-bookings.v1");
    const rows = JSON.parse(raw ?? "[]") as { id: string }[];
    return rows.filter((row) => row.id === id).length;
  }, bookingId);
  expect(storedCount).toBe(1);

  await page.goto("/book?rs=GR-ZZZZZZ");
  await expect(page.getByTestId("missing-booking")).toHaveText(
    "That demo booking wasn't found in this browser.",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: "Book a driveway visit" }),
  ).toBeVisible();

  await openBookings(page, width);
  await drawer.getByRole("button", { name: `Cancel booking ${bookingId}` }).click();
  await drawer.getByRole("button", { name: `Yes, cancel booking ${bookingId}` }).click();
  await expect(drawer.getByText("No demo bookings yet")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();

  const stored = await page.evaluate(() => localStorage.getItem("gloss-row.demo-bookings.v1"));
  expect(stored).toBe("[]");
  await expectNoOverflow(page);
  await expectClean(tracker);
});
