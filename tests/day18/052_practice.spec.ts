import { test, expect } from "@playwright/test";

test('shadow dom', async({page})=>{

      await page.goto('https://sdetqa.vercel.app/autoplay')
      await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')

      const shadowHeading = page.getByRole('heading', {name : ' Shadow DOM'})
      await expect(shadowHeading).toBeVisible()

      const shadowHost = page.locator('#shadow_host')
      await expect(shadowHost).toBeVisible()

      await expect(shadowHost.getByText('Mobiles')).toBeVisible()
      await expect(shadowHost.getByText('Laptops')).toBeVisible()

      const blogLink = shadowHost.getByRole('link', {name : 'Blog'})
      await expect(blogLink).toBeVisible()
      await expect(blogLink).toHaveAttribute('href', 'https://www.pavantestingtools.com/')

      const inputText = shadowHost.locator('[type="text"]')
      const checkbox = shadowHost.locator('[type="checkbox"]')
      const inputFile = shadowHost.locator('[type="file"]')

      await inputText.fill('Welcome')
      await expect(inputText).toHaveValue('Welcome')

      await checkbox.check()
      await expect(checkbox).toBeChecked()

      await inputFile.setInputFiles('./uploads/Test1.txt')

      const YoutubeLink = page.getByRole('link', {name : 'Youtube'})
      await expect(YoutubeLink).toBeVisible()
      await expect(YoutubeLink).toHaveAttribute('href', 'https://www.youtube.com/@sdetpavan/videos')
})