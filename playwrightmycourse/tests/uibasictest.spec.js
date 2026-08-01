import {expect, test} from '@playwright/test';

test('First test', async ({browser})=> {

    //chrome - cookies/plugins
    //this executes if you want a dedicated cookie or plugin to run when website/broser is opened
    const context = await browser.newContext();
    const page = await context.newPage();

    //this executes when 'page' fixture is passed in function - does not require above 2 line code - it takes in by default
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("[type='password']").fill("Learning@830$3mK2");
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='display']").textContent());
    await expect(page.locator("[style*='display']")).toContainText('Incorrect')
    
    console.log(await page.locator(".card-body a").nth(0).textContent());
});