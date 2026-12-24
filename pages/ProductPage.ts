import { Locator, Page } from '@playwright/test';
import { ShoppingCartPage } from './ShoppingCartPage';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly quantity: Locator;
    private readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.quantity = page.getByRole('textbox', { name: 'Qty' });
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    }

    /** Checks whether product details are displayed. */
    async isProductPageVisible(productName: string): Promise<boolean> {
        return await this.page.getByRole('heading', { name: productName, level: 1 }).isVisible();
    }

    /** Gets the live product price. */
    async getProductPrice(): Promise<string> {
        return await this.page.getByRole('heading', { level: 2 }).innerText();
    }

    /** Sets quantity and adds the product to the cart. */
    async addToCart(quantity: string): Promise<void> {
        await this.quantity.fill(quantity);
        await this.addToCartButton.click();
    }

    /** Waits for the mini-cart to reflect the added item quantity. */
    async isCartSummaryShowingQuantity(quantity: string): Promise<boolean> {
        const cartSummary = this.page.getByRole('button').filter({ hasText: `${quantity} item(s)` });
        await cartSummary.waitFor({ state: 'visible' });
        return await cartSummary.isVisible();
    }

    /** Opens the shopping cart from the success notification. */
    async openShoppingCart(): Promise<ShoppingCartPage> {
        await this.page.getByRole('link', { name: 'shopping cart', exact: true }).click();
        return new ShoppingCartPage(this.page);
    }
}
