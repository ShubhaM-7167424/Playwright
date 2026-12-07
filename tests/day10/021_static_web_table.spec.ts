import { test, expect } from "@playwright/test";

test('static web table', async({page})=>{
      await page.goto('https://sdetqa.vercel.app/autoplay.html')
      await expect(page.getByRole('heading', {name : ' Static Web Table'})).toBeVisible()

      const table = page.locator('table').first()
      const rows = table.locator('tbody tr')
      const columns = table.locator('thead th')

// 1
      await expect(rows).toHaveCount(4)
      await expect(columns).toHaveCount(5)
// 2
      const thirdrow =  rows.nth(2).locator('td')
      console.log("thirdrow data : ",await thirdrow.allInnerTexts());
      await expect(thirdrow).toHaveText([ 'Keyboard', 'Electronics', '$79', '0', 'Out of Stock' ])

//3   
      const tableData : string[][] = []
      const rowcount = await rows.count()

       for(let i=0; i< rowcount; i++){
            const rowdata = await rows.nth(i).locator('td').allInnerTexts()
            tableData.push(rowdata)
            console.log(`row ${i}+1 : `,rowdata);            
       }
       console.log("row : ", tableData[1]);
       console.log(tableData[0][1]);
       console.log(tableData[0][2]);
       console.log(tableData[0][3]);
       
       
// 4
       const allproductnames = []

      for(let r=0; r < tableData.length; r++){
            allproductnames.push(tableData[r][0])
      }
      console.log(allproductnames)

// 5  
      let outstock = []

      for(let r=0; r<tableData.length; r++){
            
            if(tableData[r][3] === '0'){
                  outstock.push(tableData[r][0])
            }
      }
      console.log("outstock items:",outstock);

//6   
      const instock = []

      for(let r=0; r<tableData.length; r++){
            if(tableData[r][4] === 'In Stock'){
                  instock.push(tableData[r][0])
            }
      }
      console.log("instock items : ", instock);
      
//  7 8
      console.log("no of instock products", instock.length);
      console.log("no of outstock products", outstock.length);
// 9
      let price;
      const specificitem = 'Monitor'

      for(let r=0; r<tableData.length; r++){
            if(tableData[r][0] === specificitem){
                  price = tableData[r][2]
            }
      }
      console.log(`price of ${specificitem} : ${price}`);
      
//11
      let sumofallprice = 0;

      for(let r=0; r<tableData.length; r++){
            sumofallprice += Number(tableData[r][2].replace('$', ''))            
            
      }
      console.log("sumofallprice",sumofallprice);

// 12
      const priceArr = []

      for(let r=0; r<tableData.length; r++){
            let price = Number(tableData[r][2].replace('$', ''))
            priceArr.push(price)
      }

      let maxPrice=priceArr[0]
      let minPrice=priceArr[0]

      for(let i=1; i<priceArr.length; i++){
            if(priceArr[i]> maxPrice){
                  maxPrice = priceArr[i]                                    
            }
            if(priceArr[i]< minPrice){
                  minPrice = priceArr[i]
            }
      }

      for(let r=0; r<tableData.length; r++){
            let price = Number(tableData[r][2].replace('$', ''))
            if( price === maxPrice){
                  let product = tableData[r][0]
                  console.log(`${product} : ${maxPrice}`);                  
            }
            if( price === minPrice){
                  let product = tableData[r][0]
                  console.log(`${product} : ${minPrice}`);                  
            }
      }


// 13
      
// 14
      let costlyproducts = []

      for(let r=0; r<tableData.length; r++){
            const price = Number(tableData[r][2].replace('$', ''))            
            if(price > 100){
                  costlyproducts.push(tableData[r][0])
            }            
      }
      console.log("products with price more that $100 : ",costlyproducts);
      






      
})    



      

    