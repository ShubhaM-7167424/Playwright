# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day32\put_update.spec.ts >> update booking
- Location: tests\day32\put_update.spec.ts:12:5

# Error details

```
Error: ENOENT: no such file or directory, open 'D:\STUDY\playwright_learning\test_data\post_request_body.json'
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
  8  | function readJson(filepath:string) {
> 9  |       return JSON.parse(fs.readFileSync(filepath, 'utf8'))
     |                            ^ Error: ENOENT: no such file or directory, open 'D:\STUDY\playwright_learning\test_data\post_request_body.json'
  10 | }
  11 | 
  12 | test('update booking', async({request})=>{
  13 | 
  14 |       // post
  15 |       const createBookingData = readJson('test_data/post_request_body.json')
  16 |       const createResponse = await request.post(`${BASE_URL}/booking`, {data : createBookingData})
  17 |       const createdBooking = await createResponse.json()
  18 |       const bookingid = createdBooking.bookingid
  19 | 
  20 |       //get
  21 |       const getResponse = await request.get(`${BASE_URL}/booking/${bookingid}`)
  22 |       const bookingDetails = await getResponse.json()
  23 |       console.log('booking details before update: ',bookingDetails);
  24 |       
  25 | })
```