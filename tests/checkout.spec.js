
import { test, expect } from '../fixtures/customlogin.js';

test.describe('Checkout Functionality', () => {

    test('Verify user can proceed to checkout', async ({ checkoutPage }) => {

        // Proceed to checkout
        await checkoutPage.proceedToCheckoutPage();

        // Verify delivery and billing addresses
        await checkoutPage.verifyAddressDetails();

    });

    test('Verify user can place an order', async ({ checkoutPage }) => {

        // Proceed to checkout
        await checkoutPage.proceedToCheckoutPage();

        // Enter comment and place order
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
