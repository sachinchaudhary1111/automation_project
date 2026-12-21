
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/loginPage.js';

import loginData from '../../testdata/logindata.json' with {
    type: 'json'
};

test.describe('Login Functionality', () => {

    // TC01 - Valid Login
test('Login with valid credentials', async ({ page }) => {

    const login = new LoginPage(page);

    //  console.log('BASEURL:', process.env.BASEURL);
    // console.log('EMAIL:', process.env.EMAIL);
    // console.log('PASSWORD exists:', Boolean(process.env.PASSWORD));

    await login.openLoginPage(process.env.BASEURL);

    await login.login(
        process.env.EMAIL,
        process.env.PASSWORD
    );

    await expect(login.loggedInMessage).toBeVisible();

});

// TC02 - Invalid Login
test('Login with invalid credentials', async ({ page }) => {

    const login = new LoginPage(page);
    const data = loginData[1];

    await login.openLoginPage();
    await login.login(data.email, data.password);

    await expect(login.errorMessage).toBeVisible({
        timeout: 10000
    });
});

// TC03 - Login with both fields empty
test('Login with both email and password fields empty', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLoginPage();

    // Click login without entering any data
    await login.loginWithEmptyFields();

    // Verify both fields are empty
    await expect(login.email).toBeEmpty();
    await expect(login.password).toBeEmpty();

    // Verify browser required-field validation
    await expect(login.email).toHaveAttribute('required', '');

});
});
