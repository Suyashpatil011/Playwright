const { test, expect } = require('@playwright/test');
const{POManager} = require('../pageobjectmodal/POManager');


test('@Webst Client App login', async ({ page }) => {
   const username = "anshika@gmail.com";
   const password = "Iamking@000";
   const productName = 'ZARA COAT 3';

   // Get the login page object and authenticate with the test account.
   const poManager = new POManager(page);
   const loginPage = await poManager.getLoginPage();
   await loginPage.gotoUrl();
   await loginPage.Validlogin(username, password);

// Dashboard Page
const dashboard = await poManager.getDashboard();

await dashboard.addProductToCart(productName);
await dashboard.gotocart();

   // Wait for the cart to render and confirm the requested product is present.
   const cartPage = await poManager.getCartPage();
   await cartPage.waitForCartToRender(productName);
   await cartPage.clickCheckout();

   // Enter a partial country name, then select the matching autocomplete option.
   await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 })
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }

   // Ensure checkout uses the signed-in account before submitting the order.
   await expect(page.locator(".user__name [type='text']").first()).toHaveText(username);
   await page.locator(".action__submit").click();

   // Wait for the confirmation and capture its order ID for the history check.
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);

   // Open order history and look for the ID returned by the checkout confirmation.
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");


   // Open the row whose order ID matches the order placed in this test.
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }

   // Confirm the order details page displays the same order ID.
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();

});
