# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> 8. Data-driven login - Valid login account 3 row 3 @master @regression @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:18:5

# Error details

```
Error: Expected valid login should open My Account

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f37e1]:
  - navigation [ref=f37e2]:
    - generic [ref=f37e3]:
      - button "$ Currency " [ref=f37e7] [cursor=pointer]:
        - strong [ref=f37e8]: $
        - text: Currency
        - generic [ref=f37e9]: 
      - list [ref=f37e11]:
        - listitem [ref=f37e12]:
          - link "" [ref=f37e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f37e15]:
          - link " My Account" [ref=f37e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f37e17]: 
            - text: My Account
        - listitem [ref=f37e19]:
          - link " Wish List (0)" [ref=f37e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f37e21]: 
            - text: Wish List (0)
        - listitem [ref=f37e22]:
          - link " Shopping Cart" [ref=f37e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f37e24]: 
            - text: Shopping Cart
        - listitem [ref=f37e25]:
          - link " Checkout" [ref=f37e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f37e27]: 
            - text: Checkout
  - banner [ref=f37e28]:
    - generic [ref=f37e30]:
      - link [ref=f37e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f37e34]
      - generic [ref=f37e36]:
        - textbox "Search" [ref=f37e37]
        - button "" [ref=f37e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f37e43] [cursor=pointer]:
        - generic [ref=f37e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f37e46]:
    - generic: 
    - list [ref=f37e48]:
      - listitem [ref=f37e49]:
        - link "Desktops" [ref=f37e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f37e51]:
        - link "Laptops & Notebooks" [ref=f37e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f37e53]:
        - link "Components" [ref=f37e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f37e55]:
        - link "Tablets" [ref=f37e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f37e57]:
        - link "Software" [ref=f37e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f37e59]:
        - link "Phones & PDAs" [ref=f37e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f37e61]:
        - link "Cameras" [ref=f37e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f37e63]:
        - link "MP3 Players" [ref=f37e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f37e65]:
    - list [ref=f37e66]:
      - listitem [ref=f37e67]:
        - link "" [ref=f37e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f37e70]:
        - link "Account" [ref=f37e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f37e72]:
        - link "Login" [ref=f37e73] [cursor=pointer]:
          - /url: index.php?route=account/login
    - generic [ref=f37e74]:
      - generic [ref=f37e75]: 
      - text: "Warning: No match for E-Mail Address and/or Password."
    - generic [ref=f37e76]:
      - generic [ref=f37e78]:
        - generic [ref=f37e80]:
          - heading "New Customer" [level=2] [ref=f37e81]
          - paragraph [ref=f37e82]:
            - strong [ref=f37e83]: Register Account
          - paragraph [ref=f37e84]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=f37e85] [cursor=pointer]:
            - /url: index.php?route=account/register
        - generic [ref=f37e87]:
          - heading "Returning Customer" [level=2] [ref=f37e88]
          - paragraph [ref=f37e89]:
            - strong [ref=f37e90]: I am a returning customer
          - generic [ref=f37e91]:
            - generic [ref=f37e92]:
              - generic [ref=f37e93]: E-Mail Address
              - textbox "E-Mail Address" [ref=f37e94]: opencart.valid.20261224.03@example.com
            - generic [ref=f37e95]:
              - generic [ref=f37e96]: Password
              - textbox "Password" [ref=f37e97]: StoreLogin2026Three!
              - link "Forgotten Password" [ref=f37e98] [cursor=pointer]:
                - /url: index.php?route=account/forgotten
            - button "Login" [ref=f37e99] [cursor=pointer]
      - complementary [ref=f37e100]:
        - generic [ref=f37e101]:
          - link "Login" [ref=f37e102] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f37e103] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f37e104] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f37e105] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f37e106] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f37e107] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f37e108] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f37e109] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f37e110] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f37e111] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f37e112] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f37e113] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f37e114] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f37e115]:
    - generic [ref=f37e116]:
      - generic [ref=f37e117]:
        - generic [ref=f37e118]:
          - heading "Information" [level=5] [ref=f37e119]
          - list [ref=f37e120]:
            - listitem [ref=f37e121]:
              - link "About Us" [ref=f37e122] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f37e123]:
              - link "Delivery Information" [ref=f37e124] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f37e125]:
              - link "Privacy Policy" [ref=f37e126] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f37e127]:
              - link "Terms & Conditions" [ref=f37e128] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f37e129]:
          - heading "Customer Service" [level=5] [ref=f37e130]
          - list [ref=f37e131]:
            - listitem [ref=f37e132]:
              - link "Contact Us" [ref=f37e133] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f37e134]:
              - link "Returns" [ref=f37e135] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f37e136]:
              - link "Site Map" [ref=f37e137] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f37e138]:
          - heading "Extras" [level=5] [ref=f37e139]
          - list [ref=f37e140]:
            - listitem [ref=f37e141]:
              - link "Brands" [ref=f37e142] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f37e143]:
              - link "Gift Certificates" [ref=f37e144] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f37e145]:
              - link "Affiliate" [ref=f37e146] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f37e147]:
              - link "Specials" [ref=f37e148] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f37e149]:
          - heading "My Account" [level=5] [ref=f37e150]
          - list [ref=f37e151]:
            - listitem [ref=f37e152]:
              - link "My Account" [ref=f37e153] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f37e154]:
              - link "Order History" [ref=f37e155] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f37e156]:
              - link "Wish List" [ref=f37e157] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f37e158]:
              - link "Newsletter" [ref=f37e159] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f37e160]
      - paragraph [ref=f37e161]:
        - text: Powered By
        - link "OpenCart" [ref=f37e162] [cursor=pointer]:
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