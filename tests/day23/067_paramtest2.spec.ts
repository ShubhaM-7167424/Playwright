import { test, expect } from "@playwright/test";
/*
data valid => login passed => test pass
data valid => login failed => test fail

data invalid => login passed => test fail
data invalid => login failed => test pass
*/

const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"],
];

for (const [email, password, validity] of loginTestData) {
    test.describe("login test scenario", async () => {
        test(`login by ${email} and ${password}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");

            await page.getByRole("textbox", { name: "Email:" }).fill(email);
            await page.locator("#Password").fill(password);
            await page.locator("//input[@value='Log in']").click();

            if (validity.toLowerCase() === "valid") {
                await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
            } else {
                const errorMessage = page.locator(".validation-summary-errors");
                await expect(errorMessage).toBeVisible();

                await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
            }
        });
    });
}
