
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage.js';
import { HomePage } from '../pages/homePage.js';
import { ProductsPage } from '../pages/productsPage.js';
import { CartPage } from '../pages/cartPage.js';
import { CheckoutPage } from '../pages/checkoutPage.js';
import { LogoutPage } from '../pages/logoutPage.js';

export const test = base.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        // Open login page
        await loginPage.openLoginPage();

        // Perform login
        await loginPage.login(
            process.env.EMAIL,
            process.env.PASSWORD
        );

        // Verify successful login
        await expect(loginPage.loggedInMessage).toBeVisible();

        // Provide logged-in page to test
        await use(loginPage);
    },

       homePage: async ({ page, loginPage }, use) => {

        const homePage = new HomePage(page);

        // Navigate to homepage after login
        await homePage.openHomePage();

        await use(homePage);
    },
    productsPage: async ({ loginPage }, use) => {

        const productsPage = new ProductsPage(loginPage.page);

        // Navigate to Products page after login
        await productsPage.openProductsPage();

        // Make productsPage available to tests
        await use(productsPage);
    },
   cartPage: async ({ page,loginPage }, use) => {

        const cartPage = new CartPage(page);

        await cartPage.openProductsPage();

        await use(cartPage);
    },
checkoutPage: async ({ page, loginPage }, use) => {

        const checkoutPage = new CheckoutPage(page);

        // Login is completed through the loginPage fixture
        await checkoutPage.openProductsPage();

        // Add a product and open the cart
        await checkoutPage.addProductToCart();

        await use(checkoutPage);
    },
      logoutPage: async ({ page, loginPage }, use) => {

        const logoutPage = new LogoutPage(page);

        await use(logoutPage);
    }


});

export { expect };

