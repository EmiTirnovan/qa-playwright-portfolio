import { test } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { InventoryPage } from "../../pages/InventoryPage";
import { CartPage } from "../../pages/CartPage";

test.describe("Cart", () => {
  test("remove from cart -> item is removed", async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    const product = "Sauce Labs Backpack";

    await login.goto();
    await login.login("standard_user", "secret_sauce");

    await inventory.expectOnPage();

    await inventory.addToCart(product);
    await inventory.expectCartCount(1);

    await inventory.removeFromCart(product);
    await inventory.expectCartEmpty();

    await inventory.goToCart();
    await cart.expectOnPage();

    await cart.expectItemNotVisible(product);
  });
});
