import { Locator, Page } from '@playwright/test';

export class AdminCustomerPage {
    private readonly page: Page;

    // Locators
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly securityModal: Locator;
    private readonly customersMenu: Locator;
    private readonly customersListLink: Locator;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;
    private readonly customerRows: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with verified Admin controls
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.securityModal = page.locator('#modal-security');
        this.customersMenu = page.locator('a[href="#collapse5"]');
        this.customersListLink = page.locator('#collapse5 a[href*="route=customer/customer&user_token="]');
        this.emailFilter = page.locator('#input-email');
        this.filterButton = page.locator('#button-filter');
        this.customerRows = page.locator('#content table tr');
    }

    /** Logs into Admin and opens the customer list. */
    async openCustomerList(username: string, password: string): Promise<void> {
        const appUrl = process.env.WEB_APP_URL || 'http://localhost:8081/opencart/';
        const appBaseUrl = appUrl.endsWith('/') ? appUrl : `${appUrl}/`;
        await this.page.goto(new URL('admin/', appBaseUrl).toString());
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForURL(/route=common\/dashboard/);
        await this.page.getByRole('heading', { name: 'Dashboard' }).waitFor({ state: 'visible' });

        if (await this.securityModal.isVisible()) {
            await this.securityModal.locator('button').first().click();
        }

        await this.customersMenu.click();
        await this.customersListLink.click();
        await this.page.waitForURL(/route=customer\/customer/);
    }

    /** Filters Admin customers by an exact email value. */
    async searchCustomerByEmail(email: string): Promise<Locator> {
        await this.emailFilter.fill(email);
        await this.filterButton.click();
        await this.page.waitForLoadState('domcontentloaded');
        return this.customerRows.filter({ hasText: email });
    }
}