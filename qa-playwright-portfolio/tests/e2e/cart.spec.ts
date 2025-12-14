import { test } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { InventoryPage } from "../../pages/InventoryPage";
import { CartPage } from "../../pages/CartPage";

test.describe("Cart", () => {
  test("add to cart -> item appears in cart", async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    const product = "Sauce Labs Backpack";

    // 1) Login
    await login.goto();
    await login.login("standard_user", "secret_sauce");

    // 2) Inventory
    await inventory.expectOnPage();

    // 3) Add product
    await inventory.addToCart(product);

    // Optional: confirm badge
    await inventory.expectCartCount(1);

    // 4) Go to cart
    await inventory.goToCart();

    // 5) Verify
    await cart.expectOnPage();
    await cart.expectItemVisible(product);
  });
});
