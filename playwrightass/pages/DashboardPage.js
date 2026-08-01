import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.dashboardTitle = page.locator('h6');
    this.adminMenu = page.locator('a:has-text("Admin")');
    this.pimMenu = page.locator('a:has-text("PIM")');
    this.myInfoMenu = page.locator('a:has-text("My Info")');
  }
  async getDashboardTitle() {
    return await this.dashboardTitle.textContent();
  }
  async navigateToAdmin() {
    await this.adminMenu.click();
  }
  async navigateToPIM() {
    await this.pimMenu.click();
  }
  async navigateToMyInfo() {
    await this.myInfoMenu.click();
  }
}
