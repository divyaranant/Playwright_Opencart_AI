# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> 8. Data-driven login - Valid login account 2 row 2 @master @regression @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:18:5

# Error details

```
Error: Expected valid login should open My Account

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f33e1]:
  - navigation [ref=f33e2]:
    - generic [ref=f33e3]:
      - button "$ Currency " [ref=f33e7] [cursor=pointer]:
        - strong [ref=f33e8]: $
        - text: Currency
        - generic [ref=f33e9]: 
      - list [ref=f33e11]:
        - listitem [ref=f33e12]:
          - link "" [ref=f33e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f33e15]:
          - link " My Account" [ref=f33e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f33e17]: 
            - text: My Account
        - listitem [ref=f33e19]:
          - link " Wish List (0)" [ref=f33e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f33e21]: 
            - text: Wish List (0)
        - listitem [ref=f33e22]:
          - link " Shopping Cart" [ref=f33e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f33e24]: 
            - text: Shopping Cart
        - listitem [ref=f33e25]:
          - link " Checkout" [ref=f33e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f33e27]: 
            - text: Checkout
  - banner [ref=f33e28]:
    - generic [ref=f33e30]:
      - link [ref=f33e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f33e34]
      - generic [ref=f33e36]:
        - textbox "Search" [ref=f33e37]
        - button "" [ref=f33e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f33e43] [cursor=pointer]:
        - generic [ref=f33e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f33e46]:
    - generic: 
    - list [ref=f33e48]:
      - listitem [ref=f33e49]:
        - link "Desktops" [ref=f33e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f33e51]:
        - link "Laptops & Notebooks" [ref=f33e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f33e53]:
        - link "Components" [ref=f33e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f33e55]:
        - link "Tablets" [ref=f33e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f33e57]:
        - link "Software" [ref=f33e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f33e59]:
        - link "Phones & PDAs" [ref=f33e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f33e61]:
        - link "Cameras" [ref=f33e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f33e63]:
        - link "MP3 Players" [ref=f33e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f33e65]:
    - list [ref=f33e66]:
      - listitem [ref=f33e67]:
        - link "" [ref=f33e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f33e70]:
        - link "Account" [ref=f33e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f33e72]:
        - link "Login" [ref=f33e73] [cursor=pointer]:
          - /url: index.php?route=account/login
    - generic [ref=f33e74]:
      - generic [ref=f33e75]: 
      - text: "Warning: No match for E-Mail Address and/or Password."
    - generic [ref=f33e76]:
      - generic [ref=f33e78]:
        - generic [ref=f33e80]:
          - heading "New Customer" [level=2] [ref=f33e81]
          - paragraph [ref=f33e82]:
            - strong [ref=f33e83]: Register Account
          - paragraph [ref=f33e84]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=f33e85] [cursor=pointer]:
            - /url: index.php?route=account/register
        - generic [ref=f33e87]:
          - heading "Returning Customer" [level=2] [ref=f33e88]
          - paragraph [ref=f33e89]:
            - strong [ref=f33e90]: I am a returning customer
          - generic [ref=f33e91]:
            - generic [ref=f33e92]:
              - generic [ref=f33e93]: E-Mail Address
              - textbox "E-Mail Address" [ref=f33e94]: opencart.valid.20261224.02@example.com
            - generic [ref=f33e95]:
              - generic [ref=f33e96]: Password
              - textbox "Password" [ref=f33e97]: StoreLogin2026Two!
              - link "Forgotten Password" [ref=f33e98] [cursor=pointer]:
                - /url: index.php?route=account/forgotten
            - button "Login" [ref=f33e99] [cursor=pointer]
      - complementary [ref=f33e100]:
        - generic [ref=f33e101]:
          - link "Login" [ref=f33e102] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f33e103] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f33e104] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f33e105] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f33e106] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f33e107] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f33e108] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f33e109] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f33e110] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f33e111] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f33e112] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f33e113] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f33e114] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f33e115]:
    - generic [ref=f33e116]:
      - generic [ref=f33e117]:
        - generic [ref=f33e118]:
          - heading "Information" [level=5] [ref=f33e119]
          - list [ref=f33e120]:
            - listitem [ref=f33e121]:
              - link "About Us" [ref=f33e122] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f33e123]:
              - link "Delivery Information" [ref=f33e124] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f33e125]:
              - link "Privacy Policy" [ref=f33e126] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f33e127]:
              - link "Terms & Conditions" [ref=f33e128] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f33e129]:
          - heading "Customer Service" [level=5] [ref=f33e130]
          - list [ref=f33e131]:
            - listitem [ref=f33e132]:
              - link "Contact Us" [ref=f33e133] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f33e134]:
              - link "Returns" [ref=f33e135] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f33e136]:
              - link "Site Map" [ref=f33e137] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f33e138]:
          - heading "Extras" [level=5] [ref=f33e139]
          - list [ref=f33e140]:
            - listitem [ref=f33e141]:
              - link "Brands" [ref=f33e142] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f33e143]:
              - link "Gift Certificates" [ref=f33e144] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f33e145]:
              - link "Affiliate" [ref=f33e146] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f33e147]:
              - link "Specials" [ref=f33e148] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f33e149]:
          - heading "My Account" [level=5] [ref=f33e150]
          - list [ref=f33e151]:
            - listitem [ref=f33e152]:
              - link "My Account" [ref=f33e153] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f33e154]:
              - link "Order History" [ref=f33e155] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f33e156]:
              - link "Wish List" [ref=f33e157] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f33e158]:
              - link "Newsletter" [ref=f33e159] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f33e160]
      - paragraph [ref=f33e161]:
        - text: Powered By
        - link "OpenCart" [ref=f33e162] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: TheTestingAcademy eCommerce © 2026
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/pageFixtures';
  2  | import { DataProvider } from '../../utils/DataReader';
  3  | import { executeQuery } from '../../utils/dbClient';
  4  | 
  5  | interface LoginCase {
  6  |     testName?: string;
  7  |     TestName?: string;
  8  |     email?: string;
  9  |     password?: string;
  10 |     expected: 'success' | 'failure';
  11 | }
  12 | 
  13 | const loginCases = DataProvider.readJson('testdata/opencart_logindata.json') as LoginCase[];
  14 | 
  15 | for (const [index, loginCase] of loginCases.entries()) {
  16 |     const caseName = loginCase.testName || loginCase.TestName || `Login data row ${index + 1}`;
  17 | 
  18 |     test(`8. Data-driven login - ${caseName} row ${index + 1} @master @regression @datadriven @web`, async ({
  19 |         homePage,
  20 |         accountPage,
  21 |     }) => {
  22 |         const email = loginCase.email?.trim() ?? '';
  23 |         const password = loginCase.password?.trim() ?? '';
  24 | 
  25 |         try {
  26 |             const loginPage = await homePage.openLogin();
  27 |             await loginPage.login(email, password);
  28 | 
  29 |             if (loginCase.expected === 'success') {
  30 |                 expect(await accountPage.isAccountPageVisible(), 'Expected valid login should open My Account')
> 31 |                     .toBeTruthy();
     |                      ^ Error: Expected valid login should open My Account
  32 |             } else {
  33 |                 expect(await loginPage.isAuthenticationWarningVisible(), 'Expected failed login should show the OpenCart warning')
  34 |                     .toBeTruthy();
  35 |                 expect(await accountPage.isAccountPageVisible(), 'Failed login must not open My Account').toBeFalsy();
  36 |             }
  37 |         } finally {
  38 |             if (loginCase.expected === 'failure') {
  39 |                 await executeQuery('DELETE FROM oc_customer_login WHERE email = ?', [email]);
  40 |             }
  41 |         }
  42 |     });
  43 | }
```