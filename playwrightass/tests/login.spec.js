import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { DashboardPage } from "../pages/DashboardPage.js";

test("Verify Successful Login", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.navigate(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await loginPage.login("Admin", "admin123");

  await expect(page.locator("h6")).toHaveText("Dashboard");

  expect(await dashboardPage.getDashboardTitle()).toContain("Dashboard");
});

test("Verify Invalid Login", async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await loginPage.login("abc", "def");

  expect(await loginPage.getErrorMessage()).toContain("Invalid");

  console.log(loginPage.getErrorMessage());
});
