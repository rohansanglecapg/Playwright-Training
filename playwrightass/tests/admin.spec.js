import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { DashboardPage } from "../pages/DashboardPage.js";
import { AdminPage } from "../pages/AdminPage.js";

test("Search User in Admin Module", async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const adminPage = new AdminPage(page);

  await loginPage.navigate(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );

  await loginPage.login(
    "Admin",
    "admin123"
  );

  await dashboardPage.navigateToAdmin();

  await adminPage.searchUser("Admin");

  const records =
    await adminPage.getNumberOfRecords();

  expect(records).toContain("Record");
});