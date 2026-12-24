const { test, expect, request } = require('@playwright/test');
const logindata = { userEmail: "suyashpatil01@gmail.com", userPassword: "Suyash@001" };
let token;

test.beforeAll(async () => {
    const loginToken = await request.newContext();
    const loginResponse = await loginToken.post(
        "https://rahulshettyacademy.com/api/ecom/auth/login",
        { data: logindata }
    );

    expect(loginResponse.ok()).toBeTruthy();
    const responseBody = await loginResponse.json();
    token = responseBody.token;
    console.log("Token: >>" + token);
    await loginToken.dispose();
});

// test('Client App Login', async ({ page }) => {
//     await page.addInitScript(value => {
//         window.localStorage.setItem('token', value);
//     }, token);
//     await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

//     // Test Data
//     const productName = 'ZARA COAT 3';
//     // Wait until all API calls are completed
//     await page.waitForLoadState('networkidle');

//     // Print all available product names
//     await page.waitForSelector('.card-body b');

//     const titlecart = await page.locator('.card-body b').allTextContents();
//     console.log(titlecart);

//     // Add the required product to cart
//     // Select product
//     const product = page.locator('.card-body')
//         .filter({ hasText: productName });

//     // Add product to cart
//     await product.getByRole('button', { name: 'Add To Cart' }).click();

//     // Verify cart count updated
//     await expect(page.locator('#toast-container')).toBeVisible();

//     // Navigate to cart
//     await page.getByRole('listitem')
//         .getByRole('button', { name: 'cart' })
//         .click();

//     // Verify cart page
//     await expect(page).toHaveURL(/cart/);

//     // Verify product
//     await expect(
//         page.locator('.cartSection h3')
//             .filter({ hasText: productName })
//     ).toBeVisible();

//     // Proceed to checkout
//     await page.getByRole('button', { name: 'checkout' }).click();

//     // ====================================================
//     // Dynamic Country Selection (Recommended Approach)
//     // ====================================================

//     /*
//     await page.locator("[placeholder='Select Country']")
//         .pressSequentially("Ind");

//     await page.locator(".ta-results").waitFor();

//     await page.locator(".ta-results button")
//         .getByText("India", { exact: true })
//         .click();
//     */

//     // ====================================================
//     // Static Approach (Not Recommended)
//     // Depends on dropdown position and may fail if order changes
//     // ====================================================

//     await page.getByPlaceholder('Select Country')
//         .pressSequentially('Ind');

//     await page.getByRole('button', { name: 'India' }).nth(1)
//         .click();

//     // Verify logged-in email on checkout page
//     // await expect(
//     //     page.locator(".user__name [type='text']").first()
//     // ).toHaveText(emailId);

//     // const VerifyemailId = await page.locator(".user__name [type='text']").first().allTextContents();
//     // console.log(VerifyemailId);

//     // Place the order
//     await page.getByText('PLACE ORDER').click();

//     // Verify successful order placement
//     await expect(
//         page.getByText('Thankyou for the order.')
//     ).toBeVisible();

//     // Capture Order ID
//     const orderId = await page.locator(
//         '.em-spacer-1 .ng-star-inserted'
//     ).textContent();

//     console.log('Order ID => ' + orderId);

//     // Navigate to Orders page
//     await page.locator("label[routerlink*='myorders']").click();

//     // Wait for orders table to load
//     await page.locator('tbody').waitFor();

//     const rows = page.locator('tbody tr');

//     // Search for the created order in Orders history
//     for (let i = 0; i < await rows.count(); i++) {
//         const rowsorderId = await rows
//             .nth(i)
//             .locator('th')
//             .textContent();

//         if (orderId.includes(rowsorderId)) {
//             // Open order details
//             await rows.nth(i)
//                 .locator('button')
//                 .first()
//                 .click();

//             break;
//         }
//     }

//     // Fetch Order ID from Order Details page
//     const orderIdDetails = await page
//         .locator('.col-text')
//         .textContent();

//     // Verify both Order IDs match
//     expect(orderId.includes(orderIdDetails))
//         .toBeTruthy();
// });