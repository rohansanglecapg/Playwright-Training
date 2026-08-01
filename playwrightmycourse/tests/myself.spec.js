import {test} from '@playwright/test';

test("trial", async ({page})=>{
    await page.goto("");
    page.locator("");
})