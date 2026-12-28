
export class CheckoutPage {

    constructor(page) {

        this.page = page;

        // Products page
        this.firstProduct = page.locator('.product-image-wrapper').first();

        this.addToCartButton = this.firstProduct.locator(
            '.productinfo a.add-to-cart'
        );

        // Cart modal
        this.cartModal = page.locator('#cartModal');

        this.viewCartButton = this.cartModal.getByRole(
            'link', { name: 'View Cart' }
        );

        // Cart page
        this.cartTable = page.locator('#cart_info_table');

        this.proceedToCheckout = page.locator('a.check_out');

        // Checkout page
        this.deliveryAddress = page.locator('#address_delivery');

        this.billingAddress = page.locator('#address_invoice');

        this.commentBox = page.locator('textarea[name="message"]');

        this.placeOrderButton = page.getByRole(
            'link', { name: 'Place Order' }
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
            'Order Placed!', { exact: true }
        );

        this.orderConfirmation = page.getByText(
            'Congratulations! Your order has been confirmed!',
            { exact: true }
        );
    }

    // Open products page and add product
    async addProductToCart() {

        const baseURL = process.env.BASEURL.replace(/\/$/, '');

        await this.page.goto(`${baseURL}/products`);

        await this.firstProduct.waitFor({ state: 'visible' });

        await this.firstProduct.scrollIntoViewIfNeeded();

        await this.firstProduct.hover();

        await this.addToCartButton.click();

        await this.cartModal.waitFor({ state: 'visible' });

        await this.viewCartButton.click();

        await this.cartTable.waitFor({ state: 'visible' });
    }

    // Proceed to checkout
    async proceedToCheckoutPage() {

        await this.proceedToCheckout.click();

        await this.deliveryAddress.waitFor({ state: 'visible' });

        await this.billingAddress.waitFor({ state: 'visible' });
    }

    // Enter comment and place order
    async placeOrder(comment) {

        await this.commentBox.fill(comment);

        await this.placeOrderButton.click();

        await this.nameOnCard.waitFor({ state: 'visible' });
    }

    // Enter payment details
    async enterPaymentDetails(name, cardNumber, cvc, month, year) {

        await this.nameOnCard.fill(name);

        await this.cardNumber.fill(cardNumber);

        await this.cvc.fill(cvc);

        await this.expiryMonth.fill(month);

        await this.expiryYear.fill(year);
    }

    // Confirm order
    async confirmOrder() {

        await this.payButton.click();

        await this.orderPlacedMessage.waitFor({
            state: 'visible'
        });

        await this.orderConfirmation.waitFor({
            state: 'visible'
        });
    }
}
