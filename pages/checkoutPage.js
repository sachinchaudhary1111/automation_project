
import { expect } from '@playwright/test';

export class CheckoutPage {

    constructor(page) {

        this.page = page;

        // Products page
        this.firstProduct = page.locator('.product-image-wrapper').first();

        this.addToCartButton = this.firstProduct.locator(
            '.productinfo a.add-to-cart'
        );

        // Add to cart modal
        this.cartModal = page.locator('#cartModal');

        this.viewCartButton = this.cartModal.getByRole(
            'link',
            { name: 'View Cart' }
        );

        // Cart page
        this.cartTable = page.locator('#cart_info_table');

        this.proceedToCheckout = page.locator('a.check_out');

        // Checkout page
        this.deliveryAddress = page.locator('#address_delivery');

        this.billingAddress = page.locator('#address_invoice');

        this.commentBox = page.locator('textarea[name="message"]');

        this.placeOrderButton = page.getByRole(
            'link',
            { name: 'Place Order' }
        );

        // Payment page
        this.nameOnCard = page.locator('[data-qa="name-on-card"]');

        this.cardNumber = page.locator('[data-qa="card-number"]');

        this.cvc = page.locator('[data-qa="cvc"]');

        this.expiryMonth = page.locator('[data-qa="expiry-month"]');

        this.expiryYear = page.locator('[data-qa="expiry-year"]');

        this.payButton = page.locator('[data-qa="pay-button"]');

        // Order confirmation
        this.orderPlacedMessage = page.getByText(
            'Order Placed!',
            { exact: true }
        );

        this.orderConfirmation = page.getByText(
            'Congratulations! Your order has been confirmed!',
            { exact: true }
        );
    }

    // Open products page
    async openProductsPage() {

        await this.page.goto(`${process.env.BASEURL}/products`);

        await expect(
            this.page.getByText('All Products', { exact: true })
        ).toBeVisible();
    }

    // Add product to cart
    async addProductToCart() {

        await expect(this.firstProduct).toBeVisible();

        await this.firstProduct.scrollIntoViewIfNeeded();

        await this.firstProduct.hover();

        await this.addToCartButton.click();

        await expect(this.cartModal).toBeVisible();

        await this.viewCartButton.click();

        await expect(this.cartTable).toBeVisible();
    }

    // Proceed to checkout
    async proceedToCheckoutPage() {

        await expect(this.cartTable).toBeVisible();

        await expect(this.proceedToCheckout).toBeVisible();

        await this.proceedToCheckout.click();

        await expect(this.deliveryAddress).toBeVisible({
            timeout: 10000
        });

        await expect(this.billingAddress).toBeVisible();
    }

    // Verify address details
    async verifyAddressDetails() {

        await expect(this.deliveryAddress).toBeVisible();

        await expect(this.billingAddress).toBeVisible();
    }

    // Place order
    async placeOrder(comment) {

        await this.commentBox.fill(comment);

        await this.placeOrderButton.click();

        await expect(this.nameOnCard).toBeVisible();
    }

    // Enter payment details
    async enterPaymentDetails(
        name,
        cardNumber,
        cvc,
        month,
        year
    ) {

        await this.nameOnCard.fill(name);

        await this.cardNumber.fill(cardNumber);

        await this.cvc.fill(cvc);

        await this.expiryMonth.fill(month);

        await this.expiryYear.fill(year);
    }

    // Confirm order
    async confirmOrder() {

        await this.payButton.click();

        await expect(this.orderPlacedMessage).toBeVisible();

        await expect(this.orderConfirmation).toBeVisible();
    }

}
