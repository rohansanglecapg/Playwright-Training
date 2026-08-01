import {test} from '@playwright/test';


test("second test", async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("rohan.sangle02@gmail.com")
    await page.locator("#userPassword").fill("Rohantest2$")
    await page.locator("#login").click();

    await page.waitForLoadState("networkidle");

    console.log(await page.locator(".card-body b").allTextContents());
    

});