const{expect} = require('@playwright/test');
class OrderConfirmation{
    constructor(page){
        this.page = page;
        this.orderconfirmmsg = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async orderidDetails() {
        await expect(this.orderconfirmmsg).
        toHaveText(" Thankyou for the order. ");
           const finalmsg= await this.orderconfirmmsg.textContent();
           console.log(finalmsg);
           const orderId = (await this.orderId.textContent()).replace(/\|/g, "").trim();
           console.log("Order ID:", orderId);
           return orderId;

    }
}

module.exports = { OrderConfirmation };