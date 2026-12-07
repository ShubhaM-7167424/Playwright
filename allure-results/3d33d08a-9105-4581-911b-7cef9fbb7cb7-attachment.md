# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day33\001_json_schema_validation.spec.ts >> schema validation 2
- Location: tests\day33\001_json_schema_validation.spec.ts:37:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import {test, expect  } from "@playwright/test";
  2  | import Ajv from "ajv"
  3  | 
  4  | test('scehma validation 1', async({request})=>{
  5  |       const response = await request.get("https://mocktarget.apigee.net/json");
  6  |       const responsebody = await response.json()
  7  |       console.log(responsebody);
  8  | 
  9  |       const schema = {
  10 |                   type: "object",
  11 |                   additionalProperties: false,
  12 |                   properties: {
  13 |                       firstName: {
  14 |                           type: "string",
  15 |                       },
  16 |                       lastName: {
  17 |                           type: "string",
  18 |                       },
  19 |                       city: {
  20 |                           type: "string",
  21 |                       },
  22 |                       state: {
  23 |                           type: "string",
  24 |                       },
  25 |                   },
  26 |                   required: ["city", "firstName", "lastName", "state"],
  27 |                   title: "Welcome",
  28 |               }
  29 | 
  30 |               const ajv = new Ajv()
  31 |               const validate = ajv.compile(schema)
  32 |               const isValid = validate(responsebody)
  33 | 
  34 |               expect(isValid).toBeTruthy()
  35 | })
  36 | 
  37 | test('schema validation 2', async({request})=>{
  38 |       const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
  39 |       const responsebody = await response.json()
  40 |       console.log(responsebody);
  41 | 
  42 |       const schema = {
  43 |                   type: "object",
  44 |                   additionalProperties: false,
  45 |                   properties: {
  46 |                       userId: {
  47 |                           type: "integer",
  48 |                       },
  49 |                       id: {
  50 |                           type: "string",
  51 |                       },
  52 |                       title: {
  53 |                           type: "string",
  54 |                       },
  55 |                       body: {
  56 |                           type: "string",
  57 |                       },
  58 |                   },
  59 |                   required: ["body", "id", "title", "userId"],
  60 |                   title: "Welcome",
  61 |               }
  62 | 
  63 |               const ajv = new Ajv()
  64 |               const validate = ajv.compile(schema)
  65 |               const isValid = validate(responsebody)
  66 | 
> 67 |               expect(isValid).toBeTruthy()
     |                               ^ Error: expect(received).toBeTruthy()
  68 | })
```