
export class HomePage {

    constructor(page) {
        this.page = page;

        // Logo locator
        this.logo = page.locator(
            'img[alt="Website for automation practice"]'
        ).first();

        // Navigation menu locators
        this.home = page.getByRole('link', { name: /Home/i });
        this.products = page.getByRole('link', { name: /Products/i });
        this.cart = page.getByRole('link', { name: /Cart/i });
        this.login = page.getByRole('link', { name: /Signup \/ Login/i });

        // Homepage heading
        this.heading = page.getByText(
            'Full-Fledged practice website for Automation Engineers'
        ).first();

        // Slider
        this.slider = page.locator('.carousel-inner .item');

        // Featured products
        this.featuredProducts = page.locator(
            '.features_items .product-image-wrapper'
        );

        // Categories
        this.categories = page.locator('#accordian');

        // Subscription
        this.subscription = page.locator('#footer h2');
        this.email = page.locator('#susbscribe_email');
        this.subscribeButton = page.locator('#subscribe');

        // Footer
        this.footer = page.locator('#footer');
    }

    // Open homepage after login
    async openHomePage() {
        // await this.page.goto(process.env.BASEURL);
         await this.page.goto(process.env.BASEURL, {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
    }

}
