import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: { rate: number; count: number };
};

type User = {
    id: number;
    email: string;
    username: string;
    password: string;
    name: { firstname: string; lastname: string };
    phone: string;
};

type Cart = {
    id: number;
    userId: number;
    date: string;
    products: { productId: number; quantity: number }[];
};

test.describe('FakeStore API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const LIMIT = 5;
    const PRODUCT_ID = 1;
    const USER_ID = 1;
    const CART_ID = 1;
    const START_DATE = '2019-01-01';
    const END_DATE = '2030-12-31';
    const AUTH_USERNAME = process.env.FAKESTORE_USERNAME || 'mor_2314';
    const AUTH_PASSWORD = process.env.FAKESTORE_PASSWORD || '83r5^_';

    const apiUrl = (path: string): string => new URL(path, BASE_URL).toString();

    function expectProductFields(product: Product): void {
        expect(product.id, 'Product ID should be numeric').toEqual(expect.any(Number));
        expect(product.title, 'Product title should be a non-empty string').toEqual(expect.any(String));
        expect(product.title.length, 'Product title should not be empty').toBeGreaterThan(0);
        expect(product.price, 'Product price should be numeric').toEqual(expect.any(Number));
        expect(product.category, 'Product category should be a non-empty string').toEqual(expect.any(String));
        expect(product.category.length, 'Product category should not be empty').toBeGreaterThan(0);
        expect(product.image, 'Product image URL should be a non-empty string').toEqual(expect.any(String));
        expect(product.image.length, 'Product image URL should not be empty').toBeGreaterThan(0);
    }

    function expectIdsSorted(ids: number[], order: 'asc' | 'desc'): void {
        const sortedIds = [...ids].sort((first, second) =>
            order === 'asc' ? first - second : second - first,
        );
        expect(ids, `IDs should be sorted ${order}`).toEqual(sortedIds);
    }

    test.describe('Authentication', () => {
        test('POST - Successful login returns a token @master @sanity @api', async ({ request }) => {
            const response = await request.post(apiUrl(Routes.AUTH_LOGIN), {
                data: { username: AUTH_USERNAME, password: AUTH_PASSWORD },
            });

            expect(response.status(), 'Successful login should return HTTP 201').toBe(201);
            const body = await response.json();
            expect(body.token, 'Successful login should return a token string').toEqual(expect.any(String));
            expect(body.token.length, 'Authentication token should not be empty').toBeGreaterThan(0);
        });

        test('POST - Invalid login returns the expected error @master @regression @api', async ({ request }) => {
            const response = await request.post(apiUrl(Routes.AUTH_LOGIN), {
                data: RandomDataUtil.generateInvalidLoginPayload(),
            });

            expect(response.status(), 'Invalid login should return HTTP 401').toBe(401);
            const body = await response.text();
            expect(body, 'Invalid login should return the expected authentication error')
                .toBe('username or password is incorrect');
        });
    });

    test.describe('Products', () => {
        test('GET - All products @master @sanity @api', async ({ request }) => {
            const response = await request.get(apiUrl(Routes.GET_ALL_PRODUCTS));
            expect(response.status(), 'Product list should return HTTP 200').toBe(200);

            const products = await response.json() as Product[];
            expect(Array.isArray(products), 'Product response should be an array').toBe(true);
            expect(products.length, 'At least one product should be returned').toBeGreaterThan(0);
            products.forEach(expectProductFields);
        });

        test('GET - Product by ID @master @sanity @api', async ({ request }) => {
            const path = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Product lookup should return HTTP 200').toBe(200);

            const product = await response.json() as Product;
            expect(product.id, 'Returned product ID should match the requested ID').toBe(PRODUCT_ID);
            expectProductFields(product);
        });

        test('GET - Products with limit @master @regression @api', async ({ request }) => {
            const path = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Limited product list should return HTTP 200').toBe(200);

            const products = await response.json() as Product[];
            expect(Array.isArray(products), 'Limited product response should be an array').toBe(true);
            expect(products.length, `Product response should contain ${LIMIT} items`).toBe(LIMIT);
        });

        for (const order of ['asc', 'desc'] as const) {
            test(`GET - Products sorted ${order} @master @regression @api`, async ({ request }) => {
                const path = Routes.GET_PRODUCTS_SORTED.replace('{order}', order);
                const response = await request.get(apiUrl(path));
                expect(response.status(), `Sorted product list (${order}) should return HTTP 200`).toBe(200);

                const products = await response.json() as Product[];
                expect(Array.isArray(products), 'Sorted product response should be an array').toBe(true);
                expectIdsSorted(products.map((product) => product.id), order);
            });
        }

        test('GET - All product categories @master @regression @api', async ({ request }) => {
            const response = await request.get(apiUrl(Routes.GET_ALL_CATEGORIES));
            expect(response.status(), 'Product categories should return HTTP 200').toBe(200);

            const categories = await response.json() as string[];
            expect(Array.isArray(categories), 'Category response should be an array').toBe(true);
            expect(categories.length, 'At least one category should be returned').toBeGreaterThan(0);
        });

        test('GET - Products by category @master @regression @api', async ({ request }) => {
            const category = 'electronics';
            const path = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Category product lookup should return HTTP 200').toBe(200);

            const products = await response.json() as Product[];
            expect(Array.isArray(products), 'Category product response should be an array').toBe(true);
            expect(products.length, 'Electronics category should contain products').toBeGreaterThan(0);
            products.forEach((product) => {
                expect(product.category, 'Each result should belong to the requested category').toBe(category);
            });
        });

        test('POST - Create product @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateProductPayload();
            const response = await request.post(apiUrl(Routes.CREATE_PRODUCT), { data: payload });
            expect(response.status(), 'Product creation should return HTTP 201').toBe(201);

            const created = await response.json() as Product;
            expect(created.id, 'Created product should have a numeric ID').toEqual(expect.any(Number));
            expect(created).toMatchObject(payload);
        });

        test('PUT - Update product @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateUpdatedProductPayload();
            const path = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
            const response = await request.put(apiUrl(path), { data: payload });
            expect(response.status(), 'Product update should return HTTP 200').toBe(200);

            const updated = await response.json() as Product;
            expect(updated.id, 'Updated product ID should match the requested ID').toBe(PRODUCT_ID);
            expect(updated).toMatchObject(payload);
        });

        test('DELETE - Product @master @regression @api', async ({ request }) => {
            const path = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
            const response = await request.delete(apiUrl(path));
            expect(response.status(), 'Product deletion should return HTTP 200').toBe(200);
            await response.body();
        });
    });

    test.describe('Users', () => {
        test('GET - All users @master @sanity @api', async ({ request }) => {
            const response = await request.get(apiUrl(Routes.GET_ALL_USERS));
            expect(response.status(), 'User list should return HTTP 200').toBe(200);

            const users = await response.json() as User[];
            expect(Array.isArray(users), 'User response should be an array').toBe(true);
            expect(users.length, 'At least one user should be returned').toBeGreaterThan(0);
        });

        test('GET - User by ID @master @sanity @api', async ({ request }) => {
            const path = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'User lookup should return HTTP 200').toBe(200);

            const user = await response.json() as User;
            expect(user.id, 'Returned user ID should match the requested ID').toBe(USER_ID);
        });

        test('GET - Users with limit @master @regression @api', async ({ request }) => {
            const path = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Limited user list should return HTTP 200').toBe(200);

            const users = await response.json() as User[];
            expect(Array.isArray(users), 'Limited user response should be an array').toBe(true);
            expect(users.length, `User response should contain ${LIMIT} items`).toBe(LIMIT);
        });

        for (const order of ['asc', 'desc'] as const) {
            test(`GET - Users sorted ${order} @master @regression @api`, async ({ request }) => {
                const path = Routes.GET_USERS_SORTED.replace('{order}', order);
                const response = await request.get(apiUrl(path));
                expect(response.status(), `Sorted user list (${order}) should return HTTP 200`).toBe(200);

                const users = await response.json() as User[];
                expect(Array.isArray(users), 'Sorted user response should be an array').toBe(true);
                expectIdsSorted(users.map((user) => user.id), order);
            });
        }

        test('POST - Create user @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateUserPayload();
            const response = await request.post(apiUrl(Routes.CREATE_USER), { data: payload });
            expect(response.status(), 'User creation should return HTTP 201').toBe(201);

            const created = await response.json() as User;
            expect(created.id, 'Created user should have a numeric ID').toEqual(expect.any(Number));
        });

        test('PUT - Update user @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateUserUpdatePayload();
            const path = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
            const response = await request.put(apiUrl(path), { data: payload });
            expect(response.status(), 'User update should return HTTP 200').toBe(200);

            const updated = await response.json() as User;
            expect(updated).toMatchObject(payload);
        });

        test('DELETE - User @master @regression @api', async ({ request }) => {
            const path = Routes.DELETE_USER.replace('{id}', String(USER_ID));
            const response = await request.delete(apiUrl(path));
            expect(response.status(), 'User deletion should return HTTP 200').toBe(200);
            await response.body();
        });
    });

    test.describe('Carts', () => {
        test('GET - All carts @master @sanity @api', async ({ request }) => {
            const response = await request.get(apiUrl(Routes.GET_ALL_CARTS));
            expect(response.status(), 'Cart list should return HTTP 200').toBe(200);

            const carts = await response.json() as Cart[];
            expect(Array.isArray(carts), 'Cart response should be an array').toBe(true);
            expect(carts.length, 'At least one cart should be returned').toBeGreaterThan(0);
        });

        test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
            const path = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Cart lookup should return HTTP 200').toBe(200);

            const cart = await response.json() as Cart;
            expect(cart.id, 'Returned cart ID should match the requested ID').toBe(CART_ID);
        });

        test('GET - Carts by date range @master @regression @api', async ({ request }) => {
            const path = Routes.GET_CARTS_BY_DATE_RANGE
                .replace('{startdate}', START_DATE)
                .replace('{enddate}', END_DATE);
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Date-filtered carts should return HTTP 200').toBe(200);

            const carts = await response.json() as Cart[];
            expect(Array.isArray(carts), 'Date-filtered cart response should be an array').toBe(true);
            const startTime = Date.parse(START_DATE);
            const endTime = Date.parse(END_DATE);
            carts.forEach((cart) => {
                const cartTime = Date.parse(cart.date);
                expect(Number.isNaN(cartTime), 'Cart date should be a valid date').toBe(false);
                expect(cartTime, 'Cart date should not precede the requested start').toBeGreaterThanOrEqual(startTime);
                expect(cartTime, 'Cart date should not exceed the requested end').toBeLessThanOrEqual(endTime);
            });
        });

        test('GET - Carts for a user @master @regression @api', async ({ request }) => {
            const path = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'User cart lookup should return HTTP 200').toBe(200);

            const carts = await response.json() as Cart[];
            expect(Array.isArray(carts), 'User cart response should be an array').toBe(true);
            carts.forEach((cart) => {
                expect(cart.userId, 'Each cart should belong to the requested user').toBe(USER_ID);
            });
        });

        test('GET - Carts with limit @master @regression @api', async ({ request }) => {
            const path = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Limited cart list should return HTTP 200').toBe(200);

            const carts = await response.json() as Cart[];
            expect(Array.isArray(carts), 'Limited cart response should be an array').toBe(true);
            expect(carts.length, `Cart response should contain ${LIMIT} items`).toBe(LIMIT);
        });

        for (const order of ['asc', 'desc'] as const) {
            test(`GET - Carts sorted ${order} @master @regression @api`, async ({ request }) => {
                const path = Routes.GET_CARTS_SORTED.replace('{order}', order);
                const response = await request.get(apiUrl(path));
                expect(response.status(), `Sorted cart list (${order}) should return HTTP 200`).toBe(200);

                const carts = await response.json() as Cart[];
                expect(Array.isArray(carts), 'Sorted cart response should be an array').toBe(true);
                expectIdsSorted(carts.map((cart) => cart.id), order);
            });
        }

        test('POST - Create cart @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateCartPayload(USER_ID);
            const response = await request.post(apiUrl(Routes.CREATE_CART), { data: payload });
            expect(response.status(), 'Cart creation should return HTTP 201').toBe(201);

            const created = await response.json() as Cart;
            expect(created.id, 'Created cart should have a numeric ID').toEqual(expect.any(Number));
            expect(created.userId, 'Created cart should preserve the submitted user ID').toBe(payload.userId);
            expect(created.products, 'Created cart should preserve the submitted products')
                .toEqual(payload.products);
        });

        test('PUT - Update cart @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
            const path = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
            const response = await request.put(apiUrl(path), { data: payload });
            expect(response.status(), 'Cart update should return HTTP 200').toBe(200);

            const updated = await response.json() as Cart;
            expect(updated.id, 'Updated cart ID should match the requested ID').toBe(CART_ID);
            expect(updated.products, 'Updated cart should reflect the submitted product quantities')
                .toEqual(payload.products);
        });

        test('DELETE - Cart @master @regression @api', async ({ request }) => {
            const path = Routes.DELETE_CART.replace('{id}', String(CART_ID));
            const response = await request.delete(apiUrl(path));
            expect(response.status(), 'Cart deletion should return HTTP 200').toBe(200);
            await response.body();
        });
    });

    test.describe('Response schemas', () => {
        test('SCHEMA - Product response @master @regression @api', async ({ request }) => {
            const path = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Product schema source should return HTTP 200').toBe(200);

            const product = await response.json();
            const schema = DataProvider.readJson('./api/schemas/product_api_schema.json');
            const ajv = new Ajv();
            const validate = ajv.compile(schema);
            const isValid = validate(product);
            expect(isValid, `Product schema validation failed: ${ajv.errorsText(validate.errors)}`).toBe(true);
        });

        test('SCHEMA - User response @master @regression @api', async ({ request }) => {
            const path = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'User schema source should return HTTP 200').toBe(200);

            const user = await response.json();
            const schema = DataProvider.readJson('./api/schemas/user_api_schema.json');
            const ajv = new Ajv();
            const validate = ajv.compile(schema);
            const isValid = validate(user);
            expect(isValid, `User schema validation failed: ${ajv.errorsText(validate.errors)}`).toBe(true);
        });

        test('SCHEMA - Cart response @master @regression @api', async ({ request }) => {
            const path = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
            const response = await request.get(apiUrl(path));
            expect(response.status(), 'Cart schema source should return HTTP 200').toBe(200);

            const cart = await response.json();
            const schema = DataProvider.readJson('./api/schemas/cart_api_schema.json');
            const ajv = new Ajv();
            const validate = ajv.compile(schema);
            const isValid = validate(cart);
            expect(isValid, `Cart schema validation failed: ${ajv.errorsText(validate.errors)}`).toBe(true);
        });
    });

    test.describe('CRUD workflows', () => {
        test('WORKFLOW - Create, update, and delete product @master @end-to-end @api', async ({ request }) => {
            const createPayload = RandomDataUtil.generateProductPayload();
            const createResponse = await request.post(apiUrl(Routes.CREATE_PRODUCT), { data: createPayload });
            expect(createResponse.status(), 'Product workflow create should return HTTP 201').toBe(201);
            const created = await createResponse.json() as Product;
            expect(created.id, 'Created workflow product should have a numeric ID').toEqual(expect.any(Number));

            const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
            const updatePath = Routes.UPDATE_PRODUCT.replace('{id}', String(created.id));
            const updateResponse = await request.put(apiUrl(updatePath), { data: updatePayload });
            expect(updateResponse.status(), 'Product workflow update should return HTTP 200').toBe(200);
            const updated = await updateResponse.json() as Product;
            expect(updated.id, 'Updated workflow product should keep the created ID').toBe(created.id);
            expect(updated).toMatchObject(updatePayload);

            const deletePath = Routes.DELETE_PRODUCT.replace('{id}', String(created.id));
            const deleteResponse = await request.delete(apiUrl(deletePath));
            expect(deleteResponse.status(), 'Product workflow delete should return HTTP 200').toBe(200);
        });

        test('WORKFLOW - Create, update, and delete user @master @end-to-end @api', async ({ request }) => {
            const createPayload = RandomDataUtil.generateUserPayload();
            const createResponse = await request.post(apiUrl(Routes.CREATE_USER), { data: createPayload });
            expect(createResponse.status(), 'User workflow create should return HTTP 201').toBe(201);
            const created = await createResponse.json() as User;
            expect(created.id, 'Created workflow user should have a numeric ID').toEqual(expect.any(Number));

            const updatePayload = RandomDataUtil.generateUserUpdatePayload();
            const updatePath = Routes.UPDATE_USER.replace('{id}', String(created.id));
            const updateResponse = await request.put(apiUrl(updatePath), { data: updatePayload });
            expect(updateResponse.status(), 'User workflow update should return HTTP 200').toBe(200);
            const updated = await updateResponse.json() as User;
            expect(updated).toMatchObject(updatePayload);

            const deletePath = Routes.DELETE_USER.replace('{id}', String(created.id));
            const deleteResponse = await request.delete(apiUrl(deletePath));
            expect(deleteResponse.status(), 'User workflow delete should return HTTP 200').toBe(200);
        });

        test('WORKFLOW - Create, update, and delete cart @master @end-to-end @api', async ({ request }) => {
            const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
            const createResponse = await request.post(apiUrl(Routes.CREATE_CART), { data: createPayload });
            expect(createResponse.status(), 'Cart workflow create should return HTTP 201').toBe(201);
            const created = await createResponse.json() as Cart;
            expect(created.id, 'Created workflow cart should have a numeric ID').toEqual(expect.any(Number));
            expect(created.userId, 'Created workflow cart should preserve the user ID').toBe(USER_ID);
            expect(created.products, 'Created workflow cart should preserve its products').toEqual(createPayload.products);

            const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
            updatePayload.products[0].quantity = createPayload.products[0].quantity + 1;
            const updatePath = Routes.UPDATE_CART.replace('{id}', String(created.id));
            const updateResponse = await request.put(apiUrl(updatePath), { data: updatePayload });
            expect(updateResponse.status(), 'Cart workflow update should return HTTP 200').toBe(200);
            const updated = await updateResponse.json() as Cart;
            expect(updated.id, 'Updated workflow cart should keep the created ID').toBe(created.id);
            expect(updated.products[0].quantity, 'Cart workflow should reflect the changed quantity')
                .toBe(createPayload.products[0].quantity + 1);

            const deletePath = Routes.DELETE_CART.replace('{id}', String(created.id));
            const deleteResponse = await request.delete(apiUrl(deletePath));
            expect(deleteResponse.status(), 'Cart workflow delete should return HTTP 200').toBe(200);
        });
    });
});