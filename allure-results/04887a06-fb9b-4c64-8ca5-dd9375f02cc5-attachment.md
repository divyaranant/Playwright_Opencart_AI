# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\customer-account-flows.spec.ts >> 4. Logout flow @master @regression @web
- Location: tests\web\customer-account-flows.spec.ts:56:1

# Error details

```
Error: Logout should return to the homepage

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f25e1]:
  - navigation [ref=f25e2]:
    - generic [ref=f25e3]:
      - button "$ Currency " [ref=f25e7] [cursor=pointer]:
        - strong [ref=f25e8]: $
        - text: Currency
        - generic [ref=f25e9]: 
      - list [ref=f25e11]:
        - listitem [ref=f25e12]:
          - link "" [ref=f25e13] [cursor=pointer]:
            - /url: index.php?route=information/contact
          - text: "123456789"
        - listitem [ref=f25e15]:
          - link " My Account" [ref=f25e16] [cursor=pointer]:
            - /url: index.php?route=account/account
            - generic [ref=f25e17]: 
            - text: My Account
        - listitem [ref=f25e19]:
          - link " Wish List (0)" [ref=f25e20] [cursor=pointer]:
            - /url: index.php?route=account/wishlist
            - generic [ref=f25e21]: 
            - text: Wish List (0)
        - listitem [ref=f25e22]:
          - link " Shopping Cart" [ref=f25e23] [cursor=pointer]:
            - /url: index.php?route=checkout/cart
            - generic [ref=f25e24]: 
            - text: Shopping Cart
        - listitem [ref=f25e25]:
          - link " Checkout" [ref=f25e26] [cursor=pointer]:
            - /url: index.php?route=checkout/checkout
            - generic [ref=f25e27]: 
            - text: Checkout
  - banner [ref=f25e28]:
    - generic [ref=f25e30]:
      - link [ref=f25e33] [cursor=pointer]:
        - /url: index.php?route=common/home
        - img "TheTestingAcademy eCommerce" [ref=f25e34]
      - generic [ref=f25e36]:
        - textbox "Search" [ref=f25e37]
        - button "" [ref=f25e39] [cursor=pointer]
      - button " 0 item(s) - $0.00" [ref=f25e43] [cursor=pointer]:
        - generic [ref=f25e44]: 
        - text: 0 item(s) - $0.00
  - navigation [ref=f25e46]:
    - generic: 
    - list [ref=f25e48]:
      - listitem [ref=f25e49]:
        - link "Desktops" [ref=f25e50] [cursor=pointer]:
          - /url: index.php?route=product/category&path=20
      - listitem [ref=f25e51]:
        - link "Laptops & Notebooks" [ref=f25e52] [cursor=pointer]:
          - /url: index.php?route=product/category&path=18
      - listitem [ref=f25e53]:
        - link "Components" [ref=f25e54] [cursor=pointer]:
          - /url: index.php?route=product/category&path=25
      - listitem [ref=f25e55]:
        - link "Tablets" [ref=f25e56] [cursor=pointer]:
          - /url: index.php?route=product/category&path=57
      - listitem [ref=f25e57]:
        - link "Software" [ref=f25e58] [cursor=pointer]:
          - /url: index.php?route=product/category&path=17
      - listitem [ref=f25e59]:
        - link "Phones & PDAs" [ref=f25e60] [cursor=pointer]:
          - /url: index.php?route=product/category&path=24
      - listitem [ref=f25e61]:
        - link "Cameras" [ref=f25e62] [cursor=pointer]:
          - /url: index.php?route=product/category&path=33
      - listitem [ref=f25e63]:
        - link "MP3 Players" [ref=f25e64] [cursor=pointer]:
          - /url: index.php?route=product/category&path=34
  - generic [ref=f25e67]:
    - generic [ref=f25e68]:
      - generic [ref=f25e70]:
        - img "MacBookAir" [ref=f25e72]
        - link [ref=f25e74] [cursor=pointer]:
          - /url: index.php?route=product/product&path=57&product_id=49
          - img "iPhone 6" [ref=f25e75]
        - img "MacBookAir" [ref=f25e77]
        - link [ref=f25e79] [cursor=pointer]:
          - /url: index.php?route=product/product&path=57&product_id=49
          - img "iPhone 6" [ref=f25e80]
      - generic [ref=f25e81]:
        - generic [ref=f25e82] [cursor=pointer]
        - generic [ref=f25e83] [cursor=pointer]
      - generic:
        - generic [ref=f25e84] [cursor=pointer]: 
        - generic [ref=f25e85] [cursor=pointer]: 
    - heading "Featured" [level=3] [ref=f25e86]
    - generic [ref=f25e87]:
      - generic [ref=f25e89]:
        - link [ref=f25e91] [cursor=pointer]:
          - /url: index.php?route=product/product&product_id=43
          - img "MacBook" [ref=f25e92]
        - generic [ref=f25e93]:
          - heading [level=4] [ref=f25e94]:
            - link "MacBook" [ref=f25e95] [cursor=pointer]:
              - /url: index.php?route=product/product&product_id=43
          - paragraph [ref=f25e96]: Intel Core 2 Duo processor Powered by an Intel Core 2 Duo processor at speeds up to 2.1..
          - paragraph [ref=f25e97]:
            - text: $602.00
            - generic [ref=f25e98]: "Ex Tax: $500.00"
        - generic [ref=f25e99]:
          - button " Add to Cart" [ref=f25e100] [cursor=pointer]:
            - generic [ref=f25e101]: 
            - text: Add to Cart
          - button "" [ref=f25e102] [cursor=pointer]
          - button "" [ref=f25e104] [cursor=pointer]
      - generic [ref=f25e107]:
        - link [ref=f25e109] [cursor=pointer]:
          - /url: index.php?route=product/product&product_id=40
          - img "iPhone" [ref=f25e110]
        - generic [ref=f25e111]:
          - heading [level=4] [ref=f25e112]:
            - link "iPhone" [ref=f25e113] [cursor=pointer]:
              - /url: index.php?route=product/product&product_id=40
          - paragraph [ref=f25e114]: iPhone is a revolutionary new mobile phone that allows you to make a call by simply tapping a nam..
          - paragraph [ref=f25e115]:
            - text: $123.20
            - generic [ref=f25e116]: "Ex Tax: $101.00"
        - generic [ref=f25e117]:
          - button " Add to Cart" [ref=f25e118] [cursor=pointer]:
            - generic [ref=f25e119]: 
            - text: Add to Cart
          - button "" [ref=f25e120] [cursor=pointer]
          - button "" [ref=f25e122] [cursor=pointer]
      - generic [ref=f25e125]:
        - link [ref=f25e127] [cursor=pointer]:
          - /url: index.php?route=product/product&product_id=42
          - img "Apple Cinema 30\"" [ref=f25e128]
        - generic [ref=f25e129]:
          - heading [level=4] [ref=f25e130]:
            - link "Apple Cinema 30\"" [ref=f25e131] [cursor=pointer]:
              - /url: index.php?route=product/product&product_id=42
          - paragraph [ref=f25e132]: The 30-inch Apple Cinema HD Display delivers an amazing 2560 x 1600 pixel resolution. Designed sp..
          - paragraph [ref=f25e133]:
            - text: $110.00 $122.00
            - generic [ref=f25e134]: "Ex Tax: $90.00"
        - generic [ref=f25e135]:
          - button " Add to Cart" [ref=f25e136] [cursor=pointer]:
            - generic [ref=f25e137]: 
            - text: Add to Cart
          - button "" [ref=f25e138] [cursor=pointer]
          - button "" [ref=f25e140] [cursor=pointer]
      - generic [ref=f25e143]:
        - link [ref=f25e145] [cursor=pointer]:
          - /url: index.php?route=product/product&product_id=30
          - img "Canon EOS 5D" [ref=f25e146]
        - generic [ref=f25e147]:
          - heading [level=4] [ref=f25e148]:
            - link "Canon EOS 5D" [ref=f25e149] [cursor=pointer]:
              - /url: index.php?route=product/product&product_id=30
          - paragraph [ref=f25e150]: Canon's press material for the EOS 5D states that it 'defines (a) new D-SLR category', while we'r..
          - paragraph [ref=f25e151]:
            - text: $98.00 $122.00
            - generic [ref=f25e152]: "Ex Tax: $80.00"
        - generic [ref=f25e153]:
          - button " Add to Cart" [ref=f25e154] [cursor=pointer]:
            - generic [ref=f25e155]: 
            - text: Add to Cart
          - button "" [ref=f25e156] [cursor=pointer]
          - button "" [ref=f25e158] [cursor=pointer]
    - generic [ref=f25e160]:
      - generic [ref=f25e162]:
        - img "NFL" [ref=f25e164]
        - img "RedBull" [ref=f25e166]
        - img "Sony" [ref=f25e168]
        - img "Starbucks" [ref=f25e170]
        - img "Nintendo" [ref=f25e172]
        - img "Harley Davidson" [ref=f25e174]
        - img "Dell" [ref=f25e176]
        - img "Disney" [ref=f25e178]
        - img "Coca Cola" [ref=f25e180]
        - img "Burger King" [ref=f25e182]
        - img "Canon" [ref=f25e184]
        - img "NFL" [ref=f25e186]
        - img "RedBull" [ref=f25e188]
        - img "Sony" [ref=f25e190]
        - img "Starbucks" [ref=f25e192]
        - img "Nintendo" [ref=f25e194]
        - img "Harley Davidson" [ref=f25e196]
        - img "Dell" [ref=f25e198]
        - img "Disney" [ref=f25e200]
        - img "Coca Cola" [ref=f25e202]
        - img "Burger King" [ref=f25e204]
      - generic [ref=f25e205]:
        - generic [ref=f25e206] [cursor=pointer]
        - generic [ref=f25e207] [cursor=pointer]
        - generic [ref=f25e208] [cursor=pointer]
        - generic [ref=f25e209] [cursor=pointer]
        - generic [ref=f25e210] [cursor=pointer]
        - generic [ref=f25e211] [cursor=pointer]
        - generic [ref=f25e212] [cursor=pointer]
        - generic [ref=f25e213] [cursor=pointer]
        - generic [ref=f25e214] [cursor=pointer]
        - generic [ref=f25e215] [cursor=pointer]
        - generic [ref=f25e216] [cursor=pointer]
      - generic:
        - generic [ref=f25e217] [cursor=pointer]: 
        - generic [ref=f25e218] [cursor=pointer]: 
  - contentinfo [ref=f25e219]:
    - generic [ref=f25e220]:
      - generic [ref=f25e221]:
        - generic [ref=f25e222]:
          - heading "Information" [level=5] [ref=f25e223]
          - list [ref=f25e224]:
            - listitem [ref=f25e225]:
              - link "About Us" [ref=f25e226] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=4
            - listitem [ref=f25e227]:
              - link "Delivery Information" [ref=f25e228] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=6
            - listitem [ref=f25e229]:
              - link "Privacy Policy" [ref=f25e230] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=3
            - listitem [ref=f25e231]:
              - link "Terms & Conditions" [ref=f25e232] [cursor=pointer]:
                - /url: index.php?route=information/information&information_id=5
        - generic [ref=f25e233]:
          - heading "Customer Service" [level=5] [ref=f25e234]
          - list [ref=f25e235]:
            - listitem [ref=f25e236]:
              - link "Contact Us" [ref=f25e237] [cursor=pointer]:
                - /url: index.php?route=information/contact
            - listitem [ref=f25e238]:
              - link "Returns" [ref=f25e239] [cursor=pointer]:
                - /url: index.php?route=account/return/add
            - listitem [ref=f25e240]:
              - link "Site Map" [ref=f25e241] [cursor=pointer]:
                - /url: index.php?route=information/sitemap
        - generic [ref=f25e242]:
          - heading "Extras" [level=5] [ref=f25e243]
          - list [ref=f25e244]:
            - listitem [ref=f25e245]:
              - link "Brands" [ref=f25e246] [cursor=pointer]:
                - /url: index.php?route=product/manufacturer
            - listitem [ref=f25e247]:
              - link "Gift Certificates" [ref=f25e248] [cursor=pointer]:
                - /url: index.php?route=account/voucher
            - listitem [ref=f25e249]:
              - link "Affiliate" [ref=f25e250] [cursor=pointer]:
                - /url: index.php?route=affiliate/login
            - listitem [ref=f25e251]:
              - link "Specials" [ref=f25e252] [cursor=pointer]:
                - /url: index.php?route=product/special
        - generic [ref=f25e253]:
          - heading "My Account" [level=5] [ref=f25e254]
          - list [ref=f25e255]:
            - listitem [ref=f25e256]:
              - link "My Account" [ref=f25e257] [cursor=pointer]:
                - /url: index.php?route=account/account
            - listitem [ref=f25e258]:
              - link "Order History" [ref=f25e259] [cursor=pointer]:
                - /url: index.php?route=account/order
            - listitem [ref=f25e260]:
              - link "Wish List" [ref=f25e261] [cursor=pointer]:
                - /url: index.php?route=account/wishlist
            - listitem [ref=f25e262]:
              - link "Newsletter" [ref=f25e263] [cursor=pointer]:
                - /url: index.php?route=account/newsletter
      - separator [ref=f25e264]
      - paragraph [ref=f25e265]:
        - text: Powered By
        - link "OpenCart" [ref=f25e266] [cursor=pointer]:
          - /url: http://www.opencart.com/
        - text: TheTestingAcademy eCommerce © 2026
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/pageFixtures';
  2  | import { RandomDataUtil } from '../../utils/dataGenerator';
  3  | import { Helper } from '../../utils/helper';
  4  | 
  5  | test('1. User registration flow @master @regression @web', async ({ homePage, accountPage }) => {
  6  |     const customer = {
  7  |         firstName: RandomDataUtil.getFirstName(),
  8  |         lastName: RandomDataUtil.getLastName(),
  9  |         email: `playwright${Date.now()}${RandomDataUtil.getNumber()}@example.com`,
  10 |         telephone: '1234567890',
  11 |         password: RandomDataUtil.getPassword(12),
  12 |     };
  13 | 
  14 |     await test.step('1) Open the registration page', async () => {
  15 |         const registrationPage = await homePage.openRegistration();
  16 |         expect(await registrationPage.isRegistrationPageVisible(), 'Registration page should be displayed').toBeTruthy();
  17 | 
  18 |         await registrationPage.registerCustomer(customer);
  19 |         expect(await registrationPage.isRegistrationSuccessVisible(), 'Registration confirmation should be displayed')
  20 |             .toBeTruthy();
  21 |     });
  22 | 
  23 |     await test.step('2) Verify the new account is available', async () => {
  24 |         await accountPage.continueAfterRegistration();
  25 |         expect(await accountPage.isAccountPageVisible(), 'New customer should reach the My Account page').toBeTruthy();
  26 |     });
  27 | });
  28 | 
  29 | test('2. Valid login flow @master @sanity @web', async ({ homePage, accountPage }) => {
  30 |     const { email, password } = Helper.getLoginDetails();
  31 | 
  32 |     await test.step('1) Open the login page and authenticate', async () => {
  33 |         const loginPage = await homePage.openLogin();
  34 |         expect(await loginPage.isLoginPageVisible(), 'Returning-customer login form should be displayed').toBeTruthy();
  35 | 
  36 |         await loginPage.login(email, password);
  37 |         expect(await accountPage.isAccountPageVisible(), 'Valid credentials should open My Account').toBeTruthy();
  38 |     });
  39 | });
  40 | 
  41 | test('3. Invalid login flow @master @regression @web', async ({ homePage, accountPage }) => {
  42 |     await test.step('1) Submit invalid customer credentials', async () => {
  43 |         const loginPage = await homePage.openLogin();
  44 |         await loginPage.login(
  45 |             `invalid-${Date.now()}@example.com`,
  46 |             RandomDataUtil.getPassword(),
  47 |         );
  48 | 
  49 |         expect(await loginPage.isAuthenticationWarningVisible(), 'OpenCart should show the invalid-login warning')
  50 |             .toBeTruthy();
  51 |         expect(await accountPage.isAccountPageVisible(), 'Invalid credentials must not open My Account')
  52 |             .toBeFalsy();
  53 |     });
  54 | });
  55 | 
  56 | test('4. Logout flow @master @regression @web', async ({ homePage, accountPage }) => {
  57 |     const customer = {
  58 |         firstName: RandomDataUtil.getFirstName(),
  59 |         lastName: RandomDataUtil.getLastName(),
  60 |         email: `playwright${Date.now()}${RandomDataUtil.getNumber()}@example.com`,
  61 |         telephone: '1234567890',
  62 |         password: RandomDataUtil.getPassword(12),
  63 |     };
  64 | 
  65 |     await test.step('1) Create a valid customer and verify authentication', async () => {
  66 |         const registrationPage = await homePage.openRegistration();
  67 |         await registrationPage.registerCustomer(customer);
  68 |         expect(await registrationPage.isRegistrationSuccessVisible(), 'Customer registration should succeed').toBeTruthy();
  69 |         await accountPage.continueAfterRegistration();
  70 |         expect(await accountPage.isAccountPageVisible(), 'New customer should be authenticated').toBeTruthy();
  71 |     });
  72 | 
  73 |     await test.step('2) Log out and re-authenticate with the created account', async () => {
  74 |         await accountPage.logout();
  75 |         expect(await accountPage.isLogoutConfirmationVisible(), 'Logout confirmation should be displayed').toBeTruthy();
  76 |         await accountPage.continueAfterLogout();
  77 | 
  78 |         const loginPage = await homePage.openLogin();
  79 |         await loginPage.login(customer.email, customer.password);
  80 |         expect(await accountPage.isAccountPageVisible(), 'Created customer credentials should authenticate').toBeTruthy();
  81 |     });
  82 | 
  83 |     await test.step('3) Log out and verify guest account options', async () => {
  84 |         await accountPage.logout();
  85 |         expect(await accountPage.isLogoutConfirmationVisible(), 'Logout confirmation should be displayed').toBeTruthy();
  86 |         await accountPage.continueAfterLogout();
> 87 |         expect(await homePage.isHomePageVisible(), 'Logout should return to the homepage').toBeTruthy();
     |                                                                                            ^ Error: Logout should return to the homepage
  88 |         expect(await homePage.isCustomerLoggedOut(), 'Guest menu should not expose authenticated account options')
  89 |             .toBeTruthy();
  90 |     });
  91 | });
```