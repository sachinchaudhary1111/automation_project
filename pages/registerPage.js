
export class RegisterPage {

    constructor(page) {

        // Store the browser page
        this.page = page;

        // New User Signup elements
        this.name = page.locator('[data-qa="signup-name"]');

        this.email = page.locator('[data-qa="signup-email"]');

        this.signupButton = page.locator('[data-qa="signup-button"]');
    }

    // Open the signup page
    async openSignupPage() {
        await this.page.goto('https://www.automationexercise.com/login');
    }

    // Enter name
    async enterName(username) {
        await this.name.fill(username);
    }

    // Enter email
    async enterEmail(emailAddress) {
        await this.email.fill(emailAddress);
    }

    // Click Signup button
    async clickSignupButton() {
        await this.signupButton.click();
    }

}
