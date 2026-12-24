export class Helper {
    static convertPriceToNumber(price: string): number {
        return Number(price.replace(/[^0-9.]/g, ''));
    }

    static getProductDetails() {
        return {
            productName: 'MacBook',
            productQuantity: '1',
            totalPrice: '$602.00',
        };
    }

    static getLoginDetails() {
        return {
            email: 'opencart.valid.20261224.01@example.com',
            password: 'StoreLogin2026One!',
        };
    }
}
