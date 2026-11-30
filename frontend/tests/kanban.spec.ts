import { test, expect, type Page } from "@playwright/test";

const col = (page: Page, n: number) => page.getByTestId(`column-col-${n}`);

test.beforeEach(async ({ page }) => page.goto("/"));

test("loads with dummy data", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Product Launch" })).toBeVisible();
  await expect(page.locator("section")).toHaveCount(5);
  await expect(col(page, 3)).toContainText("Build card editor");
});

test("renames a column", async ({ page }) => {
  await col(page, 1).getByTitle("Rename column").click();
  await page.getByLabel("Column title").fill("Ideas");
  await page.keyboard.press("Enter");
  await expect(col(page, 1).getByTitle("Rename column")).toHaveText("Ideas");
});

test("adds and deletes a card", async ({ page }) => {
  await col(page, 2).getByText("+ Add card").click();
  await col(page, 2).getByLabel("Card title").fill("E2E card");
  await col(page, 2).getByLabel("Card details").fill("From Playwright");
  await col(page, 2).getByRole("button", { name: "Add", exact: true }).click();
  await expect(col(page, 2)).toContainText("E2E card");
  await col(page, 2).getByTestId("card-E2E card").hover();
  await page.getByLabel("Delete E2E card").click();
  await expect(page.getByText("E2E card")).toHaveCount(0);
});

async function drag(page: Page, from: string, toTestId: string) {
  const src = (await page.getByTestId(from).boundingBox())!;
  const dst = (await page.getByTestId(toTestId).boundingBox())!;
  await page.mouse.move(src.x + src.width / 2, src.y + src.height / 2);
  await page.mouse.down();
  await page.mouse.move(src.x + src.width / 2 + 10, src.y + src.height / 2, { steps: 5 });
  await page.mouse.move(dst.x + dst.width / 2, dst.y + dst.height / 2, { steps: 20 });
  await page.mouse.up();
}

test("drags a card to another column", async ({ page }) => {
  await drag(page, "card-Kickoff meeting", "column-col-2");
  await expect(col(page, 2).getByTestId("card-Kickoff meeting")).toBeVisible();
  await expect(col(page, 5).getByTestId("card-Kickoff meeting")).toHaveCount(0);
});

test("drags a card into an empty column area", async ({ page }) => {
  await drag(page, "card-Define pricing tiers", "column-col-4");
  await expect(col(page, 4)).toContainText("Define pricing tiers");
  await expect(col(page, 1)).not.toContainText("Define pricing tiers");
});

test("reorders cards within a column", async ({ page }) => {
  await drag(page, "card-Set up analytics", "card-Design empty states");
  await expect(col(page, 2).locator("h3").first()).toHaveText("Set up analytics");
});

test("has no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.reload();
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});
