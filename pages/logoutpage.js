
import { expect } from '@playwright/test';

export class LogoutPage {

    constructor(page) {
        this.page = page;

        // Logout link
        this.logoutLink = page.getByRole('link', {
            name: 'Logout'
        });

        // Login page elements
        this.loginHeading = page.getByText('Login to your account', {
            exact: true
        });

        this.loginEmail = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');
    }

    async verifyLogoutLink() {
        await expect(this.logoutLink).toBeVisible();
    }

    async logout() {
        await this.logoutLink.click();

        await expect(this.page).toHaveURL(/\/login/);
        await expect(this.loginHeading).toBeVisible();
    }

    async verifyLoginPage() {
        await expect(this.loginEmail).toBeVisible();
        await expect(this.loginPassword).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }
}
