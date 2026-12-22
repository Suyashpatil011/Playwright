const { test, expect, request } = require('@playwright/test');
const logindata = { 
    userEmail: "suyashpatil01@gmail.com", 
    userPassword: "Suyash@001"};
const orderPayload = {
    orders: 
    [{ country: "India", 
    productOrderedId: "6960eae1c941646b7a8b3ed3" }]
};
const expectedProductName = 'ADIDAS ORIGINAL';
let token;
let orderId;

test.beforeAll(async () => {
    const apiContext = await request.newContext();
    try {
        const loginResponse = await apiContext.post(
            "https://rahulshettyacademy.com/api/ecom/auth/login",
            { data: logindata }
        );
        expect(loginResponse.ok()).toBeTruthy();

        const loginResponseJson = await loginResponse.json();
        token = loginResponseJson.token;
        expect(token).toBeTruthy();

        const orderResponse = await apiContext.post(
            "https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    Authorization: token,
                    "content-type": "application/json"
                }
            }
        );
        expect(orderResponse.ok()).toBeTruthy();

        const orderResponseJson = await orderResponse.json();
        orderId = orderResponseJson.orders[0];
        expect(orderId).toBeTruthy();
    } finally {
        await apiContext.dispose();
    }
});

test('Client App shows the API-created order', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    // Navigate to Orders page
    await page.locator("button[routerlink*='myorders']").click();

    // Wait for orders table to load
    await page.locator('tbody').waitFor();

    const rows = page.locator('tbody tr');

    // Search for the created order in Orders history
    for (let i = 0; i < await rows.count(); i++) {
        const rowsorderId = await rows
            .nth(i)
            .locator('th')
            .textContent();

        if (orderId.includes(rowsorderId)) {
            // Open order details
            await rows.nth(i)
                .locator('button')
                .first()
                .click();

            break;
        }
    }

    // Fetch Order ID from Order Details page
    const orderIdDetails = await page
        .locator('.col-text')
        .textContent();

    // Verify both Order IDs match
    expect(orderId.includes(orderIdDetails))
        .toBeTruthy();

    const productName = page.getByText(expectedProductName, { exact: true });
    await expect(productName).toBeVisible();
    console.log('Product added => ' + await productName.innerText());
});