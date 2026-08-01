import { BasePage } from "./BasePage";

export class MyInfoPage extends BasePage {
  constructor(page) {
    super(page);

    this.personalDetailsSection = page.locator(
      'h6:has-text("Personal Details")'
    );
  }

  async verifyPersonalDetailsSection() {
    return await this.personalDetailsSection.isVisible();
  }
}