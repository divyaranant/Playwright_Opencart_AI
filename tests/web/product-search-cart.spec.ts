import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('5. Product search flow @master @sanity @web', async ({ homePage }) => {
    const { productName } = Helper.getProductDetails();

    await test.step('1) Search for the configured product', async () => {
        const searchResultsPage = await homePage.searchForProduct(productName);
        expect(await searchResultsPage.isSearchResultsPageVisible(productName), 'Search results page should be displayed')
            .toBeTruthy();
        expect(await searchResultsPage.isProductListed(productName), 'Expected product should appear in results')
            .toBeTruthy();
    });
});

test('6. Add product to cart @master @regression @web', async ({ homePage }) => {
    const { productName } = Helper.getProductDetails();
    const quantity = '2';

    await test.step('1) Search for the configured product and open its details', async () => {
        const searchResultsPage = await homePage.searchForProduct(productName);
        expect(await searchResultsPage.isProductListed(productName), 'Product should appear in search results')
            .toBeTruthy();

        const productPage = await searchResultsPage.openProduct(productName);
        expect(await productPage.isProductPageVisible(productName), 'Product details should be displayed').toBeTruthy();

        await productPage.addToCart(quantity);
        expect(await productPage.isCartSummaryShowingQuantity(quantity), 'Mini-cart should confirm the added quantity')
            .toBeTruthy();
    });

    await test.step('2) Verify the product and quantity in the cart', async () => {
        const shoppingCartPage = await homePage.openShoppingCart();
        expect(await shoppingCartPage.isProductInCart(productName), 'Selected product should be in the cart')
            .toBeTruthy();
        expect(await shoppingCartPage.getQuantity(), 'Cart quantity should match the requested quantity')
            .toBe(quantity);
    });
});