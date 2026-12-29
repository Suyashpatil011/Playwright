import { Locator, Page } from "@playwright/test";

export class OrderDetails {
    readonly orderId: Locator;

    constructor(page: Page) {
        this.orderId = page.locator(".col-text");
    }

    async getOrderId(): Promise<string> {
        return (await this.orderId.innerText()).trim();
    }
}
