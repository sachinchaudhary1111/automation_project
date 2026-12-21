import { test, expect } from '../fixtures/customlogin.js';

test.describe('Login Fixture Testing', () => {

    test('Verify user is logged in successfully', async ({ loginPage }) => {

        await expect(loginPage.loggedInMessage).toBeVisible();

        console.log('User logged in successfully');

    });

});