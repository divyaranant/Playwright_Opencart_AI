# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-api.spec.ts >> FakeStore API Tests >> Response schemas >> SCHEMA - Product response @master @regression @api
- Location: tests\api\fakestore-api.spec.ts:359:9

# Error details

```
Error: ENOENT: no such file or directory, open 'D:\Playwright_Opencart_AI\tests\api\schemas\product_api_schema.json'
```

# Test source

```ts
  1  | import * as fs from 'fs';
  2  | import { parse } from 'csv-parse/sync';
  3  | import * as XLSX from 'xlsx';
  4  | 
  5  | export class DataProvider {
  6  |     static readJson(filePath: string) {
> 7  |         return JSON.parse(fs.readFileSync(filePath, 'utf8'));
     |                              ^ Error: ENOENT: no such file or directory, open 'D:\Playwright_Opencart_AI\tests\api\schemas\product_api_schema.json'
  8  |     }
  9  | 
  10 |     static readCsv(filePath: string) {
  11 |         return parse(fs.readFileSync(filePath), {
  12 |             columns: true,
  13 |             skip_empty_lines: true,
  14 |         });
  15 |     }
  16 | 
  17 |     static readExcel(filePath: string) {
  18 |         const workbook = XLSX.readFile(filePath);
  19 |         const sheetName = workbook.SheetNames[0];
  20 |         const worksheet = workbook.Sheets[sheetName];
  21 |         return XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  22 |     }
  23 | }
  24 | 
```