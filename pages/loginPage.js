export class LoginPage {

    constructor(page) {
        this.page = page;

        this.email = page.locator('[data-qa="login-email"]');
        this.password = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        // Success and error messages
        this.loggedInMessage = page.getByText(/Logged in as/);
        this.errorMessage = page.getByText('Your email or password is incorrect!');
    }

    async openLoginPage() {
        await this.page.goto(process.env.BASEURL + '/login');
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterPassword(password) {
        await this.password.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    // Verify login with empty fields
    async loginWithEmptyFields() {
        await this.clickLoginButton();
    }
}