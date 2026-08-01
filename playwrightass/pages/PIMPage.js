import { BasePage } from "./BasePage";

export class PIMPage extends BasePage {
  constructor(page) {
    super(page);

    this.addEmployeeBtn = page.locator(
      'button:has-text("Add")'
    );

    this.firstName = page.locator(
      'input[name="firstName"]'
    );

    this.lastName = page.locator(
      'input[name="lastName"]'
    );

    this.employeeId = page.locator(
      '(//input[contains(@class,"oxd-input")])[5]'
    );

    this.saveButton = page.locator(
      'button[type="submit"]'
    );

    this.employeeSearchField = page.locator(
      '(//input[contains(@class,"oxd-input")])[2]'
    );

    this.searchButton = page.locator(
      'button:has-text("Search")'
    );

    this.resultTable = page.locator(
      '.oxd-table-body'
    );
  }

  async clickAddEmployee() {
    await this.addEmployeeBtn.click();
  }

  async addEmployee(firstName, lastName) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.saveButton.click();
  }

  async searchEmployee(employeeName) {
    await this.employeeSearchField.fill(employeeName);
    await this.searchButton.click();
  }
}