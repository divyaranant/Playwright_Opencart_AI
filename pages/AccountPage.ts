import { Locator, Page } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content').getByRole('heading', { name: 'My Account', exact: true, level: 2 });
    }

    /** Checks whether the account dashboard is displayed. */
    async isAccountPageVisible(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible', timeout: 10_000 });
            return true;
        } catch {
            return false;
        }
    }

    /** Continues from the registration success page to the account dashboard. */
    async continueAfterRegistration(): Promise<void> {
        await this.page.getByRole('link', { name: 'Continue', exact: true }).click();
    }

    /** Logs out the current customer. */
    async logout(): Promise<void> {
        await this.page.getByRole('link', { name: 'Logout', exact: true }).click();
    }

    /** Checks whether logout confirmation is displayed. */
    async isLogoutConfirmationVisible(): Promise<boolean> {
        try {
            await this.page.getByRole('heading', { name: 'Account Logout' }).waitFor({ state: 'visible', timeout: 10_000 });
            return true;
        } catch {
            return false;
        }
    }

    /** Continues from the logout page to the homepage. */
    async continueAfterLogout(): Promise<void> {
        await this.page.getByRole('link', { name: 'Continue', exact: true }).click();
        await this.page.waitForLoadState('domcontentloaded');
    }
}
