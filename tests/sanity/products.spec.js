
import { test, expect } from '../../fixtures/customlogin.js';
import { ProductsPage } from '../../pages/productsPage.js';

test.describe('Products Page Functionality', () => {

    // Test 1: Verify Products page
    test('1Verify Products page is displayed', async ({ productsPage }) => {

        await expect(productsPage.allProductsHeading).toBeVisible();

    });

    // Test 2: Verify all products are displayed
    test('2Verify all products are displayed', async ({ productsPage }) => {

        await expect(productsPage.productList).toBeVisible();

        await expect(productsPage.productCards.first()).toBeVisible();

        const count = await productsPage.productCards.count();

        console.log('Total products displayed:', count);

        expect(count).toBeGreaterThan(0);

    });

    // Test 3: Verify product search
   test('Verify search with valid product name', async ({ productsPage }) => {

    await productsPage.searchProduct('Blue Top');

    await expect(
        productsPage.productCards.first()
    ).toBeVisible();

    await expect(
        productsPage.page.getByText('Blue Top', { exact: true }).first()
    ).toBeVisible();

});

    // Test 4: Verify invalid product search
    test('4Verify search with invalid product name', async ({ productsPage }) => {

        await productsPage.searchProduct('InvalidProduct123');

        await expect(productsPage.searchedProductsHeading).toBeVisible();

        //await expect(productsPage.productCards).toHaveCount(0);

    });

    // Test 5: Verify product details
   
    test('5Verify product details', async ({ productsPage }) => {

        await productsPage.viewProductDetails();

        //await expect(productsPage.productName).toBeVisible();
        await expect(productsPage.productPrice).toBeVisible();

    });

    // Test 6: Verify product information
    // test('6Verify product information is displayed', async ({ productsPage }) => {

    //     await productsPage.viewProductDetails();

    //     await expect(productsPage.productInformation).toContainText('Category:');

    //     await expect(productsPage.productInformation).toContainText('Availability:');

    //     await expect(productsPage.productInformation).toContainText('Condition:');

    //     await expect(productsPage.productInformation).toContainText('Brand:');

    // });

    // Test 7: Verify Women category
   test('Verify Women product category', async ({ productsPage }) => {

    await productsPage.selectWomenCategory();

    await expect(
        productsPage.page.getByText('Women -')
    ).toBeVisible();

});

  
    // Test 9: Verify add product to cart
    test('9Verify add product to cart', async ({ productsPage }) => {

        await productsPage.addProductToCart();

        await expect(productsPage.addedMessage).toBeVisible();

        await expect(productsPage.viewCartButton).toBeVisible();

    });

    // Test 10: Verify product quantity
    // test('10Verify product quantity', async ({ productsPage }) => {

    //     await productsPage.viewProductDetails();

    //     await productsPage.enterQuantity('4');

    //     await expect(productsPage.quantity).toHaveValue('4');

    // });

    // // Test 11: Verify product review
    test('11Verify user can submit product review', async ({ productsPage }) => {

        await productsPage.viewProductDetails();

        await productsPage.writeReview(
            'Test User',
            'testuser@example.com',
            'The product quality is good.'
        );

        await expect(productsPage.reviewSuccess).toBeVisible({
        timeout: 10000
    });

    });

    // Test 12: Verify navigation back to Products page
    test('12Verify navigation back to Products page', async ({ productsPage }) => {

        await productsPage.viewProductDetails();

        await productsPage.openProductsPage();

        await expect(productsPage.allProductsHeading).toBeVisible();
    });

});
