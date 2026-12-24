import { Locator, Page } from '@playwright/test';
import { AccountPage } from './AccountPage';

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly telephone: Locator;
    private readonly password: Locator;
    private readonly passwordConfirm: Locator;
    private readonly privacyPolicy: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Register Account' });
        this.firstName = page.getByRole('textbox', { name: '* First Name' });
        this.lastName = page.getByRole('textbox', { name: '* Last Name' });
        this.email = page.getByRole('textbox', { name: '* E-Mail' });
        this.telephone = page.getByRole('textbox', { name: '* Telephone' });
        this.password = page.getByRole('textbox', { name: '* Password', exact: true });
        this.passwordConfirm = page.getByRole('textbox', { name: '* Password Confirm' });
        this.privacyPolicy = page.getByRole('checkbox');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
    }

    /** Checks whether the registration page is displayed. */
    async isRegistrationPageVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Completes customer registration and returns the account page. */
    async registerCustomer(data: {
        firstName: string;
        lastName: string;
        email: string;
        telephone: string;
        password: string;
    }): Promise<AccountPage> {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.telephone.fill(data.telephone);
        await this.password.fill(data.password);
        await this.passwordConfirm.fill(data.password);
        await this.privacyPolicy.check();
        await this.continueButton.click();
        return new AccountPage(this.page);
    }

    /** Checks whether the account-created confirmation is displayed. */
    async isRegistrationSuccessVisible(): Promise<boolean> {
        return await this.page.getByRole('heading', { name: 'Your Account Has Been Created!' }).isVisible();
    }
}
