# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day34\01_API_Mocking_Network_Interceptions.spec.ts >> Mocking the request
- Location: tests\day34\01_API_Mocking_Network_Interceptions.spec.ts:9:5

# Error details

```
ReferenceError: async is not defined
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | /*
  3  |  * API Mocking  & Network interception Demo
  4  | 
  5  | https://demo.playwright.dev/api-mocking/
  6  | https://demo.playwright.dev/api-mocking/api/v1/fruits
  7  |  */
  8  | 
  9  | test('Mocking the request', async({page})=>{
  10 | 
  11 |       // mocking
> 12 |       page.route("**/api/v1/fruits", async());
     |            ^ ReferenceError: async is not defined
  13 | 
  14 |       await page.goto("https://demo.playwright.dev/api-mocking/");
  15 |       await expect(page.getByText('shubham')).toBeVisible()
  16 |       await expect(page.getByText('vijay')).toBeVisible()
  17 | })
```