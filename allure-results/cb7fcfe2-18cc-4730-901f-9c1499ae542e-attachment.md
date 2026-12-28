# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\customer-registration-db.spec.ts >> OpenCart customer database verification >> E2E - Verify registered customer in Admin and MySQL @master @end-to-end @db @web
- Location: tests\db\customer-registration-db.spec.ts:36:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "homePage".
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "http://localhost:8081/opencart/", waiting until "load"

```

# Test source

```ts
  1  | import { test as base } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { AccountPage } from '../pages/AccountPage';
  4  | import { AdminCustomerPage } from '../pages/AdminCustomerPage';
  5  | import { HomePage } from '../pages/HomePage';
  6  | import { LoginPage } from '../pages/LoginPage';
  7  | import { RegistrationPage } from '../pages/RegistrationPage';
  8  | import { SearchResultsPage } from '../pages/SearchResultsPage';
  9  | import { ProductPage } from '../pages/ProductPage';
  10 | import { ShoppingCartPage } from '../pages/ShoppingCartPage';
  11 | 
  12 | dotenv.config();
  13 | 
  14 | const APP_URL = process.env.WEB_APP_URL || 'http://localhost:8081/opencart/';
  15 | 
  16 | type PageFixtures = {
  17 |     adminCustomerPage: AdminCustomerPage;
  18 |     homePage: HomePage;
  19 |     loginPage: LoginPage;
  20 |     registrationPage: RegistrationPage;
  21 |     accountPage: AccountPage;
  22 |     searchResultsPage: SearchResultsPage;
  23 |     productPage: ProductPage;
  24 |     shoppingCartPage: ShoppingCartPage;
  25 | };
  26 | 
  27 | export const test = base.extend<PageFixtures>({
  28 |     adminCustomerPage: async ({ page }, use) => {
  29 |         await use(new AdminCustomerPage(page));
  30 |     },
  31 |     homePage: async ({ page }, use) => {
> 32 |         await page.goto(APP_URL);
     |                    ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  33 |         await use(new HomePage(page));
  34 |     },
  35 |     loginPage: async ({ page }, use) => {
  36 |         await use(new LoginPage(page));
  37 |     },
  38 |     registrationPage: async ({ page }, use) => {
  39 |         await use(new RegistrationPage(page));
  40 |     },
  41 |     accountPage: async ({ page }, use) => {
  42 |         await use(new AccountPage(page));
  43 |     },
  44 |     searchResultsPage: async ({ page }, use) => {
  45 |         await use(new SearchResultsPage(page));
  46 |     },
  47 |     productPage: async ({ page }, use) => {
  48 |         await use(new ProductPage(page));
  49 |     },
  50 |     shoppingCartPage: async ({ page }, use) => {
  51 |         await use(new ShoppingCartPage(page));
  52 |     },
  53 | });
  54 | 
  55 | export { expect } from '@playwright/test';
  56 | 
```