import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTitle = page.getByText("Your Cart");
  }

  async expectOnPage() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.cartTitle).toBeVisible();
  }

  async expectItemVisible(productName: string) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }
async expectItemNotVisible(productName: string) {
  await expect(
    this.page.getByText(productName)
  ).toHaveCount(0);
}

}
