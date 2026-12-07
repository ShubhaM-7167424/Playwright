import { test, expect } from "@playwright/test";
/* ======================================================
    Playwright Locator Filters 

    1.Verify "Add to cart" for Product 2   
    2.Count items not having "Out of stock"
    3.Find items with "In stock"
    4.Verify elements using data-testid
    5.Count all elements with test ids
    6.Find "Say goodbye" button for John
    7.Find "Say hello" button for Mary
    8.Find "Subscribe" buttons using multiple conditions
    9.Find "details" buttons for done tasks
    10.Verify stock status counts

======================================================*/
test.beforeEach(async ({page})=> {
      await page.goto('https://sdetqa.vercel.app/filters_practice.html')
})
test.afterEach(async ({page})=>{
      await page.close()
})

//  1.Verify "Add to cart" for Product 2   
test('filters', async ({page})=>{

      const productbutton = page.getByRole('listitem')
                                    .filter({hasText : 'Product 2'})
                                    .getByRole('button', {name : 'Add to cart'})
      
      await expect(productbutton).toBeVisible()       
      await productbutton.click()                                         
})

// 2.Count items not having "Out of stock"
test('Count items not having "Out of stock"', async ({page}) => {

      const inStockItems = page.locator('.card').nth(1)
            .getByRole('listitem')
            .filter({hasNotText : 'Out of stock'})

      await expect(inStockItems).toHaveCount(3)     
})

// 3.Find items with "In stock"
test('Find items with "In stock"', async({page})=>{
      const instockCount = 
            page.getByRole('listitem')
                  .filter({hasText : 'In stock'})

      await expect(instockCount).toHaveCount(3)
})

// 4.Verify elements using data-testid
test('4.Verify elements using data-testid', async({page})=>{
      const element = page.getByTestId('apple')
      await expect(element).toHaveText('🍏 apple')
      await expect(element).toContainText('apple')      
})

test('5.Count all elements with test ids', async({page})=>{
      const allids = page.locator('[data-testid]')

      const firstele = allids.first()
      const lastele = allids.last()
      const thirdele = allids.nth(3)

      await expect(allids).toHaveCount(5)
      console.log(await firstele.innerText(), await lastele.innerText(), await thirdele.innerText());
      
})

test(' 6.Find "Say goodbye" button for John', async({page})=>{
      const jhonbutton = page.getByRole('listitem')
      .filter({hasText : ' John'})
      .getByRole('button', {name : 'Say goodbye'})

      await expect(jhonbutton).toBeVisible()
      await expect(jhonbutton).toHaveText('Say goodbye')
})

test('7.Find "Say hello" button for Mary', async({page})=>{
      const marybtn = page.getByRole('listitem')
      .filter({hasText : 'Mary'})
      .getByRole('button', {name : 'Say hello'})

      await expect(marybtn).toBeVisible()
      await expect(marybtn).toHaveText('Say hello')
})

test('8.Find "Subscribe" buttons using multiple conditions', async({page})=>{
      const subscribeButtons = 
      page.getByRole('button')
      .and(page.getByTitle('Subscribe', {exact : true}))
     

     console.log(await subscribeButtons.count());
     await expect(subscribeButtons).toHaveCount(2)

     await expect(subscribeButtons.first()).toBeVisible()
     await expect(subscribeButtons.last()).toBeVisible()
     
})

 test.only('  9.Find "details" buttons for done tasks', async({page})=>{
      const detailsbtn = page.getByRole('listitem')
      .filter({hasText : 'done'})
      .getByRole('button', {name : 'details'})

      console.log(await detailsbtn.count());  
      await expect(detailsbtn).toHaveCount(2)
 })

 test('10.Verify stock status counts', async ({page})=>{
      const instockCount = 
                              page.getByRole('listitem')
                              .filter({hasText : 'In stock'})

      const outOfStockCount =
                              page.getByRole('listitem')
                              .filter({hasText : 'Out of stock'})

      await expect(instockCount).toHaveCount(3)
      await expect(outOfStockCount).toHaveCount(2)
      
 })