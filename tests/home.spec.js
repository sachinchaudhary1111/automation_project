import { test, expect } from '../fixtures/customlogin.js';
import { HomePage } from '../pages/homePage.js';

test.describe('Home Page Testing', () => {

    // TC01 - Verify homepage URL
    test('Verify homepage URL', async ({ homePage, page }) => {

        await expect(page).toHaveURL(/automationexercise/);

    });

    // TC02 - Verify homepage title
    test('Verify homepage title', async ({ homePage }) => {

        await expect(homePage.page).toHaveTitle(/Automation Exercise/i);

    });

    // TC03 - Verify website logo
    test('Verify website logo', async ({ homePage }) => {

        await expect(homePage.logo).toBeVisible();

    });

   
   // TC04 - Verify logo image is loaded
test('Verify logo image is loaded', async ({ homePage }) => {

    // Verify logo is visible
    await expect(homePage.logo).toBeVisible();

    // Verify image is loaded
    const width = await homePage.logo.evaluate(
        img => img.naturalWidth
    );

    expect(width).toBeGreaterThan(0);

});

    // TC05 - Verify navigation menu
    test('Verify navigation menu', async ({ homePage }) => {

        await expect(homePage.home).toBeVisible();
        await expect(homePage.products).toBeVisible();
        await expect(homePage.cart).toBeVisible();
        // await expect(homePage.login).toBeVisible();

    });

    // TC06 - Verify homepage heading
    test('Verify homepage heading', async ({ homePage }) => {

        await expect(homePage.heading).toBeVisible();

    });

    // TC07 - Verify homepage slider
    test('Verify homepage slider', async ({ homePage }) => {

        const count = await homePage.slider.count();

        console.log('Total sliders:', count);

        expect(count).toBeGreaterThan(0);

    });

    // TC08 - Verify featured products
    test('Verify featured products', async ({ homePage }) => {

        const count = await homePage.featuredProducts.count();

        console.log('Total featured products:', count);

        expect(count).toBeGreaterThan(0);

    });

    // TC09 - Verify categories
    test('Verify categories', async ({ homePage }) => {

        await expect(homePage.categories).toBeVisible();

    });

    // TC10 - Verify subscription section
   test('Verify subscription section', async ({ homePage }) => {

    await expect(homePage.subscription).toBeVisible();

    await homePage.subscription.scrollIntoViewIfNeeded();

    await expect(homePage.email).toBeVisible();
    await expect(homePage.subscribeButton).toBeVisible();

});

    // TC11 - Verify footer
    test('Verify footer', async ({ homePage }) => {

        await homePage.footer.scrollIntoViewIfNeeded();

        await expect(homePage.footer).toBeVisible();

    });

});