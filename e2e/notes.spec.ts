import { test, expect } from "@playwright/test";

test.describe("Notes feature", () => {
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test to ensure isolation
    await page.goto("/notes");
    await page.evaluate(() => localStorage.clear());
  });

  test("shows empty state when there are no notes", async ({ page }) => {
    await page.goto("/notes");
    await expect(page.getByText("No notes yet. Add one above.")).toBeVisible();
  });

  test("can add a note and see it in the list", async ({ page }) => {
    await page.goto("/notes");
    const textarea = page.getByPlaceholder("Write a short note…");
    await textarea.fill("Hello, world!");
    await page.getByRole("button", { name: "Add Note" }).click();

    // The note should appear
    await expect(page.getByText("Hello, world!")).toBeVisible();
    // The textarea should be cleared
    await expect(textarea).toHaveValue("");
  });

  test("orders notes newest-first", async ({ page }) => {
    await page.goto("/notes");
    const textarea = page.getByPlaceholder("Write a short note…");

    await textarea.fill("First note");
    await page.getByRole("button", { name: "Add Note" }).click();

    await textarea.fill("Second note");
    await page.getByRole("button", { name: "Add Note" }).click();

    // Get all note paragraphs in order
    const notes = page.locator("main p:not(:has(button))");
    await expect(notes).toHaveCount(2);
    await expect(notes.nth(0)).toHaveText("Second note");
    await expect(notes.nth(1)).toHaveText("First note");
  });

  test("can delete a note", async ({ page }) => {
    await page.goto("/notes");
    const textarea = page.getByPlaceholder("Write a short note…");

    await textarea.fill("Note to delete");
    await page.getByRole("button", { name: "Add Note" }).click();

    await expect(page.getByText("Note to delete")).toBeVisible();

    await page.getByRole("button", { name: "Delete note" }).click();

    await expect(page.getByText("Note to delete")).not.toBeVisible();
    await expect(page.getByText("No notes yet. Add one above.")).toBeVisible();
  });

  test("persists notes across page reloads", async ({ page }) => {
    await page.goto("/notes");
    const textarea = page.getByPlaceholder("Write a short note…");

    await textarea.fill("Persistent note");
    await page.getByRole("button", { name: "Add Note" }).click();

    // Reload the page
    await page.reload();

    await expect(page.getByText("Persistent note")).toBeVisible();
  });

  test("disables add button for empty or whitespace-only input", async ({ page }) => {
    await page.goto("/notes");

    const textarea = page.getByPlaceholder("Write a short note…");
    const addButton = page.getByRole("button", { name: "Add Note" });

    // Button should start disabled
    await expect(addButton).toBeDisabled();

    // Whitespace-only input should keep button disabled
    await textarea.fill("   ");
    await expect(addButton).toBeDisabled();

    // Should still show empty state
    await expect(page.getByText("No notes yet. Add one above.")).toBeVisible();
  });
});