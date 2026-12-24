import { expect, test } from "@playwright/test";

test.describe("workspace overview", () => {
  test("renders the workspace and clearly marks sample data", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Good morning, educator." })).toBeVisible();
    await expect(page.getByText("Prototype · sample data")).toBeVisible();
    await expect(page.getByText("not connected to a database")).toBeVisible();
  });

  test("filters and searches the illustrative assessment list", async ({ page }) => {
    await page.goto("/");
    const rows = page.locator(".assessment-row");
    await expect(rows).toHaveCount(4);

    await page.getByRole("button", { name: "In progress" }).click();
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("Foundations of mechanics");

    await page.getByRole("button", { name: "All", exact: true }).click();
    await page.getByRole("textbox", { name: "Search assessments" }).fill("Algebra");
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText("Algebra & functions");

    await page.getByRole("textbox", { name: "Search assessments" }).fill("no matching item");
    await expect(page.getByText("No matching assessments")).toBeVisible();
  });
});

test.describe("assessment details form", () => {
  test("validates required fields without pretending to save", async ({ page }) => {
    await page.goto("/assessments/new");
    await expect(page.getByRole("heading", { name: "Create an assessment" })).toBeVisible();

    await page.getByRole("button", { name: "Validate details" }).click();
    await expect(page.getByRole("status")).toContainText("Add a title, subject and learner group");

    await page.getByLabel("Assessment title").fill("Forces and motion — unit check");
    await page.getByLabel("Subject").selectOption("Physics");
    await page.getByLabel("Learner group").selectOption("Grade 11");
    await page.getByLabel("Learning context").fill("Check conceptual understanding of Newton's laws.");
    await page.getByRole("button", { name: "Validate details" }).click();

    await expect(page.getByRole("status")).toContainText("Your details are valid.");
    await expect(page.getByRole("status")).toContainText("Saving is not available");
  });
});
