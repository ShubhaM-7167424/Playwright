import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.locator('h1')).toContainText('Register');
  await page.getByRole('button', { name: 'Register' }).click();
});