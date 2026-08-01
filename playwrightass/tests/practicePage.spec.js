const { test, expect } = require('@playwright/test');

test.describe('Rahul Shetty Practice Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  });

  test('Radio Button', async ({ page }) => {
    const radio = page.locator('input[value="radio2"]');

    await radio.check();

    await expect(radio).toBeChecked();
  });

  test('Checkbox', async ({ page }) => {
    const checkbox = page.locator('#checkBoxOption2');

    await checkbox.check();
    await expect(checkbox).toBeChecked();

    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  });

  test('Static Dropdown', async ({ page }) => {
    const dropdown = page.locator('#dropdown-class-example');

    await dropdown.selectOption('option2');

    await expect(dropdown).toHaveValue('option2');
  });

  test('Dynamic Dropdown', async ({ page }) => {
    await page.locator('#autocomplete').fill('Ind');

    await page.locator('.ui-menu-item div').filter({
      hasText: 'India'
    }).click();

    await expect(page.locator('#autocomplete')).toHaveValue('India');
  });

  test('Alert', async ({ page }) => {
    await page.fill('#name', 'Amol');

    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Amol');
      await dialog.accept();
    });

    await page.click('#alertbtn');
  });

  test('Confirm Alert', async ({ page }) => {
    await page.fill('#name', 'Amol');

    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Amol');
      await dialog.dismiss();
    });

    await page.click('#confirmbtn');
  });

  test('Show Hide Textbox', async ({ page }) => {
    const textbox = page.locator('#displayed-text');

    await page.click('#hide-textbox');
    await expect(textbox).toBeHidden();

    await page.click('#show-textbox');
    await expect(textbox).toBeVisible();
  });

  test('Switch Window', async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.click('#openwindow')
    ]);

    await newPage.waitForLoadState();

    await expect(newPage).toHaveURL(/rahulshettyacademy/);

    await newPage.close();
  });

  test('Open Tab', async ({ page, context }) => {
    const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      page.click('#opentab')
    ]);

    await newTab.waitForLoadState();

    await expect(newTab).toHaveURL(/rahulshettyacademy/);

    await newTab.close();
  });

  test('Web Table Validation', async ({ page }) => {
    const rows = page.locator('table[name="courses"] tr');

    const count = await rows.count();
    let found = false;

    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).textContent();

      if (text.includes('Python')) {
        expect(text).toContain('Python');
        found = true;
        break;
      }
    }

    expect(found).toBeTruthy();
  });

  test('Mouse Hover', async ({ page }) => {
    await page.hover('#mousehover');

    const topLink = page.locator('a[href="#top"]');

    await expect(topLink).toBeVisible();

    await topLink.click();
  });

  test('Iframe Validation', async ({ page }) => {
    const frame = page.frameLocator('#courses-iframe');

    await expect(
      frame.locator('a[href*="lifetime-access"]')
    ).toBeVisible();
  });

});
