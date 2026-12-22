const{expect} = require("@playwright/test");

class CartPage{

    constructor(page){
        this.page = page;
        this.cartProducts = page.locator("div li");
        this.checkoutButton = page.locator("text=Checkout");
    }

    async waitForCartToRender(productName){

           await this.cartProducts.first().waitFor();
         await expect(this.page.locator(`h3:has-text('${productName}')`))
         .toBeVisible();
    }

   async clickCheckout(){
       await this.checkoutButton.click();
}
}
module.exports = { CartPage };  

