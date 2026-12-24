import { readFileSync } from 'node:fs';
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';
import type { RowDataPacket } from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

interface CustomerRecord extends RowDataPacket {
    firstname: string;
    lastname: string;
    email: string;
    status: number;
    date_added: Date | string;
}

const ADMIN_PASSWORD_FILE = process.env.ADMIN_PASSWORD_FILE
    || String.raw`D:\opencart-setup\opencart-admin-login.txt`;

function readAdminPassword(): string {
    const fileContent = readFileSync(ADMIN_PASSWORD_FILE, 'utf8').replace(/^\uFEFF/, '');
    const passwordMatch = fileContent.match(/^Admin password:\s*(.+)$/m);
    if (!passwordMatch) {
        throw new Error('Admin password file must contain an "Admin password:" value.');
    }
    return passwordMatch[1].trim();
}

function generateUniqueEmail(): string {
    const [localPart, domain] = RandomDataUtil.getEmail().split('@');
    return `${localPart}.${Date.now()}@${domain}`;
}

test.describe('OpenCart customer database verification', () => {
    test('E2E - Verify registered customer in Admin and MySQL @master @end-to-end @db @web', async ({
        homePage,
        adminCustomerPage,
    }) => {
        const customer = {
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email: generateUniqueEmail(),
            telephone: RandomDataUtil.getPhoneNumber(),
            password: RandomDataUtil.getPassword(14),
        };
        let registrationAttempted = false;

        try {
            await test.step('1) Register a unique customer through the frontend', async () => {
                const registration = await homePage.openRegistration();
                expect(await registration.isRegistrationPageVisible(), 'Registration page should be displayed')
                    .toBeTruthy();

                registrationAttempted = true;
                await registration.registerCustomer(customer);
                expect(await registration.isRegistrationSuccessVisible(), 'Registration should show account-created confirmation')
                    .toBeTruthy();
            });

            await test.step('2) Find the customer in the Admin Portal', async () => {
                await adminCustomerPage.openCustomerList(
                    process.env.ADMIN_USERNAME || 'admin',
                    readAdminPassword(),
                );
                const customerRow = await adminCustomerPage.searchCustomerByEmail(customer.email);

                await expect(customerRow, 'Exactly one matching Admin customer should be found').toHaveCount(1);
                await expect(customerRow.locator('td').nth(1), 'Admin customer name should match registration data')
                    .toContainText(`${customer.firstName} ${customer.lastName}`);
                await expect(customerRow.locator('td').nth(2), 'Admin customer email should match registration data')
                    .toHaveText(customer.email);
                await expect(customerRow.locator('td').nth(4), 'New customer should be enabled in Admin')
                    .toHaveText('Enabled');
            });

            await test.step('3) Verify the registered customer in MySQL', async () => {
                const [rawCustomerRows] = await executeQuery(
                    'SELECT firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
                    [customer.email],
                );
                const customerRows = rawCustomerRows as CustomerRecord[];

                expect(customerRows, 'Exactly one matching database customer should be found').toHaveLength(1);
                const databaseCustomer = customerRows[0];
                expect(databaseCustomer.firstname, 'Database first name should match registration data')
                    .toBe(customer.firstName);
                expect(databaseCustomer.lastname, 'Database last name should match registration data')
                    .toBe(customer.lastName);
                expect(databaseCustomer.email, 'Database email should match registration data')
                    .toBe(customer.email);
                expect(databaseCustomer.status, 'New customer should have enabled status in MySQL').toBe(1);
                expect(databaseCustomer.date_added, 'Customer date_added should exist').toBeTruthy();

                const dateAdded = databaseCustomer.date_added instanceof Date
                    ? databaseCustomer.date_added
                    : new Date(databaseCustomer.date_added);
                expect(Number.isNaN(dateAdded.getTime()), 'Customer date_added should be a valid date').toBe(false);
            });
        } finally {
            if (registrationAttempted) {
                await executeQuery('DELETE FROM oc_customer WHERE email = ?', [customer.email]);
            }
        }
    });
});