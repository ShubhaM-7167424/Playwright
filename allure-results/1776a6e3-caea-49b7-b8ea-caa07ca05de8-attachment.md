# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day33\002_file_upload_download.spec.ts >> File Upload and  Download >> Upload Text File
- Location: tests\day33\002_file_upload_download.spec.ts:16:9

# Error details

```
Error: apiRequestContext.post: getaddrinfo ENOTFOUND api.escuelajs.co
Call log:
  - → POST https://api.escuelajs.co/api/v1/files/upload
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.8010.12 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: multipart/form-data; boundary=----WebKitFormBoundarysHnUBxGBwK5JlLFB
    - content-length: 212

```

# Test source

```ts
  1  | /*
  2  | File Upload & Download using API Chaining
  3  | API Reference:
  4  | https://fakeapi.platzi.com/en/rest/files/
  5  | */
  6  | 
  7  | 
  8  | import { test, expect } from '@playwright/test';
  9  | import fs from 'fs';
  10 | 
  11 | 
  12 | test.describe.serial('File Upload and  Download', () => {
  13 | 
  14 |     let uploadedTextFile = '';
  15 | 
  16 |     test('Upload Text File', async ({ request }) => {
  17 | 
> 18 |         const response = await request.post(
     |                                        ^ Error: apiRequestContext.post: getaddrinfo ENOTFOUND api.escuelajs.co
  19 |             'https://api.escuelajs.co/api/v1/files/upload',
  20 |             {
  21 |                 multipart: {
  22 |                     file: {
  23 |                         name: 'Test2.txt',
  24 |                         mimeType: 'text/plain',
  25 |                         buffer: fs.readFileSync('./uploads/Test2.txt')
  26 |                     }
  27 |                 }
  28 |             }
  29 |         );
  30 | 
  31 |         expect(response.status()).toBe(201);
  32 | 
  33 |         const responseBody = await response.json();
  34 | 
  35 |         expect(responseBody.originalname).toBe('Test2.txt');
  36 | 
  37 |         uploadedTextFile = responseBody.filename;
  38 | 
  39 |         console.log("Uploaded Text File:", uploadedTextFile);
  40 |     });
  41 | 
  42 | 
  43 |     test('Download Text File', async ({ request }) => {
  44 | 
  45 |         const response = await request.get(
  46 |             `https://api.escuelajs.co/api/v1/files/${uploadedTextFile}`
  47 |         );
  48 | 
  49 |         expect(response.status()).toBe(200);
  50 | 
  51 |         const fileContent = await response.text();
  52 | 
  53 |         expect(fileContent).toContain('welcome to Palywright with TypeScript');
  54 |     });
  55 | })
```