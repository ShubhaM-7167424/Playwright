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
> 14 |     const requestPayload = JSON.parse(fs.readFileSync('testdata/request.post.json', 'utf8'))
     |                                          ^ TypeError: Cannot read properties of undefined (reading 'readFileSync')
  15 | 
  16 |     //send the post request
  17 | 
  18 |     const response = await request.post(`${BASE_URL}/booking`, { data: requestPayload });
  19 |     const responseBody = await response.json();
  20 | 
  21 |     //Print the response
  22 |     console.log(responseBody);
  23 | 
  24 | /*
  25 |     //validate status code/response
  26 |     expect(response.status()).toBe(200);
  27 |     expect(response.statusText()).toBe("OK");
  28 | 
  29 |     //Validating response body
  30 |     expect(responseBody).toHaveProperty("bookingid");
  31 |     expect(responseBody).toHaveProperty("booking");
  32 |     expect(responseBody.bookingid).toEqual(expect.any(Number));
  33 | 
  34 |     // Validate booking fields
  35 | 
  36 |     const booking = await responseBody.booking;
  37 | 
  38 |     expect(booking).toMatchObject({
  39 |         firstname: "Jim",
  40 |         lastname: "Brown",
  41 |         totalprice: 1000,
  42 |         depositpaid: true,
  43 |         bookingdates: {
  44 |             checkin: "2026-08-01",
  45 |             checkout: "2026-08-05",
  46 |         },
  47 |         additionalneeds: "Breakfast",
  48 |     });
  49 | 
  50 |     //expect(booking).toMatchObject(requestPayload)
  51 | 
  52 |     // Validate bookingdates
  53 |     expect(booking.bookingdates).toMatchObject({
  54 |         checkin: "2026-08-01",
  55 |         checkout: "2026-08-05",
  56 |     });
  57 | */
  58 | });
  59 | 
```