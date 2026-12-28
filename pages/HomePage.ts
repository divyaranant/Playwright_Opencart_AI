import { Locator, Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { RegistrationPage } from './RegistrationPage';
import { SearchResultsPage } from './SearchResultsPage';
import { ShoppingCartPage } from './ShoppingCartPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountLink: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly searchBox: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountLink = page.getByRole('link', { name: /My Account/ }).first();
        this.registerLink = page.getByRole('link', { name: 'Register', exact: true }).first();
        this.loginLink = page.getByRole('link', { name: 'Login', exact: true }).first();
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.searchButton = page.locator('#search').getByRole('button');
    }

    /** Opens the registration page. */
    async openRegistration(): Promise<RegistrationPage> {
        await this.myAccountLink.click();
        await this.registerLink.click();
        await this.page.getByRole('heading', { name: 'Register Account' }).waitFor({ state: 'visible' });
        return new RegistrationPage(this.page);
    }

    /** Opens the login page. */
    async openLogin(): Promise<LoginPage> {
        await this.myAccountLink.click();
        await this.loginLink.click();
        await this.page.getByRole('heading', { name: 'Returning Customer' }).waitFor({ state: 'visible' });
        return new LoginPage(this.page);
    }

    /** Searches for a product. */
    async searchForProduct(productName: string): Promise<SearchResultsPage> {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
        return new SearchResultsPage(this.page);
    }

    /** Opens the shopping cart from the shared header navigation. */
    async openShoppingCart(): Promise<ShoppingCartPage> {
        await this.page.getByRole('link', { name: /Shopping Cart/ }).first().click();
        await this.page.waitForURL(/route=checkout\/cart/);
        return new ShoppingCartPage(this.page);
    }

    /** Checks whether the home page is visible. */
    async isHomePageVisible(): Promise<boolean> {
        await this.page.waitForLoadState('domcontentloaded');
        const logoVisible = await this.page.getByRole('img', { name: 'TheTestingAcademy eCommerce' }).isVisible().catch(() => false);
        return logoVisible || /route=common\/home|\/$/.test(this.page.url());
    }

    /** Checks whether the account menu offers guest login and registration options. */
    async isCustomerLoggedOut(): Promise<boolean> {
        await this.myAccountLink.click();
        const loginVisible = await this.loginLink.isVisible();
        const registerVisible = await this.registerLink.isVisible();
        const logoutVisible = await this.page.getByRole('link', { name: 'Logout', exact: true }).isVisible();
        return loginVisible && registerVisible && !logoutVisible;
    }
}
