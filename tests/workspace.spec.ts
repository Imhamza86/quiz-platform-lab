import { expect, test } from "@playwright/test";

test.describe("workspace overview", () => {
  test("renders the workspace and clearly marks sample data", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Good morning, educator." })).toBeVisible();
    await expect(page.getByText("Prototype · sample data")).toBeVisible();
    await expect(page.getByText("Illustrative", { exact: true }).first()).toBeVisible();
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

test.describe("assessment authoring", () => {
  test("validates details, builds questions and saves a tab-local draft", async ({ page }) => {
    await page.goto("/assessments/new");
    await expect(page.getByRole("heading", { name: "Create an assessment" })).toBeVisible();

    await page.getByRole("button", { name: "Continue to questions" }).click();
    await expect(page.getByRole("status")).toContainText("Add a title, subject and learner group");

    await page.getByLabel("Assessment title").fill("Forces and motion — unit check");
    await page.getByLabel("Subject").selectOption("Physics");
    await page.getByLabel("Learner group").selectOption("Grade 11");
    await page.getByLabel("Learning context").fill("Check conceptual understanding of Newton's laws.");
    await page.getByRole("button", { name: "Continue to questions" }).click();

    await expect(page).toHaveURL(/\/assessments\/new\/questions$/);
    await expect(page.getByRole("heading", { name: "Build your questions" })).toBeVisible();
    await expect(page.getByText("Forces and motion — unit check")).toBeVisible();

    await page.getByLabel("Question prompt").fill("Which force causes an object to accelerate toward Earth?");
    await page.getByLabel("Option 1 for question 1").fill("Gravity");
    await page.getByLabel("Option 2 for question 1").fill("Friction");
    await page.getByLabel("Option 3 for question 1").fill("Magnetism");
    await page.getByLabel("Option 4 for question 1").fill("Air resistance");
    await page.getByRole("button", { name: "+ Add question" }).click();
    await expect(page.locator(".question-card")).toHaveCount(2);
    await page.getByLabel("Question type for question 2").selectOption("short_answer");
    await page.getByLabel("Question prompt").nth(1).fill("Explain why objects fall toward Earth.");
    await page.getByLabel("Expected answer / marking guidance").fill("The answer should explain gravitational attraction between masses.");
    await page.getByRole("button", { name: "Validate question set" }).click();
    await expect(page.getByRole("status")).toContainText("Question set validated locally");
    await expect(page.getByRole("status")).toContainText("not connected yet");

    await page.getByRole("button", { name: "Remove question 2" }).click();
    await expect(page.locator(".question-card")).toHaveCount(1);

    await page.getByRole("button", { name: "Save local draft" }).click();
    await expect(page.getByRole("status")).toContainText("Draft saved in this browser tab");
  });


  test("saves a validated assessment to the local library and opens its private preview", async ({ page }) => {
    await page.goto("/assessments/new");
    await page.getByLabel("Assessment title").fill("Energy transfer checkpoint");
    await page.getByLabel("Subject").selectOption("Science");
    await page.getByLabel("Learner group").selectOption("Grade 9");
    await page.getByRole("button", { name: "Continue to questions" }).click();
    await page.getByLabel("Question prompt").fill("Which process transfers heat through a vacuum?");
    await page.getByLabel("Option 1 for question 1").fill("Radiation");
    await page.getByLabel("Option 2 for question 1").fill("Conduction");
    await page.getByLabel("Option 3 for question 1").fill("Convection");
    await page.getByRole("button", { name: "Save assessment" }).click();

    await expect(page).toHaveURL(/\/?created=/);
    await expect(page.locator(".assessment-row").filter({ hasText: "Energy transfer checkpoint" })).toBeVisible();
    await page.getByRole("link", { name: "Assessments" }).click();
    await expect(page.getByRole("heading", { name: "Assessments", exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Open assessment" }).click();
    await expect(page.getByRole("heading", { name: "Energy transfer checkpoint" })).toBeVisible();
    await expect(page.getByText("Which process transfers heat through a vacuum?")).toBeVisible();
    await expect(page.getByText("Radiation")).toBeVisible();
    await page.goto("/question-bank");
    await expect(page.getByRole("heading", { name: "Question bank", exact: true })).toBeVisible();
    await expect(page.getByText("Which process transfers heat through a vacuum?")).toBeVisible();
  });

  test("explains when the question builder has no tab-local draft", async ({ page }) => {
    await page.goto("/assessments/new/questions");
    await expect(page.getByText("Draft not found")).toBeVisible();
    await expect(page.getByRole("link", { name: "Return to assessment details" })).toBeVisible();
  });
});

test.describe("dashboard customization and motion", () => {
  test("shows contextual panels and supports saving a custom widget layout", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Class score distribution" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Learner highlights" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Suggested next steps" })).toBeVisible();

    await page.getByRole("button", { name: "Customize layout" }).click();
    await expect(page.getByRole("region", { name: "Customizable dashboard panels" })).toBeVisible();
    await page.locator(".widget-toggle").filter({ hasText: "Learner highlights" }).click();
    await expect(page.getByRole("heading", { name: "Learner highlights" })).toHaveCount(0);
    await page.getByRole("button", { name: "Save layout" }).click();
    await expect(page.getByRole("button", { name: "Saved" })).toBeVisible();

    await page.reload();
    await expect(page.getByRole("heading", { name: "Learner highlights" })).toHaveCount(0);
    await page.getByRole("button", { name: "Customize layout" }).click();
    await page.getByRole("button", { name: "Reset" }).click();
    await expect(page.getByRole("heading", { name: "Learner highlights" })).toBeVisible();
  });

  test("keeps dashboard panels readable at a mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Good morning, educator." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Assessment activity" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Class score distribution" })).toBeVisible();
  });
});

test.describe("session planning and honest empty states", () => {
  test("plans a local session from a saved assessment", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("assessment-workspace:assessments:v1", JSON.stringify([
        { id: "AS-LOCAL-1", title: "Energy transfer checkpoint", subject: "Science", group: "Grade 9", questions: [] }
      ]));
    });
    await page.goto("/sessions");
    await expect(page.getByRole("heading", { name: "Session planning" })).toBeVisible();
    await expect(page.getByText("not a live broadcast")).toBeVisible();
    await expect(page.getByLabel("Assessment")).toHaveValue("AS-LOCAL-1");
    await page.getByLabel("Planned start").fill("2027-01-15T09:30");
    await page.getByLabel("Duration").selectOption("60");
    await page.getByLabel("Learner instructions").fill("Bring your notes and read each prompt carefully.");
    await page.getByRole("button", { name: "Save session plan" }).click();
    await expect(page.getByRole("status")).toContainText("not been sent to learners");
    await expect(page.getByRole("heading", { name: "Energy transfer checkpoint" })).toBeVisible();
    await expect(page.locator(".library-card").filter({ hasText: "60 MINUTES" })).toBeVisible();
  });

  test("does not invent submissions or analytics before learner results exist", async ({ page }) => {
    await page.goto("/review");
    await expect(page.getByRole("heading", { name: "No submissions to review" })).toBeVisible();
    await expect(page.getByText("No example learner records are being presented as real submissions.")).toBeVisible();
    await page.goto("/insights");
    await expect(page.getByRole("heading", { name: "Insights will appear when results exist" })).toBeVisible();
    await expect(page.getByText("No learner attempts or verified results have been recorded in this workspace.")).toBeVisible();
  });
});


test.describe("account entry and backend boundary", () => {
  test("shows sign-in and registration without pretending an unconfigured backend is live", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("heading", { name: "Sign in to continue" })).toBeVisible();
    await expect(page.getByLabel("Email address").first()).toBeVisible();
    await expect(page.getByLabel("Password", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Sign in" })).toBeDisabled();
    await expect(page.getByRole("button", { name: "Create account" })).toBeDisabled();
    await expect(page.getByText(/not connected to the dedicated Supabase project yet/i)).toBeVisible();
  });

  test("explains that workspace access needs the dedicated backend configuration", async ({ page }) => {
    await page.goto("/workspaces");
    await expect(page.getByRole("heading", { name: "Connect the dedicated workspace" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Return to sign in" })).toHaveAttribute("href", "/login");
  });
});
