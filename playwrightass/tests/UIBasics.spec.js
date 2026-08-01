// const { test } = require("@playwright/test");
import { test, expect } from "@playwright/test";

// test("First Automation Test", async ({ browser, page }) => {
//   // const context = await browser.newContext();
//   // const page = await context.newPage();
//   await page.goto("https://www.google.com");
//   const title = await page.title();
//   console.log(await page.title());
//   await expect(page).toHaveTitle("Google");
// });
/*
test("RahulShetty site testing", async ({ browser, page }) => {
  // const context = await browser.newContext();
  // const page = await context.newPage();
  const userName = page.locator("#username");
  const password = page.locator('[name="password"]');
  const signInbtn = page.locator("#signInBtn");

  const successSignIn = page.locator("[class='my-4']");
  await page.goto("https://rahulshettyacademy.com/loginpagepractise/");
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
  await userName.fill("amol-bankar");
  await password.fill("amol-bankar");
  await signInbtn.click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await password.fill("Learning@830$3mK2");
  await signInbtn.click();
  // await expect(page).toHaveURL(
  //   "https://rahulshettyacademy.com/angularpractice/shop",
  // );
  // await expect(successSignIn).toContainText("Shop Name");

  // access single single
  // console.log(await page.locator(".card-body a").first().textContent()) ;
  // console.log(await page.locator(".card-body a").nth(2).textContent()) ;
  // console.log(await page.locator(".card-body a").nth(3).textContent()) ;
  // console.log(await page.locator(".card-body a").last().textContent()) ;

  // single storing to array
  // allTextContents may return empty results if elements are not yet loaded,
  // while textContent waits until the element is ready before fetching its value
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body a").first().waitFor();
  const allTitles = await page.locator(".card-body a").allTextContents();
  console.log(allTitles);

  // waitforloadstate
  // waitfor.last() ;
});
*/

// test.only("dropdown AND Radio Button Checking", async ({ browser, page }) => {
//   const username = page.locator("#username");
//   const password = page.locator("[name='password']");
//   const signInBtn1 = page.locator("#signInBtn");
//   const radio = page.locator(".radiotextsty").last();
//   const okayBtn = page.locator("#okayBtn");
//   const radioselectUser = page.locator("[value='user']");
//   const radioselectAdmin = page.locator("[value='admin']");

//   await page.goto("https://rahulshettyacademy.com/loginpagepractise/");
//   await username.fill("rahulshettyacademy");
//   await password.fill("Learning@830$3mK2");
//   const dropDown = page.locator("select[class='form-control']");
//   await dropDown.selectOption("Consultant");
//   await radio.click();
//   await okayBtn.click();

//   // `page.pause()` in Playwright temporarily stops test execution and opens the Inspector so you can interactively debug and inspect the page.

//   //assertion to check if user radio is checked
//   await expect(radioselectUser).toBeChecked();

//   console.log(await radioselectUser.isChecked());
//   // await page.pause();
//   const checkBox = page.locator("[id='terms']");
//   await checkBox.check();
//   await expect(checkBox).toBeChecked();
//   await page.pause();
//   await signInBtn1.click();
// });

// test("check attribute value", async ({ browser, page }) => {
//   const username = page.locator("#username");
//   const password = page.locator("[name='password']");
//   const signInBtn1 = page.locator("#signInBtn");
//   const blinkText = page.locator("[href*='documents-req']");
//   await page.goto("https://rahulshettyacademy.com/loginpagepractise/");
//   await expect(blinkText).toHaveAttribute("class", "blinkingText");
// });

test("Open new/child tab", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagepractise/");

  const blinkTextLink = page.locator(".blinkingText").first();

  const [newPage] = await Promise.all([
    page.context().waitForEvent("page"),
    blinkTextLink.click(),
  ]);

  await newPage.waitForLoadState();

  await expect(newPage.locator(".im-para.red")).toContainText(
    "Please email us at",
  );
});
