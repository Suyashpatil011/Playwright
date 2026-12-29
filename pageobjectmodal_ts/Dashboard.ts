import { Locator, Page } from "@playwright/test";

export class Dashboard {
    readonly page: Page;
    readonly allproducts: Locator;
    readonly producttext: Locator;
    readonly cart: Locator
    constructor(page: Page) {
        this.page = page;
        this.allproducts = page.locator(".card-body");
        this.producttext = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']")
    }

    async addProductToCart(productName: string) {
        // Wait for products to load before searching for the requested item.
        await this.allproducts.first().waitFor();
        const titles = await this.producttext.allTextContents();
        console.log(titles);
        const count = await this.allproducts.count();
        for (let i = 0; i < count; ++i) {
            if (await this.allproducts.nth(i).locator("b").textContent() === productName) {
                // Add the matching product to the cart.
                await this.allproducts.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async gotocart() {
        await this.cart.click();
    }
}

module.exports = { Dashboard };