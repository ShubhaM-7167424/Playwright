import { test, expect } from "@playwright/test";

test('iweiowe', async({page})=>{
      await page.goto('https://demowebshop.tricentis.com/')

      let products = page.locator('.product-title')
      console.log(await products.nth(0).innerText());
      console.log(await products.nth(1).innerText());
      console.log(await products.nth(2).innerText());

      let productLocators = await page.locator('.product-title').all()

      console.log(await productLocators[0].innerText());
      console.log(await productLocators[1].innerText());
      console.log(await productLocators[2].innerText());

      console.log("88888888888");

      for(let prod of productLocators){
            
            console.log(await prod.innerText());
            
      }


      
      

      
      
      
})