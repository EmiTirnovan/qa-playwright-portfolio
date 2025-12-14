import { Page, Locator, expect } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByText("Products");
    this.cartLink = page.locator(".shopping_cart_link");
    this.cartBadge = page.locator(".shopping_cart_badge");
  }

  async expectOnPage() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toBeVisible();
  }

  async addToCart(productName: string) {
    const item = this.page.locator(".inventory_item").filter({
      has: this.page.getByText(productName),
    });

    await expect(item).toBeVisible();

    await item.getByRole("button", { name: /add to cart/i }).click();

    await expect(item.getByRole("button", { name: /remove/i })).toBeVisible();
  }

  async expectCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForURL(/cart\.html/);
  }

async removeFromCart(productName: string) {
  const item = this.page.locator(".inventory_item").filter({
    has: this.page.getByText(productName),
  });

  await expect(item).toBeVisible();

  const removeButton = item.getByRole("button", { name: /remove/i });
  await removeButton.click();

  await expect(
    item.getByRole("button", { name: /add to cart/i })
  ).toBeVisible();
}

async expectCartEmpty() {
  await expect(this.cartBadge).toHaveCount(0);
}


}
