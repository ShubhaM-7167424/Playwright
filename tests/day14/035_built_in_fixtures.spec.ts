import { expect, test } from "@playwright/test";

test('built in fixture', async({page})=>{
      await page.goto('https://demowebshop.tricentis.com/')
      
      await page.getByRole('link', { name: 'Register' }).click()
      await expect(page).toHaveURL('https://demowebshop.tricentis.com/register')          
}) 

test('context', async({context})=>{
      const page1 = await context.newPage()
      await page1.goto('https://demowebshop.tricentis.com/')

      await page1.getByRole('link', {name : 'Register'}).click()
      await expect(page1).toHaveURL(/register/)

      const page2 = await context.newPage()
      await page2.goto('https://www.google.com/') 
      await expect(page2).toHaveURL(/google/)
})

test('browser in show', async({browser})=>{

      const context1 = await browser.newContext()
      const context1_page1 = await context1.newPage()
      const context1_page2 = await context1.newPage()

      await context1_page1.goto('https://www.google.com/')
      await context1_page2.goto('https://www.rediff.com/')

      const context2 = await browser.newContext()
      const context2_page1 = await context2.newPage()
      const context2_page2 = await context2.newPage()

      await context2_page1.goto('https://www.google.com/')
      await context2_page2.goto('https://www.rediff.com/')

      // await context1_page1.waitForTimeout(4000)
      // await context1_page2.waitForTimeout(4000)
      // await context2_page1.waitForTimeout(4000)
      // await context2_page2.waitForTimeout(4000)

      await context1.close()
      await context2.close()
})
