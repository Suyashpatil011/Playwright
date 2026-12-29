import {expect,test,Locator,Page} from "@playwright/test"

export class CartPage{

    readonly checkoutButton : Locator;
    readonly cartProducts : Locator;
    readonly page : Page;
   
    constructor(page:Page){
        this.page = page;
        this.cartProducts = page.locator("div li");
        this.checkoutButton = page.locator("text=Checkout");
    }

    async waitForCartToRender(productName: String){

           await this.cartProducts.first().waitFor();
         await expect(this.page.locator(`h3:has-text('${productName}')`))
         .toBeVisible();
    }

   async clickCheckout(){
       await this.checkoutButton.click();
}
}
module.exports = { CartPage };  

