
import { test, expect } from '../fixtures/customlogin.js';
import { CheckoutPage } from '../pages/checkoutPage.js';


test.describe('Checkout Functionality', () => {

    
test('Verify user can proceed to checkout', async ({ checkoutPage }) => {

    // Navigate from cart to checkout page
    await checkoutPage.proceedToCheckoutPage();

    // Verify delivery address
    await expect(checkoutPage.deliveryAddress).toBeVisible();

    // Verify billing address
    await expect(checkoutPage.billingAddress).toBeVisible();

});



    test('Verify user can place an order', async ({ checkoutPage }) => {

        await checkoutPage.proceedToCheckoutPage();

        await checkoutPage.placeOrder(
            'Please deliver the product carefully.'
        );

        // Verify payment page
        await expect(checkoutPage.nameOnCard).toBeVisible();

        await expect(checkoutPage.cardNumber).toBeVisible();

    });


    test('Verify successful order confirmation', async ({ checkoutPage }) => {

        await checkoutPage.proceedToCheckoutPage();

        await checkoutPage.placeOrder(
            'Please deliver the product carefully.'
        );

        await checkoutPage.enterPaymentDetails(
            process.env.CARD_NAME,
            process.env.CARD_NUMBER,
            process.env.CARD_CVC,
            process.env.CARD_MONTH,
            process.env.CARD_YEAR
        );

        await checkoutPage.confirmOrder();

        // Verify successful order
        await expect(checkoutPage.orderPlacedMessage).toBeVisible();

        await expect(checkoutPage.orderConfirmation).toBeVisible();

    });

});
