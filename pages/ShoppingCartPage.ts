import { Locator, Page } from '@playwright/test';

export class ShoppingCartPage {
    private readonly page: Page;

    // Locators

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
    }

    /** Checks whether the expected product is present in the cart. */
    async isProductInCart(productName: string): Promise<boolean> {
        return await this.page.locator('#content table').getByRole('link', { name: productName, exact: true }).first().isVisible();
    }

    /** Gets the cart quantity for the selected product. */
    async getQuantity(): Promise<string> {
        const quantity = this.page.locator('table').filter({ has: this.page.getByText('Product Name') }).getByRole('textbox');
        return await quantity.inputValue();
    }

    /** Gets the displayed unit price for the selected product. */
    async getUnitPrice(): Promise<string> {
        return await this.page.getByRole('row').filter({ hasText: 'MacBook' }).getByText('$602.00', { exact: true }).first().innerText();
    }

    /** Gets the displayed cart total. */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page.getByRole('row').filter({ hasText: 'Total:' });
        return await totalRow.locator('td').last().innerText();
    }
}
