/*
Pre-requisite:
Install the csv-parse module to read CSV files:
    npm install csv-parse

*/

import { test, expect } from "@playwright/test";
import fs from "fs";
import { parse } from "csv-parse/sync";

//Reading data from csv
const csvPath = "testdata/data.csv";
const fileContent = fs.readFileSync(csvPath, "utf-8");

const loginData: any[] = parse(fileContent, {
    columns: true, //The first row contains the column names.
    skip_empty_lines: true,
});

// approach 1
/*
for (const data of loginData) {
    test(`Login test with email: "${data.email}" and password: "${data.password}"`, async ({
        page,
    }) => {
        await page.goto("https://demowebshop.tricentis.com/login");

        // Fill login form
        await page.locator("#Email").fill(data.email);
        await page.locator("#Password").fill(data.password);
        await page.locator('input[value="Log in"]').click();

        if (data.validity.toLowerCase() === "valid") {
            // Assert logout link is visible - indicates successful login
            const logoutLink = page.locator('a[href="/logout"]');
            await expect(logoutLink).toBeVisible({ timeout: 5000 });
        } else {
            // Assert error message is visible
            const errorMessage = page.locator(".validation-summary-errors");
            await expect(errorMessage).toBeVisible({ timeout: 5000 });

            // Assert user is still on the login page
            await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
        }
    });
}
*/

// approach 2

for (const { email, password, validity } of loginData) {
    test(`Login test with email: "${email}" and password: "${password}" `, async ({ page }) => {
        await page.goto("https://demowebshop.tricentis.com/login");

        // Fill login form
        await page.locator("#Email").fill(email);
        await page.locator("#Password").fill(password);
        await page.locator('input[value="Log in"]').click();

        if (validity.toLowerCase() === "valid") {
            // Assert logout link is visible - indicates successful login
            const logoutLink = page.locator('a[href="/logout"]');
            await expect(logoutLink).toBeVisible({ timeout: 5000 });
        } else {
            // Assert error message is visible
            const errorMessage = page.locator(".validation-summary-errors");
            await expect(errorMessage).toBeVisible({ timeout: 5000 });

            // Assert user is still on the login page
            await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
        }
    });
}
