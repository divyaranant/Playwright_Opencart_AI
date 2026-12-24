import { Locator, Page } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
    }

    /** Checks whether the search results page is displayed. */
    async isSearchResultsPageVisible(searchTerm: string): Promise<boolean> {
        return await this.page.getByRole('heading', { name: `Search - ${searchTerm}` }).isVisible();
    }

    /** Checks whether the exact product appears in the search results. */
    async isProductListed(productName: string): Promise<boolean> {
        return await this.page.getByText(productName, { exact: true }).first().isVisible();
    }

    /** Opens the exact product named on the search results page. */
    async openProduct(productName: string): Promise<ProductPage> {
        await this.page.getByText(productName, { exact: true }).first().click();
        await this.page.getByRole('heading', { name: productName, level: 1 }).waitFor({ state: 'visible' });
        return new ProductPage(this.page);
    }
}
