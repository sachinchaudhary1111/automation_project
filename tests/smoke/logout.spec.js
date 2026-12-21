
import { test, expect } from '../../fixtures/customlogin.js';
import { LogoutPage } from '../../pages/logoutPage.js';

test.describe('Logout Functionality', () => {

    test('Verify logout link is displayed', async ({ logoutPage }) => {

        await logoutPage.verifyLogoutLink();

    });

    test('Verify user can successfully logout', async ({ logoutPage }) => {

        await logoutPage.logout();

    });

    test('Verify login page is displayed after logout', async ({ logoutPage }) => {

        await logoutPage.logout();

        await logoutPage.verifyLoginPage();

    });

});
