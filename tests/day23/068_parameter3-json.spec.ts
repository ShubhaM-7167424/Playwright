import { test, expect } from "@playwright/test";
import fs from "fs";

const filepath = "testdata/data.json";
const loginData = JSON.parse(fs.readFileSync(filepath))

test.describe("test login scenario", async () => {
    for (const {email, password, validity} of loginData) {
        test(`login by ${email} and ${password}`, async ({ page }) => {
            await page.goto("https://demowebshop.tricentis.com/login");

            await page.getByRole("textbox", { name: "Email:" }).fill(email);
            await page.locator("#Password").fill(password);
            await page.locator("//input[@value='Log in']").click();

            if (validity === "valid") {
                await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
            } else {
                const errorMessage = page.locator(".validation-summary-errors");
                await expect(errorMessage).toBeVisible();

                await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
            }
        });
    }
});
