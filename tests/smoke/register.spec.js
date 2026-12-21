
import { test, expect } from '@playwright/test';

import { RegisterPage } from '../../pages/registerPage.js';

test('New User Signup', async ({ page }) => {

    // Create object of RegisterPage
    const register = new RegisterPage(page);

    // Open signup page
    await register.openSignupPage();

    // Verify heading
    await expect(
        page.getByText('New User Signup!', { exact: true })
    ).toBeVisible();

    // Enter username
    await register.enterName('TestUser');
    
    // Enter email
    await register.enterEmail(
        `testuser${Date.now()}@example.com`
    );

    // Click Signup
    await register.clickSignupButton();

    // Verify next page
    await expect(
        page.getByText('ENTER ACCOUNT INFORMATION')
    ).toBeVisible();

});
