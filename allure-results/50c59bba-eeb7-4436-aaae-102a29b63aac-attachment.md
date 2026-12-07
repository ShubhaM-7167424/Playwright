# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day31\001_create_booking.spec.ts >> Create booking with static data
- Location: tests\day31\001_create_booking.spec.ts:12:5

# Error details

```
TypeError: Cannot read properties of undefined (reading 'readFileSync')
```

# Test source

```ts
  1  | /*
  2  | Test: Create Booking
  3  | Request Type:  Post
  4  | Request Body: Static
  5  | 
  6  | */
  7  | import { test, expect } from "@playwright/test";
  8  | import { fs } from "fs";
  9  | 
  10 | const BASE_URL = "https://restful-booker.herokuapp.com";
  11 | 
  12 | test("Create booking with static data", async ({ request }) => {
  13 |     //static payload
  14 |     const jsonFile = 'testdata/request.post.json'
> 15 |     const requestPayload = JSON.parse(fs.readFileSync(jsonFile, 'utf8'))
     |                                          ^ TypeError: Cannot read properties of undefined (reading 'readFileSync')
  16 | 
  17 |     //send the post request
  18 | 
  19 |     const response = await request.post(`${BASE_URL}/booking`, { data: requestPayload });
  20 |     const responseBody = await response.json();
  21 | 
  22 |     //Print the response
  23 |     console.log(responseBody);
  24 | 
  25 | /*
  26 |     //validate status code/response
  27 |     expect(response.status()).toBe(200);
  28 |     expect(response.statusText()).toBe("OK");
  29 | 
  30 |     //Validating response body
  31 |     expect(responseBody).toHaveProperty("bookingid");
  32 |     expect(responseBody).toHaveProperty("booking");
  33 |     expect(responseBody.bookingid).toEqual(expect.any(Number));
  34 | 
  35 |     // Validate booking fields
  36 | 
  37 |     const booking = await responseBody.booking;
  38 | 
  39 |     expect(booking).toMatchObject({
  40 |         firstname: "Jim",
  41 |         lastname: "Brown",
  42 |         totalprice: 1000,
  43 |         depositpaid: true,
  44 |         bookingdates: {
  45 |             checkin: "2026-08-01",
  46 |             checkout: "2026-08-05",
  47 |         },
  48 |         additionalneeds: "Breakfast",
  49 |     });
  50 | 
  51 |     //expect(booking).toMatchObject(requestPayload)
  52 | 
  53 |     // Validate bookingdates
  54 |     expect(booking.bookingdates).toMatchObject({
  55 |         checkin: "2026-08-01",
  56 |         checkout: "2026-08-05",
  57 |     });
  58 | */
  59 | });
  60 | 
```