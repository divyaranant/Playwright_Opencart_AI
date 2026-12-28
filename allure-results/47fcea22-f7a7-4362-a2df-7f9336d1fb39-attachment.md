# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> 8. Data-driven login - Valid login account 1 row 1 @master @regression @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:18:5

# Error details

```
Error: Expected valid login should open My Account

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f29e1]:
  - navigation [ref=f29e2]:
    - generic [ref=f29e3]:
      - button "$ Currency " [ref=f29e7] [cursor=pointer]:
        - strong [ref=f29e8]: $
        - text: Currency
        - generic [ref=f29e9]: 
      - list [ref=f29e11]:
        - listitem [ref=f29e12]:
          - link "" [ref=f29e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f29e15]:
          - link " My Account" [ref=f29e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f29e17]: 
            - text: My Account
        - listitem [ref=f29e19]:
          - link " Wish List (0)" [ref=f29e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f29e21]: 
            - text: Wish List (0)
        - listitem [ref=f29e22]:
          - link " Shopping Cart" [ref=f29e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f29e24]: 
            - text: Shopping Cart
        - listitem [ref=f29e25]:
          - link " Checkout" [ref=f29e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f29e27]: 
            - text: Checkout
  - banner [ref=f29e28]:
    - generic [ref=f29e30]:
      - link [ref=f29e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f29e34]
      - generic [ref=f29e36]:
        - textbox "Search" [ref=f29e37]
        - button "" [ref=f29e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f29e43] [cursor=pointer]:
        - generic [ref=f29e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f29e46]:
    - generic: 
    - list [ref=f29e48]:
      - listitem [ref=f29e49]:
        - link "Desktops" [ref=f29e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f29e51]:
        - link "Laptops & Notebooks" [ref=f29e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f29e53]:
        - link "Components" [ref=f29e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f29e55]:
        - link "Tablets" [ref=f29e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f29e57]:
        - link "Software" [ref=f29e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f29e59]:
        - link "Phones & PDAs" [ref=f29e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f29e61]:
        - link "Cameras" [ref=f29e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f29e63]:
        - link "MP3 Players" [ref=f29e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f29e65]:
    - list [ref=f29e66]:
      - listitem [ref=f29e67]:
        - link "" [ref=f29e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f29e70]:
        - link "Account" [ref=f29e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f29e72]:
        - link "Login" [ref=f29e73] [cursor=pointer]:
          - /url: index.php?route=account/login
    - generic [ref=f29e74]:
      - generic [ref=f29e75]: 
      - text: "Warning: No match for E-Mail Address and/or Password."
    - generic [ref=f29e76]:
      - generic [ref=f29e78]:
        - generic [ref=f29e80]:
          - heading "New Customer" [level=2] [ref=f29e81]
          - paragraph [ref=f29e82]:
            - strong [ref=f29e83]: Register Account
          - paragraph [ref=f29e84]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=f29e85] [cursor=pointer]:
            - /url: index.php?route=account/register
        - generic [ref=f29e87]:
          - heading "Returning Customer" [level=2] [ref=f29e88]
          - paragraph [ref=f29e89]:
            - strong [ref=f29e90]: I am a returning customer
          - generic [ref=f29e91]:
            - generic [ref=f29e92]:
              - generic [ref=f29e93]: E-Mail Address
              - textbox "E-Mail Address" [ref=f29e94]: opencart.valid.20261224.01@example.com
            - generic [ref=f29e95]:
              - generic [ref=f29e96]: Password
              - textbox "Password" [ref=f29e97]: StoreLogin2026One!
              - link "Forgotten Password" [ref=f29e98] [cursor=pointer]:
                - /url: index.php?route=account/forgotten
            - button "Login" [ref=f29e99] [cursor=pointer]
      - complementary [ref=f29e100]:
        - generic [ref=f29e101]:
          - link "Login" [ref=f29e102] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f29e103] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f29e104] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f29e105] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f29e106] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f29e107] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f29e108] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f29e109] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f29e110] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f29e111] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f29e112] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f29e113] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f29e114] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f29e115]:
    - generic [ref=f29e116]:
      - generic [ref=f29e117]:
        - generic [ref=f29e118]:
          - heading "Information" [level=5] [ref=f29e119]
          - list [ref=f29e120]:
            - listitem [ref=f29e121]:
              - link "About Us" [ref=f29e122] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f29e123]:
              - link "Delivery Information" [ref=f29e124] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f29e125]:
              - link "Privacy Policy" [ref=f29e126] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f29e127]:
              - link "Terms & Conditions" [ref=f29e128] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f29e129]:
          - heading "Customer Service" [level=5] [ref=f29e130]
          - list [ref=f29e131]:
            - listitem [ref=f29e132]:
              - link "Contact Us" [ref=f29e133] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f29e134]:
              - link "Returns" [ref=f29e135] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f29e136]:
              - link "Site Map" [ref=f29e137] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f29e138]:
          - heading "Extras" [level=5] [ref=f29e139]
          - list [ref=f29e140]:
            - listitem [ref=f29e141]:
              - link "Brands" [ref=f29e142] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f29e143]:
              - link "Gift Certificates" [ref=f29e144] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f29e145]:
              - link "Affiliate" [ref=f29e146] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f29e147]:
              - link "Specials" [ref=f29e148] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f29e149]:
          - heading "My Account" [level=5] [ref=f29e150]
          - list [ref=f29e151]:
            - listitem [ref=f29e152]:
              - link "My Account" [ref=f29e153] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f29e154]:
              - link "Order History" [ref=f29e155] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f29e156]:
              - link "Wish List" [ref=f29e157] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f29e158]:
              - link "Newsletter" [ref=f29e159] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f29e160]
      - paragraph [ref=f29e161]:
        - text: Powered By
        - link "OpenCart" [ref=f29e162] [cursor=pointer]:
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