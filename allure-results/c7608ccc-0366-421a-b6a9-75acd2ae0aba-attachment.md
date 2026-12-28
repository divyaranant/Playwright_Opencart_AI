# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> 8. Data-driven login - Invalid login row 6 @master @regression @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:18:5

# Error details

```
Error: Expected failed login should show the OpenCart warning

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f49e1]:
  - navigation [ref=f49e2]:
    - generic [ref=f49e3]:
      - button "$ Currency " [ref=f49e7] [cursor=pointer]:
        - strong [ref=f49e8]: $
        - text: Currency
        - generic [ref=f49e9]: 
      - list [ref=f49e11]:
        - listitem [ref=f49e12]:
          - link "" [ref=f49e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f49e15]:
          - link " My Account" [ref=f49e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f49e17]: 
            - text: My Account
        - listitem [ref=f49e19]:
          - link " Wish List (0)" [ref=f49e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f49e21]: 
            - text: Wish List (0)
        - listitem [ref=f49e22]:
          - link " Shopping Cart" [ref=f49e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f49e24]: 
            - text: Shopping Cart
        - listitem [ref=f49e25]:
          - link " Checkout" [ref=f49e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f49e27]: 
            - text: Checkout
  - banner [ref=f49e28]:
    - generic [ref=f49e30]:
      - link [ref=f49e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f49e34]
      - generic [ref=f49e36]:
        - textbox "Search" [ref=f49e37]
        - button "" [ref=f49e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f49e43] [cursor=pointer]:
        - generic [ref=f49e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f49e46]:
    - generic: 
    - list [ref=f49e48]:
      - listitem [ref=f49e49]:
        - link "Desktops" [ref=f49e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f49e51]:
        - link "Laptops & Notebooks" [ref=f49e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f49e53]:
        - link "Components" [ref=f49e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f49e55]:
        - link "Tablets" [ref=f49e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f49e57]:
        - link "Software" [ref=f49e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f49e59]:
        - link "Phones & PDAs" [ref=f49e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f49e61]:
        - link "Cameras" [ref=f49e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f49e63]:
        - link "MP3 Players" [ref=f49e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f49e65]:
    - list [ref=f49e66]:
      - listitem [ref=f49e67]:
        - link "" [ref=f49e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f49e70]:
        - link "Account" [ref=f49e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f49e72]:
        - link "Login" [ref=f49e73] [cursor=pointer]:
          - /url: index.php?route=account/login
    - generic [ref=f49e74]:
      - generic [ref=f49e75]: 
      - text: "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
    - generic [ref=f49e76]:
      - generic [ref=f49e78]:
        - generic [ref=f49e80]:
          - heading "New Customer" [level=2] [ref=f49e81]
          - paragraph [ref=f49e82]:
            - strong [ref=f49e83]: Register Account
          - paragraph [ref=f49e84]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=f49e85] [cursor=pointer]:
            - /url: index.php?route=account/register
        - generic [ref=f49e87]:
          - heading "Returning Customer" [level=2] [ref=f49e88]
          - paragraph [ref=f49e89]:
            - strong [ref=f49e90]: I am a returning customer
          - generic [ref=f49e91]:
            - generic [ref=f49e92]:
              - generic [ref=f49e93]: E-Mail Address
              - textbox "E-Mail Address" [ref=f49e94]: abcxyz@xyz.com
            - generic [ref=f49e95]:
              - generic [ref=f49e96]: Password
              - textbox "Password" [ref=f49e97]
              - link "Forgotten Password" [ref=f49e98] [cursor=pointer]:
                - /url: index.php?route=account/forgotten
            - button "Login" [ref=f49e99] [cursor=pointer]
      - complementary [ref=f49e100]:
        - generic [ref=f49e101]:
          - link "Login" [ref=f49e102] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f49e103] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f49e104] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f49e105] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f49e106] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f49e107] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f49e108] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f49e109] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f49e110] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f49e111] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f49e112] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f49e113] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f49e114] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f49e115]:
    - generic [ref=f49e116]:
      - generic [ref=f49e117]:
        - generic [ref=f49e118]:
          - heading "Information" [level=5] [ref=f49e119]
          - list [ref=f49e120]:
            - listitem [ref=f49e121]:
              - link "About Us" [ref=f49e122] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f49e123]:
              - link "Delivery Information" [ref=f49e124] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f49e125]:
              - link "Privacy Policy" [ref=f49e126] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f49e127]:
              - link "Terms & Conditions" [ref=f49e128] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f49e129]:
          - heading "Customer Service" [level=5] [ref=f49e130]
          - list [ref=f49e131]:
            - listitem [ref=f49e132]:
              - link "Contact Us" [ref=f49e133] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f49e134]:
              - link "Returns" [ref=f49e135] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f49e136]:
              - link "Site Map" [ref=f49e137] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f49e138]:
          - heading "Extras" [level=5] [ref=f49e139]
          - list [ref=f49e140]:
            - listitem [ref=f49e141]:
              - link "Brands" [ref=f49e142] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f49e143]:
              - link "Gift Certificates" [ref=f49e144] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f49e145]:
              - link "Affiliate" [ref=f49e146] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f49e147]:
              - link "Specials" [ref=f49e148] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f49e149]:
          - heading "My Account" [level=5] [ref=f49e150]
          - list [ref=f49e151]:
            - listitem [ref=f49e152]:
              - link "My Account" [ref=f49e153] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f49e154]:
              - link "Order History" [ref=f49e155] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f49e156]:
              - link "Wish List" [ref=f49e157] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f49e158]:
              - link "Newsletter" [ref=f49e159] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f49e160]
      - paragraph [ref=f49e161]:
        - text: Powered By
        - link "OpenCart" [ref=f49e162] [cursor=pointer]:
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
  31 |                     .toBeTruthy();
  32 |             } else {
  33 |                 expect(await loginPage.isAuthenticationWarningVisible(), 'Expected failed login should show the OpenCart warning')
> 34 |                     .toBeTruthy();
     |                      ^ Error: Expected failed login should show the OpenCart warning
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