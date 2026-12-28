const { POManager } = require('../pageobjectmodal/POManager');
const testData = require('./utils/TestData.js');
const { test, expect } = require('@playwright/test');
const { test: fixtureData } = require('./utils/TestDataFixture.js');

const productName = (process.env.PRODUCT_NAME || '').trim();

fixtureData
    (`Client App login`, async ({ page, testDataFixture }) => {
        fixtureData.skip(!productName, 'Set PRODUCT_NAME to choose a product.');


        // Get the login page object and authenticate with the test account.
        const poManager = new POManager(page);
        const loginPage = await poManager.getLoginPage();
        await loginPage.gotoUrl();
        await page.screenshot({
            path: `${testDataFixture.username}.png`
        }); await loginPage.Validlogin
            (testDataFixture.username, testDataFixture.password);

        // Dashboard Page
        const dashboard = await poManager.getDashboard();
        await dashboard.producttext.first().waitFor();
        const availableProducts = await dashboard.producttext.allTextContents();
        expect(availableProducts).toContain(productName);

        await dashboard.addProductToCart(productName);
        await dashboard.gotocart();

        // Wait for the cart to render and confirm the requested product is present.
        const cartPage = await poManager.getCartPage();
        await cartPage.waitForCartToRender(productName);
        await cartPage.clickCheckout();

        // Enter a partial country name, then select the matching autocomplete option.
        const checkout = await poManager.getCheckout();
        await checkout.selectCountry(testDataFixture.countryName);

        // Ensure checkout uses the signed-in account before submitting the order.
        await checkout.submitOrder(testDataFixture.username);

        // Wait for the confirmation and capture its order ID for the history check.
        const orderConfirmation = await poManager.getOrderConfirmation();
        const orderId = await orderConfirmation.orderidDetails();


        // Open the matching order from order history.
        const orderHistory = await poManager.getOrderHistory();
        await orderHistory.open();
        await orderHistory.openOrder(orderId);

        // Confirm the order details page displays the same order ID.
        const orderDetails = await poManager.getOrderDetails();
        const orderIdDetails = await orderDetails.getOrderId();
        expect(orderIdDetails).toBe(orderId);

    });
