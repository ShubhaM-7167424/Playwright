# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day32\put_update.spec.ts >> update booking
- Location: tests\day32\put_update.spec.ts:12:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { request } from "http";
  3  | import fs from "fs";
  4  | 
  5  | const BASE_URL = "https://restful-booker.herokuapp.com";
  6  | 
  7  | // utility file to read json file
  8  | function readJson(filepath: string) {
  9  |     return JSON.parse(fs.readFileSync(filepath, "utf8"));
  10 | }
  11 | 
  12 | test("update booking", async ({ request }) => {
  13 |     // post
  14 |     const createBookingData = readJson("testdata/post_request_body.json");
  15 |     const createResponse = await request.post(`${BASE_URL}/booking`, { data: createBookingData });
  16 | 
  17 |     expect(createResponse.status()).toBe(200)
  18 |     expect(createResponse.statusText()).toBe('OK')
  19 | 
  20 |     const createdBooking = await createResponse.json();
  21 |     const bookingid = createdBooking.bookingid;
  22 | 
  23 |     //get
  24 |     const getResponse = await request.get(`${BASE_URL}/booking/${bookingid}`);
  25 | 
  26 |     expect(getResponse.status()).toBe(200)
  27 |     expect(getResponse.statusText()).toBe('OK')
  28 | 
  29 |     const bookingDetails = await getResponse.json();
  30 |     console.log("booking details before update: ", bookingDetails);
  31 | 
  32 |     //get a token
  33 |     const tokenData = readJson("testdata/token_request_body.json");
  34 |     const tokenResponse = await request.post(`${BASE_URL}/path`, { data: tokenData });
  35 | 
> 36 |     expect(tokenResponse.status()).toBe(200)
     |                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  37 |     expect(tokenResponse.statusText()).toBe('OK')
  38 | 
  39 |     const tokenJson = await tokenResponse.json();
  40 |     const token = tokenJson.token;
  41 |     console.log("Token generated: ", token);
  42 | 
  43 |     // partial update
  44 |     const partial_updateData = readJson("testdata/patch_request_body.json");
  45 |     const partial_updateResponse = await request.patch(`${BASE_URL}/booking/${bookingid}`, {
  46 |         headers: {
  47 |             "Content-Type": "application/json",
  48 |             Cookie: `token=${token}`,
  49 |         },
  50 |         data: partial_updateData,
  51 |     });
  52 | 
  53 |     expect(partial_updateResponse.status()).toBe(200)
  54 |     expect(partial_updateResponse.statusText()).toBe('OK')
  55 |     
  56 |     const partial_updatedBooking = await partial_updateResponse.json()
  57 |     console.log(partial_updatedBooking);
  58 | 
  59 | 
  60 | });
  61 | 
```