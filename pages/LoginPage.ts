import { Locator, Page } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly email: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly authenticationWarning: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Returning Customer' });
        this.email = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.authenticationWarning = page.getByText('Warning: No match for E-Mail Address and/or Password.', { exact: true });
    }

    /** Checks whether the returning-customer login form is displayed. */
    async isLoginPageVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Checks whether OpenCart displayed the invalid-credentials warning. */
    async isAuthenticationWarningVisible(): Promise<boolean> {
        try {
            await this.authenticationWarning.waitFor({ state: 'visible', timeout: 10_000 });
            return true;
        } catch {
            return false;
        }
    }

    /** Logs in with the supplied customer credentials. */
    async login(email: string, password: string): Promise<AccountPage> {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
        return new AccountPage(this.page);
    }
}
