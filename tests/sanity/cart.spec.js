
import { test, expect } from '../../fixtures/customlogin.js';

test.describe('Cart Product Functionality', () => {

    // Test Case 1: Verify product can be added to cart
    test('Verify product can be added to cart', async ({ cartPage }) => {

        await cartPage.addFirstProductToCart();

        // Expectation 1
        await expect(cartPage.addedMessage).toBeVisible();

        // Expectation 2
        await expect(cartPage.viewCartButton).toBeVisible();

        // Expectation 3
        await expect(cartPage.cartModal).toBeVisible();

    });


    // Test Case 2: Verify product details in cart
    test('Verify product details in cart', async ({ cartPage }) => {

        await cartPage.addFirstProductToCart();

        await cartPage.openCart();

        // Expectation 1: Cart table
        await expect(cartPage.cartTable).toBeVisible();

        // Expectation 2: Product name
        await expect(cartPage.productName).toBeVisible();

        // Expectation 3: Product price and total
        await expect(cartPage.productPrice).toHaveText(/Rs\.\s*\d+/);

        await expect(cartPage.productTotal).toHaveText(/Rs\.\s*\d+/);

    });


    // Test Case 3: Verify product can be removed from cart
    test('Verify product can be removed from cart', async ({ cartPage }) => {

        await cartPage.addFirstProductToCart();

        await cartPage.openCart();

        // Expectation 1: Verify product exists
        await expect(cartPage.cartRows.first()).toBeVisible();

        // Remove product
        await cartPage.removeProductFromCart();

        // Expectation 2: Verify empty cart message
        await expect(cartPage.emptyCartMessage).toContainText(
            'Cart is empty!'
        );

        // Expectation 3: Verify product row is removed
        await expect(cartPage.cartRows).toHaveCount(0);

    });

});
