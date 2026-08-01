const { test, expect } = require('@playwright/test');
const path = require('path');

test('File Upload Validation', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/upload');

  const filePath = path.join(__dirname, 'test-data.txt');

  const uploadInput = page.locator('#file-upload');

  await uploadInput.setInputFiles(filePath);

  // Verify file is selected
  const fileCount = await uploadInput.evaluate(
    el => el.files.length
  );

  expect(fileCount).toBe(1);

  await page.click('#file-submit');

  await expect(page.locator('h3'))
    .toHaveText('File Uploaded!');

  await expect(page.locator('#uploaded-files'))
    .toHaveText('test-data.txt');
});