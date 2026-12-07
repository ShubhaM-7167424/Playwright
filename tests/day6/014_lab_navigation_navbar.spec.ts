import { test, expect } from "@playwright/test";

test('navigation of navbars', async({page})=>{
      await page.goto('https://sdetqa.vercel.app/autoplay')
      await expect( page.getByText('AutoPlay')).toBeVisible()

      const home = await page.locator('[href="#home"]').click()
      await expect(page.getByRole('heading', {name : ' Data Entry Form'})).toBeVisible()

      const forms = await page.locator('[href="#forms"]').click()
      await expect( page.getByRole('heading', { name: 'Dropdowns & more' })).toBeVisible()

      const tables = await page.locator('[href="#tables"]').click()
      await expect(page.getByRole('heading', {name : ' Static Web Table'})).toBeVisible()

      const Popups = await page.locator('[href="#popups"]').click()
      await expect(page.getByRole('heading', {name : ' Alerts'})).toBeVisible()

      const files = await page.locator('[href="#files"]').click()
      await expect(page.getByRole('heading', {name : ' File Upload'})).toBeVisible()

      const Advanced = await page.locator('[href="#advanced"]').click()
      await expect(page.getByRole('heading', {name : ' Interactive Tooltip'})).toBeVisible()
})