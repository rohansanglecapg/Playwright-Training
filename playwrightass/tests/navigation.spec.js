import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { DashboardPage } from "../pages/DashboardPage.js";

test("Verify Navigation Between Modules", async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.navigate(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );

  await loginPage.login(
    "Admin",
    "admin123"
  );

  await dashboardPage.navigateToAdmin();
  await expect(page).toHaveURL(/admin/);

  await dashboardPage.navigateToPIM();
  await expect(page).toHaveURL(/pim/);

  await dashboardPage.navigateToMyInfo();
  await expect(page).toHaveURL(/viewPersonalDetails/);

});