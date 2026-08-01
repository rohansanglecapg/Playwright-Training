import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { DashboardPage } from "../pages/DashboardPage.js";
import { PIMPage } from "../pages/PIMPage.js";

test("Add Employee and Search Employee", async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const pimPage = new PIMPage(page);

  const firstName = "John";
  const lastName = "Tester";

  await loginPage.navigate(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );

  await loginPage.login(
    "Admin",
    "admin123"
  );

  await dashboardPage.navigateToPIM();

  await pimPage.clickAddEmployee();

  await pimPage.addEmployee(
    firstName,
    lastName
  );

  await dashboardPage.navigateToPIM();

  await pimPage.searchEmployee(
    `${firstName} ${lastName}`
  );

  await expect(
    pimPage.employeeRecord
  ).toBeVisible();
});