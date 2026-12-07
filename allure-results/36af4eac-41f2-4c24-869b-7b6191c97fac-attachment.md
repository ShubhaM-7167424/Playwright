# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day34\01_API_Mocking_Network_Interceptions.spec.ts >> modify a live api response
- Location: tests\day34\01_API_Mocking_Network_Interceptions.spec.ts:39:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('shubham')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('shubham') with timeout 5000ms
  - waiting for getByText('shubham')
  - Target page, context or browser has been closed

```

```yaml
- heading "Render a List of Fruits" [level=1]
- paragraph: This demo app renders a list of fruits. The tests for this app mock the api call to return only mocked data, intercept the request and add a new fruit to the response and use HAR files to mock the API
- paragraph:
  - link "Check out the tests for this repo":
    - /url: https://github.com/microsoft/playwright-examples/blob/main/tests/api-mocking/api-mocking.spec.ts
- paragraph:
  - link "Learn more on API mocking in Playwright":
    - /url: https://playwright.dev/docs/mock
- list:
  - listitem: Strawberry
  - listitem: Banana
  - listitem: Tomato
  - listitem: Pear
  - listitem: Blackberry
  - listitem: Kiwi
  - listitem: Pineapple
  - listitem: Passionfruit
  - listitem: Orange
  - listitem: Raspberry
  - listitem: Watermelon
  - listitem: Lemon
  - listitem: Mango
  - listitem: Blueberry
  - listitem: Apple
  - listitem: Melon
  - listitem: Lime
  - listitem: GAJAR
  - listitem: MATAR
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
  12 |       page.route("**/api/v1/fruits", async(route)=>{
  13 |             const fakeresjson = [
  14 |                   {name : 'kaju', id:283},
  15 |                   {name : 'piza', id:333},
  16 |             ]
  17 |             await route.fulfill({
  18 |                   status : 200,
  19 |                   contentType : 'application/json',
  20 |                   body : JSON.stringify(fakeresjson)
  21 |             })
  22 | 
  23 |       });
  24 | 
  25 |       await page.goto("https://demo.playwright.dev/api-mocking/");
  26 |       await expect(page.getByText("kaju")).toBeVisible();
  27 |       await expect(page.getByText("piza")).toBeVisible();
  28 | })
  29 | 
  30 | test('modify api response', async({request})=>{
  31 |       const response = await request.get("https://demo.playwright.dev/api-mocking/api/v1/fruits");
  32 |       expect(response.ok()).toBeTruthy()
  33 |       expect(response.status()).toBe(200)
  34 | 
  35 |       const fruits = await response.json()
  36 |       console.log(fruits);
  37 | })
  38 | 
  39 | test.only('modify a live api response', async({page})=>{
  40 | 
  41 |       page.route("**/api/v1/fruits", async(route)=>{
  42 |             const response = await route.fetch()
  43 |             const json = await response.json()
  44 | 
  45 |             json.push({name : 'GAJAR', id : 283})
  46 |             json.push({name : 'MATAR', id : 283})
  47 | 
  48 |             await route.fulfill({
  49 |                   json
  50 |             })
  51 |       })
  52 | 
  53 | 
  54 |        await page.goto("https://demo.playwright.dev/api-mocking/");
  55 |        await page.waitForTimeout(2000)
> 56 |        await expect(page.getByText("shubham")).toBeVisible();
     |                                                ^ Error: expect(locator).toBeVisible() failed
  57 | })
```