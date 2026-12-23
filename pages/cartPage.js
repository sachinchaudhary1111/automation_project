
import { expect } from '@playwright/test';

export class CartPage {

    constructor(page) {

        this.page = page;

        // Products page
        this.productsHeading = page.getByText(
            'All Products',
            { exact: true }
        );

        this.productCards = page.locator('.product-image-wrapper');

        this.firstProduct = this.productCards.first();

        this.addToCartButton = this.firstProduct.locator(
            '.productinfo a.add-to-cart'
        );

        // Add to cart modal
        this.cartModal = page.locator('#cartModal');

        this.addedMessage = this.cartModal.getByText(
            'Added!',
            { exact: true }
        );

        this.viewCartButton = this.cartModal.getByRole(
            'link',
            { name: 'View Cart' }
        );

        // Cart page
        this.cartTable = page.locator('#cart_info_table');

        this.cartRows = page.locator(
            '#cart_info_table tbody tr'
        );

        this.productName = this.cartRows.first().locator(
            '.cart_description h4 a'
        );

        this.productPrice = this.cartRows.first().locator(
            '.cart_price p'
        );

        this.productQuantity = this.cartRows.first().locator(
            '.cart_quantity button'
        );

        this.productTotal = this.cartRows.first().locator(
            '.cart_total p'
        );

        this.removeProductButton = this.cartRows.first().locator(
            '.cart_quantity_delete'
        );

        // Empty cart
        this.emptyCartMessage = page.locator('#empty_cart');

    }


    // Open Products page
    async openProductsPage() {

        await this.page.goto(
            `${process.env.BASEURL}/products`,
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );

        await expect(this.productsHeading).toBeVisible();
    }


    // Add first product to cart
    async addFirstProductToCart() {

        await expect(this.firstProduct).toBeVisible();

        await this.firstProduct.scrollIntoViewIfNeeded();

        await this.firstProduct.hover();

        await this.addToCartButton.click();

        await expect(this.addedMessage).toBeVisible();

    }


    // Open cart page
    async openCart() {

        await expect(this.viewCartButton).toBeVisible();

        await this.viewCartButton.click();

        await expect(this.cartTable).toBeVisible();

    }


    // Remove product from cart
    async removeProductFromCart() {

        await expect(this.cartRows.first()).toBeVisible();

        await this.removeProductButton.click();

        await expect(this.emptyCartMessage).toContainText(
            'Cart is empty!'
        );

    }

}
