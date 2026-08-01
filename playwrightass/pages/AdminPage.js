import { BasePage } from "./BasePage";

export class AdminPage extends BasePage {
  constructor(page) {
    super(page);

    this.usernameSearch = page.locator(
      '(//input[contains(@class,"oxd-input")])[2]',
    );

    this.searchButton = page.locator('button:has-text("Search")');

    this.addButton = page.locator('button:has-text("Add")');

    this.recordsText = page.locator(".orangehrm-horizontal-padding span");
  }

  async searchUser(username) {
    await this.usernameSearch.fill(username);
    await this.searchButton.click();
  }

  async selectUserRole(role) {
    await this.page
      .locator(
        "//label[text()='User Role']/following::div[contains(@class,'oxd-select-text')][1]",
      )
      .click();

    await this.page
      .locator(
        `//div[contains(@class,'oxd-select-dropdown')]//*[normalize-space()='${role}']`,
      )
      .click();
  }

  async selectStatus(page, status) {
    await page
      .locator(
        "//label[normalize-space()='Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text')]",
      )
      .click();

    await page
      .locator(
        `//div[contains(@class,'oxd-select-dropdown')]//*[normalize-space()='${status}']`,
      )
      .click();
  }

  async clickAddUser(role, name, status, username, password) {
    await this.addButton.click();
    await this.selectUserRole(role);
    await this.locator("[placeholder*='Type for']").fill("name") ;
    await this.selectStatus(status) ;

    //css selectors using selector-Hub
    await this.page.locator("div[class='oxd-form-row'] div[class='oxd-grid-2 orangehrm-full-width-grid'] div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']").fill(username) ;
    //css selectors using selector-Hub
    await this.page.locator("div[class='oxd-form-row'] div[class='oxd-grid-2 orangehrm-full-width-grid'] div[class='oxd-grid-item oxd-grid-item--gutters'] div[class='oxd-input-group oxd-input-field-bottom-space'] div input[class='oxd-input oxd-input--active']").fill() ;
  }

  async getNumberOfRecords() {
    return await this.recordsText.textContent();
  }
}
