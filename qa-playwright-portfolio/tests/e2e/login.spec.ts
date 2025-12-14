import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test.describe("Login", () => {
  test("login valid -> intru in Products", async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login("standard_user", "secret_sauce");

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("login invalid -> mesaj de eroare", async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login("wrong_user", "wrong_pass");

    await login.expectLoginError("Username and password do not match");
  });
});
