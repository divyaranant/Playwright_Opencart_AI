import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('1. User registration flow @master @regression @web', async ({ homePage, accountPage }) => {
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `playwright${Date.now()}${RandomDataUtil.getNumber()}@example.com`,
        telephone: '1234567890',
        password: RandomDataUtil.getPassword(12),
    };

    await test.step('1) Open the registration page', async () => {
        const registrationPage = await homePage.openRegistration();
        expect(await registrationPage.isRegistrationPageVisible(), 'Registration page should be displayed').toBeTruthy();

        await registrationPage.registerCustomer(customer);
        expect(await registrationPage.isRegistrationSuccessVisible(), 'Registration confirmation should be displayed')
            .toBeTruthy();
    });

    await test.step('2) Verify the new account is available', async () => {
        await accountPage.continueAfterRegistration();
        expect(await accountPage.isAccountPageVisible(), 'New customer should reach the My Account page').toBeTruthy();
    });
});

test('2. Valid login flow @master @sanity @web', async ({ homePage, accountPage }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Open the login page and authenticate', async () => {
        const loginPage = await homePage.openLogin();
        expect(await loginPage.isLoginPageVisible(), 'Returning-customer login form should be displayed').toBeTruthy();

        await loginPage.login(email, password);
        expect(await accountPage.isAccountPageVisible(), 'Valid credentials should open My Account').toBeTruthy();
    });
});

test('3. Invalid login flow @master @regression @web', async ({ homePage, accountPage }) => {
    await test.step('1) Submit invalid customer credentials', async () => {
        const loginPage = await homePage.openLogin();
        await loginPage.login(
            `invalid-${Date.now()}@example.com`,
            RandomDataUtil.getPassword(),
        );

        expect(await loginPage.isAuthenticationWarningVisible(), 'OpenCart should show the invalid-login warning')
            .toBeTruthy();
        expect(await accountPage.isAccountPageVisible(), 'Invalid credentials must not open My Account')
            .toBeFalsy();
    });
});

test('4. Logout flow @master @regression @web', async ({ homePage, accountPage }) => {
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `playwright${Date.now()}${RandomDataUtil.getNumber()}@example.com`,
        telephone: '1234567890',
        password: RandomDataUtil.getPassword(12),
    };

    await test.step('1) Create a valid customer and verify authentication', async () => {
        const registrationPage = await homePage.openRegistration();
        await registrationPage.registerCustomer(customer);
        expect(await registrationPage.isRegistrationSuccessVisible(), 'Customer registration should succeed').toBeTruthy();
        await accountPage.continueAfterRegistration();
        expect(await accountPage.isAccountPageVisible(), 'New customer should be authenticated').toBeTruthy();
    });

    await test.step('2) Log out and re-authenticate with the created account', async () => {
        await accountPage.logout();
        expect(await accountPage.isLogoutConfirmationVisible(), 'Logout confirmation should be displayed').toBeTruthy();
        await accountPage.continueAfterLogout();

        const loginPage = await homePage.openLogin();
        await loginPage.login(customer.email, customer.password);
        expect(await accountPage.isAccountPageVisible(), 'Created customer credentials should authenticate').toBeTruthy();
    });

    await test.step('3) Log out and verify guest account options', async () => {
        await accountPage.logout();
        expect(await accountPage.isLogoutConfirmationVisible(), 'Logout confirmation should be displayed').toBeTruthy();
        await accountPage.continueAfterLogout();
        expect(await homePage.isHomePageVisible(), 'Logout should return to the homepage').toBeTruthy();
        expect(await homePage.isCustomerLoggedOut(), 'Guest menu should not expose authenticated account options')
            .toBeTruthy();
    });
});