# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\data-driven-login.spec.ts >> 8. Data-driven login - Invalid login row 7 @master @regression @datadriven @web
- Location: tests\web\data-driven-login.spec.ts:18:5

# Error details

```
Error: Expected failed login should show the OpenCart warning

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f53e1]:
  - navigation [ref=f53e2]:
    - generic [ref=f53e3]:
      - button "$ Currency " [ref=f53e7] [cursor=pointer]:
        - strong [ref=f53e8]: $
        - text: Currency
        - generic [ref=f53e9]: 
      - list [ref=f53e11]:
        - listitem [ref=f53e12]:
          - link "" [ref=f53e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f53e15]:
          - link " My Account" [ref=f53e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f53e17]: 
            - text: My Account
        - listitem [ref=f53e19]:
          - link " Wish List (0)" [ref=f53e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f53e21]: 
            - text: Wish List (0)
        - listitem [ref=f53e22]:
          - link " Shopping Cart" [ref=f53e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f53e24]: 
            - text: Shopping Cart
        - listitem [ref=f53e25]:
          - link " Checkout" [ref=f53e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f53e27]: 
            - text: Checkout
  - banner [ref=f53e28]:
    - generic [ref=f53e30]:
      - link [ref=f53e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f53e34]
      - generic [ref=f53e36]:
        - textbox "Search" [ref=f53e37]
        - button "" [ref=f53e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f53e43] [cursor=pointer]:
        - generic [ref=f53e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f53e46]:
    - generic: 
    - list [ref=f53e48]:
      - listitem [ref=f53e49]:
        - link "Desktops" [ref=f53e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f53e51]:
        - link "Laptops & Notebooks" [ref=f53e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f53e53]:
        - link "Components" [ref=f53e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f53e55]:
        - link "Tablets" [ref=f53e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f53e57]:
        - link "Software" [ref=f53e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f53e59]:
        - link "Phones & PDAs" [ref=f53e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f53e61]:
        - link "Cameras" [ref=f53e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f53e63]:
        - link "MP3 Players" [ref=f53e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f53e65]:
    - list [ref=f53e66]:
      - listitem [ref=f53e67]:
        - link "" [ref=f53e68] [cursor=pointer]:
          - /url: index.php?route=common/home
      - listitem [ref=f53e70]:
        - link "Account" [ref=f53e71] [cursor=pointer]:
          - /url: index.php?route=account/account
      - listitem [ref=f53e72]:
        - link "Login" [ref=f53e73] [cursor=pointer]:
          - /url: index.php?route=account/login
    - generic [ref=f53e74]:
      - generic [ref=f53e75]: 
      - text: "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
    - generic [ref=f53e76]:
      - generic [ref=f53e78]:
        - generic [ref=f53e80]:
          - heading "New Customer" [level=2] [ref=f53e81]
          - paragraph [ref=f53e82]:
            - strong [ref=f53e83]: Register Account
          - paragraph [ref=f53e84]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=f53e85] [cursor=pointer]:
            - /url: index.php?route=account/register
        - generic [ref=f53e87]:
          - heading "Returning Customer" [level=2] [ref=f53e88]
          - paragraph [ref=f53e89]:
            - strong [ref=f53e90]: I am a returning customer
          - generic [ref=f53e91]:
            - generic [ref=f53e92]:
              - generic [ref=f53e93]: E-Mail Address
              - textbox "E-Mail Address" [ref=f53e94]
            - generic [ref=f53e95]:
              - generic [ref=f53e96]: Password
              - textbox "Password" [ref=f53e97]
              - link "Forgotten Password" [ref=f53e98] [cursor=pointer]:
                - /url: index.php?route=account/forgotten
            - button "Login" [ref=f53e99] [cursor=pointer]
      - complementary [ref=f53e100]:
        - generic [ref=f53e101]:
          - link "Login" [ref=f53e102] [cursor=pointer]:
            - /url: index.php?route=account/login
          - link "Register" [ref=f53e103] [cursor=pointer]:
            - /url: index.php?route=account/register
          - link "Forgotten Password" [ref=f53e104] [cursor=pointer]:
            - /url: index.php?route=account/forgotten
          - link "My Account" [ref=f53e105] [cursor=pointer]:
            - /url: index.php?route=account/account
          - link "Address Book" [ref=f53e106] [cursor=pointer]:
            - /url: index.php?route=account/address
          - link "Wish List" [ref=f53e107] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
          - link "Order History" [ref=f53e108] [cursor=pointer]:
            - /url: index.php?route=account/order
          - link "Downloads" [ref=f53e109] [cursor=pointer]:
            - /url: index.php?route=account/download
          - link "Recurring payments" [ref=f53e110] [cursor=pointer]:
            - /url: index.php?route=account/recurring
          - link "Reward Points" [ref=f53e111] [cursor=pointer]:
            - /url: index.php?route=account/reward
          - link "Returns" [ref=f53e112] [cursor=pointer]:
            - /url: index.php?route=account/return
          - link "Transactions" [ref=f53e113] [cursor=pointer]:
            - /url: index.php?route=account/transaction
          - link "Newsletter" [ref=f53e114] [cursor=pointer]:
            - /url: index.php?route=account/newsletter
  - contentinfo [ref=f53e115]:
    - generic [ref=f53e116]:
      - generic [ref=f53e117]:
        - generic [ref=f53e118]:
          - heading "Information" [level=5] [ref=f53e119]
          - list [ref=f53e120]:
            - listitem [ref=f53e121]:
              - link "About Us" [ref=f53e122] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f53e123]:
              - link "Delivery Information" [ref=f53e124] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f53e125]:
              - link "Privacy Policy" [ref=f53e126] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f53e127]:
              - link "Terms & Conditions" [ref=f53e128] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f53e129]:
          - heading "Customer Service" [level=5] [ref=f53e130]
          - list [ref=f53e131]:
            - listitem [ref=f53e132]:
              - link "Contact Us" [ref=f53e133] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f53e134]:
              - link "Returns" [ref=f53e135] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f53e136]:
              - link "Site Map" [ref=f53e137] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f53e138]:
          - heading "Extras" [level=5] [ref=f53e139]
          - list [ref=f53e140]:
            - listitem [ref=f53e141]:
              - link "Brands" [ref=f53e142] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f53e143]:
              - link "Gift Certificates" [ref=f53e144] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f53e145]:
              - link "Affiliate" [ref=f53e146] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f53e147]:
              - link "Specials" [ref=f53e148] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f53e149]:
          - heading "My Account" [level=5] [ref=f53e150]
          - list [ref=f53e151]:
            - listitem [ref=f53e152]:
              - link "My Account" [ref=f53e153] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f53e154]:
              - link "Order History" [ref=f53e155] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f53e156]:
              - link "Wish List" [ref=f53e157] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f53e158]:
              - link "Newsletter" [ref=f53e159] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f53e160]
      - paragraph [ref=f53e161]:
        - text: Powered By
        - link "OpenCart" [ref=f53e162] [cursor=pointer]:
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