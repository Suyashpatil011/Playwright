import { expect, Locator, Page } from "@playwright/test";

export class OrderConfirmation {
    readonly page: Page;
    readonly orderconfirmmsg: Locator;
    readonly orderId: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orderconfirmmsg = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async orderidDetails(): Promise<string> {
        await expect(this.orderconfirmmsg).toHaveText(" Thankyou for the order. ");
        const finalmsg = await this.orderconfirmmsg.innerText();
        console.log(finalmsg);
        const orderId = (await this.orderId.innerText()).replace(/\|/g, "").trim();
        console.log("Order ID:", orderId);
        return orderId;
    }
}