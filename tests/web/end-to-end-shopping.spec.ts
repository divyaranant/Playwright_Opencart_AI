/**
 * Test Case: End-to-end customer shopping journey
 *
 * Tags: @master @sanity @regression @end-to-end @web
 *
 * Steps:
 * 1) Register a unique customer
 * 2) Logout and re-login
 * 3) Search for and add MacBook
 * 4) Validate the shopping cart
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('End-to-end shopping flow @master @sanity @regression @end-to-end @web', async ({ homePage, accountPage }) => {
    const firstName = RandomDataUtil.getFirstName();
    const lastName = RandomDataUtil.getLastName();
    const email = `playwright${Date.now()}${RandomDataUtil.getNumber()}@example.com`;
    const telephone = '1234567890';
    const password = RandomDataUtil.getPassword(10);
    const product = Helper.getProductDetails();

    await test.step('1) Register a new customer', async () => {
        const registrationPage = await homePage.openRegistration();
        expect(await registrationPage.isRegistrationPageVisible()).toBeTruthy();

        await registrationPage.registerCustomer({
            firstName,
            lastName,
            email,
            telephone,
            password,
        });

        expect(await registrationPage.isRegistrationSuccessVisible()).toBeTruthy();
    });

    await test.step('2) Continue to the account, logout, and re-login', async () => {
        await accountPage.continueAfterRegistration();
        expect(await accountPage.isAccountPageVisible()).toBeTruthy();

        await accountPage.logout();
        expect(await accountPage.isLogoutConfirmationVisible()).toBeTruthy();

        await accountPage.continueAfterLogout();
        const loginPage = await homePage.openLogin();
        await loginPage.login(email, password);
        expect(await accountPage.isAccountPageVisible()).toBeTruthy();
    });

    await test.step('3) Search for and open the MacBook product', async () => {
        const searchResultsPage = await homePage.searchForProduct(product.productName);
        expect(await searchResultsPage.isSearchResultsPageVisible(product.productName)).toBeTruthy();

        const productPage = await searchResultsPage.openProduct(product.productName);
        expect(await productPage.isProductPageVisible(product.productName)).toBeTruthy();

        await productPage.addToCart(product.productQuantity);
        const shoppingCartPage = await productPage.openShoppingCart();

        await test.step('4) Validate the shopping cart', async () => {
            expect(await shoppingCartPage.isProductInCart(product.productName)).toBeTruthy();
            expect(await shoppingCartPage.getQuantity()).toBe(product.productQuantity);
            expect(await shoppingCartPage.getUnitPrice()).toBe(product.totalPrice);
            expect(await shoppingCartPage.getCartTotal()).toBe(product.totalPrice);
        });
    });

    console.log('✅ End-to-end shopping flow completed successfully');
});
