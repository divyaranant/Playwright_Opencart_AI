import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { executeQuery } from '../../utils/dbClient';

interface LoginCase {
    testName?: string;
    TestName?: string;
    email?: string;
    password?: string;
    expected: 'success' | 'failure';
}

const loginCases = DataProvider.readJson('testdata/opencart_logindata.json') as LoginCase[];

for (const [index, loginCase] of loginCases.entries()) {
    const caseName = loginCase.testName || loginCase.TestName || `Login data row ${index + 1}`;

    test(`8. Data-driven login - ${caseName} row ${index + 1} @master @regression @datadriven @web`, async ({
        homePage,
        accountPage,
    }) => {
        const email = loginCase.email?.trim() ?? '';
        const password = loginCase.password?.trim() ?? '';

        try {
            const loginPage = await homePage.openLogin();
            await loginPage.login(email, password);

            if (loginCase.expected === 'success') {
                expect(await accountPage.isAccountPageVisible(), 'Expected valid login should open My Account')
                    .toBeTruthy();
            } else {
                expect(await loginPage.isAuthenticationWarningVisible(), 'Expected failed login should show the OpenCart warning')
                    .toBeTruthy();
                expect(await accountPage.isAccountPageVisible(), 'Failed login must not open My Account').toBeFalsy();
            }
        } finally {
            if (loginCase.expected === 'failure') {
                await executeQuery('DELETE FROM oc_customer_login WHERE email = ?', [email]);
            }
        }
    });
}