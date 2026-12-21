
import { test, expect } from '../fixtures/customlogin.js';
import { CheckoutPage } from '../pages/checkoutPage.js';


test.describe('Checkout Functionality', () => {

    test('Verify user can proceed to checkout', async ({ checkoutPage }) => {

        await checkoutPage.proceedToCheckoutPage();

        await expect(checkoutPage.deliveryAddress).toBeVisible();
        await expect(checkoutPage.billingAddress).toBeVisible();

    });

    test('Verify user can place an order', async ({ checkoutPage }) => {

        // Proceed to checkout
        await checkoutPage.proceedToCheckoutPage();

        // Enter order comment and place order
        await checkoutPage.placeOrder(
            'Please deliver the product carefully.'
        );

        // Verify payment page
        await expect(checkoutPage.nameOnCard).toBeVisible();

    });

    test('Verify successful order confirmation', async ({ checkoutPage }) => {

        // Proceed to checkout
        await checkoutPage.proceedToCheckoutPage();

        // Place order
        await checkoutPage.placeOrder(
            'Please deliver the product carefully.'
        );

        // Enter payment details
        await checkoutPage.enterPaymentDetails(
            process.env.CARD_NAME,
            process.env.CARD_NUMBER,
            process.env.CARD_CVC,
            process.env.CARD_MONTH,
            process.env.CARD_YEAR
        );

        // Confirm payment
        await checkoutPage.confirmOrder();

    });

});
