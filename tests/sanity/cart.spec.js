
import { test, expect } from '../../fixtures/customlogin.js';
import { CartPage } from '../../pages/cartPage.js';


test.describe('Cart Product Functionality', () => {


    // Test Case 1: Verify product can be added to cart
    test('Verify product can be added to cart', async ({ cartPage }) => {

        // Add product to cart
        await cartPage.addFirstProductToCart();

        // Verify confirmation message
        await expect(cartPage.addedMessage).toBeVisible();

        // Verify View Cart button
        await expect(cartPage.viewCartButton).toBeVisible();

    });


    // Test Case 2: Verify product details in cart
    test('Verify product details in cart', async ({ cartPage }) => {

        // Add product
        await cartPage.addFirstProductToCart();

        // Verify added message
        await expect(cartPage.addedMessage).toBeVisible();

        // Open cart
        await cartPage.openCart();

        // Verify cart table
        await expect(cartPage.cartTable).toBeVisible();

        // Verify product is displayed
        await expect(cartPage.cartRows.first()).toBeVisible();

        // Verify product name
        await expect(cartPage.productName).toBeVisible();
        await expect(cartPage.productName).toHaveText(/.+/);

        // Verify product price
        await expect(cartPage.productPrice).toBeVisible();
        await expect(cartPage.productPrice).toHaveText(/Rs\.\s*\d+/);

        // Verify product quantity
        //await expect(cartPage.productQuantity).toHaveText('1');

        // Verify product total
        await expect(cartPage.productTotal).toBeVisible();
        await expect(cartPage.productTotal).toHaveText(/Rs\.\s*\d+/);

    });


    // Test Case 3: Verify product can be removed from cart
    test('Verify product can be removed from cart', async ({ cartPage }) => {

        // Add product
        await cartPage.addFirstProductToCart();

        // Open cart
        await cartPage.openCart();

        // Verify product exists
        await expect(cartPage.cartRows.first()).toBeVisible();

        // Remove product
        await cartPage.removeProductFromCart();

        // Verify empty cart message
        await expect(cartPage.emptyCartMessage).toContainText('Cart is empty!');

    });

});
