const { test, expect } = require("@playwright/test");

test("Launch OrangeHRM and validate URL and title", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await expect(page).toHaveURL(/orangehrmlive/);

  const title = await page.title();
  console.log("Page Title:", title);

  await expect(title).not.toBe("");
});

const { test, expect } = require("@playwright/test");

test("Locators using id, name and placeholder", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  const username = page.locator('input[name="username"]');
  const password = page.locator('input[name="password"]');

  await username.fill("Admin");
  await password.fill("admin123");

  const loginBtn = page.locator('button[type="submit"]');
  await loginBtn.click();

  await expect(page).toHaveURL(/dashboard/);
});

const { test, expect } = require("@playwright/test");

test("Locators using text, partial text and role", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");

  await page.getByRole("button", { name: "Login" }).click();

  const dashboardText = page.getByText("Dashboard");
  await expect(dashboardText).toBeVisible();

  const welcome = page.getByText("Welcome", { exact: false });
  await expect(welcome).toBeVisible();
});

const { test, expect } = require("@playwright/test");

test("Locators using css, xpath, nth and chaining", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await page.locator('css=input[name="username"]').fill("Admin");
  await page.locator('xpath=//input[@name="password"]').fill("admin123");

  await page.locator('button[type="submit"]').click();

  const menuItems = page.locator(".oxd-main-menu-item");
  await expect(menuItems.nth(0)).toBeVisible();

  const adminMenu = page
    .locator(".oxd-main-menu-item")
    .filter({ hasText: "Admin" });
  await adminMenu.click();

  const header = page.locator("header").locator("h6");
  await expect(header).toContainText("Admin");
});
