import { test, expect } from "@playwright/test";

test("landing page renders brand title and navigates to dashboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Dương Đây Rồi")).toBeVisible();
  await page.getByRole("link", { name: "Mở không gian học ngay" }).click();
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByText("Hoạt động học tập thực tế")).toBeVisible();
});

test("dictation page grades input accurately", async ({ page }) => {
  await page.goto("/dictation");
  await page.getByPlaceholder(/Gõ câu tiếng Anh/).fill("good morning");
  await page.getByRole("button", { name: /Chấm bài thông minh/ }).click();
  await expect(page.getByText("Độ chính xác: 100%")).toBeVisible();
});

test("vocabulary and study space load cleanly", async ({ page }) => {
  await page.goto("/vocabulary");
  await expect(page.getByText("accommodate")).toBeVisible();
  await page.goto("/study-space");
  await expect(page.getByText("Ambient Sound Mixer")).toBeVisible();
});
