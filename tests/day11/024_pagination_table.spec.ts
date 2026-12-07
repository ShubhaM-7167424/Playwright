import { test, expect } from "@playwright/test";
import fs from 'fs'

test('Extract pagination table data to text file', async ({ page }) => {

      await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html')
      const filePath = "./tests/day11/table_data.txt";
      if(fs.existsSync(filePath)){
            fs.unlinkSync(filePath)
      }

      const tableRowsLocator = page.locator('#example tbody tr')
      const nextButtonLocator = page.getByRole('link', {name : 'Next'})
      let hasNextPage = true;
      let pageCount = 1;

      const rows = await tableRowsLocator.all()
      while (hasNextPage) {
            let pageDataString = `--- Page ${pageCount} ---\n`;
                           
            for(const row of rows){
                  const rowdata = await row.locator('td').allTextContents()
                  if(rowdata.length > 0){                        
                        pageDataString += rowdata.join('') + '\n';
                  }
            } 
            
            fs.appendFileSync(filePath, pageDataString)
             
            if(await nextButtonLocator.isVisible() && await nextButtonLocator.isEnabled()){
                  await nextButtonLocator.click()
                  pageCount++;
                  await page.waitForTimeout(1000)

            }else{ 
                 hasNextPage = false
                  console.log('Reached the last page. Extraction complete.');
            }
      }


})