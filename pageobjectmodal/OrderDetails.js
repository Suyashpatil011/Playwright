class OrderDetails {
    constructor(page) {
        this.orderId = page.locator(".col-text");
    }

    async getOrderId() {
        return (await this.orderId.textContent()).trim();
    }
}

module.exports = { OrderDetails };
