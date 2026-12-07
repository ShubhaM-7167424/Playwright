# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day31\002_create_booking_json.spec.ts >> Create booking with JSON data
- Location: tests\day31\002_create_booking_json.spec.ts:12:5

# Error details

```
Error: ENOENT: no such file or directory, open 'D:\STUDY\playwright_learning\test_data\post_request_body.json'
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
  8  | import fs from "fs";
  9  | 
  10 | const BASE_URL = "https://restful-booker.herokuapp.com";
  11 | 
  12 | test("Create booking with JSON data", async ({ request }) => {
  13 |     //Reading data from json
  14 |     const jsonFile = "test_data/post_request_body.json";
> 15 |     const requestPayload = JSON.parse(fs.readFileSync(jsonFile, "utf-8"));
     |                                          ^ Error: ENOENT: no such file or directory, open 'D:\STUDY\playwright_learning\test_data\post_request_body.json'
  16 | 
  17 |     //send the post request
  18 | 
  19 |     const response = await request.post(`${BASE_URL}/booking`, { data: requestPayload });
  20 |     const responseBody = await response.json();
  21 | 
  22 |     //Print the response
  23 |     console.log(responseBody);
  24 | 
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
  39 |         firstname: requestPayload.firstname,
  40 |         lastname: requestPayload.lastname,
  41 |         totalprice: requestPayload.totalprice,
  42 |         depositpaid: requestPayload.depositpaid,
  43 |         additionalneeds: requestPayload.additionalneeds,
  44 |     });
  45 | 
  46 |     // Validate bookingdates
  47 |     expect(booking.bookingdates).toMatchObject({
  48 |         checkin: requestPayload.bookingdates.checkin,
  49 |         checkout: requestPayload.bookingdates.checkout,
  50 |     });
  51 | });
```