import { Locator, Page } from "@playwright/test";

export class OrderHistory {
    readonly page: Page;
    readonly orderHistoryButton: Locator;
    readonly orderRows: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orderHistoryButton = page.locator("button[routerlink*='myorders']");
        this.orderRows = page.locator("tbody tr");
    }

    async open() {
        await this.orderHistoryButton.click();
        await this.orderRows.first().waitFor();
    }

    async openOrder(orderId: any) {
        const orderRow = this.orderRows.filter({
            has: this.page.getByText(orderId.trim(), { exact: true })
        });
        await orderRow.locator("button").first().click();
    }
}
