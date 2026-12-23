
import { expect } from '@playwright/test';

export class ProductsPage {

    constructor(page) {
        this.page = page;

        // Products page
        this.productsLink = page.getByRole('link', { name: 'Products' });
        this.allProductsHeading = page.getByText('All Products', { exact: true });
        this.productList = page.locator('.features_items');
        this.productCards = page.locator('.product-image-wrapper');

        // Search product
        this.searchBox = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeading = page.getByText('Searched Products', {
            exact: true
        });
        this.noSearchResults = page.getByText(
            'There are no products related to search',
            { exact: true }
        );

        // Product details
        this.viewProductButton = page.getByText('View Product').first();
        //this.productName = page.locator('.product-information h2');
        this.productPrice = page.locator('.product-information span span');
        this.productInformation = page.locator('.product-information');

        // Add to cart
        this.addToCartButton = page.locator(
            '.product-image-wrapper'
        ).first().locator('.productinfo a.add-to-cart');

        this.addedMessage = page.getByText(
            'Your product has been added to cart.',
            { exact: true }
        );

        this.viewCartButton = page.getByRole('link', {
            name: 'View Cart'
        });

        // Categories
       this.womenCategory = page.locator('a[href="#Women"]');
this.dressCategory = page.locator('#Women').getByRole('link', {
    name: 'Dress',
    exact: true
});
        
        this.menCategory = page.getByRole('link', {
            name: 'Men',
            exact: true
        });

        // Brands
        this.brandsSection = page.locator('#brands');

        this.poloBrand = this.brandsSection.getByRole('link', {
            name: /Polo/
        });

        this.brandProductsHeading = page.getByText(
            'Brand - Polo Products',
            { exact: true }
        );
        
        // Quantity
        this.quantity = page.locator('#quantity');
        this.detailAddToCartButton = page.locator('button.cart');

        // Product review
        this.reviewName = page.locator('#name');
        this.reviewEmail = page.locator('#email');
        this.reviewText = page.locator('#review');
        this.submitReview = page.locator('#button-review');

        this.reviewSuccess = page.getByText(
            'Thank you for your review.',
            { exact: true }
        );
    }

    // Open Products page
    async openProductsPage() {

    await this.page.goto(`${process.env.BASEURL}/products`, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    await expect(this.page).toHaveURL(/\/products/);
      const body = await this.page.locator('body').innerText();
    //console.log('Page content:', body.slice(0, 1000))

    await expect(
        this.allProductsHeading
    ).toBeVisible({ timeout: 15000 });
}

    // Search product
    async searchProduct(productName) {

    await this.searchBox.fill(productName);

    await this.searchButton.click();

    // Wait for the search request/navigation to complete
    await this.page.waitForLoadState('domcontentloaded');

    // Verify search results section
    await expect(this.productList).toBeVisible();
}

    // View product details
    async viewProductDetails() {
        await this.viewProductButton.click();
        // await expect(this.productName).toBeVisible();
    }

    // Add product to cart
    async addProductToCart() {
        const firstProduct = this.productCards.first();

        await expect(firstProduct).toBeVisible();

        await firstProduct.scrollIntoViewIfNeeded();
        await firstProduct.hover();

        await firstProduct.locator('.productinfo a.add-to-cart').click();
    }

    // Select Women category
   async selectWomenCategory() {

    await expect(this.womenCategory).toBeVisible();

    await this.womenCategory.click();

    await expect(this.dressCategory).toBeVisible();

    await this.dressCategory.click();

}

    // Select Men category
    async selectMenCategory() {
        await this.menCategory.click();
    }

    // Select Polo brand
    async selectPoloBrand() {
        await this.poloBrand.click();

        await expect(this.brandProductsHeading).toBeVisible();
    }

    // Enter product quantity
    async enterQuantity(quantity) {
        await this.quantity.fill(quantity);
    }

    // Add product from details page
    async addProductFromDetails() {
        await this.detailAddToCartButton.click();
    }

    // Submit product review
    async writeReview(name, email, review) {
        await this.reviewName.fill(name);
        await this.reviewEmail.fill(email);
        await this.reviewText.fill(review);

        await this.submitReview.click();
    }
}
