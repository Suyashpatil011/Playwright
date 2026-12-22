const base = require('@playwright/test');
const { request,expect } = require('@playwright/test');
const logindata = { 
    userEmail: "suyashpatil01@gmail.com", 
    userPassword: "Suyash@001"};
const orderPayload = {
    orders: 
    [{ country: "India", 
    productOrderedId: "6960eae1c941646b7a8b3ed3" }]
}
let orderId;
let token;

exports.custometest = base.test.extend(

    {
    autheticationpage : async ({browser},use)=>
        {
            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto('https://rahulshettyacademy.com/client');
            await page.locator('#userEmail').fill(logindata.userEmail);
            await page.locator('#userPassword').fill(logindata.userPassword);
            await page.locator("[value='Login']").click();
            await page.waitForLoadState('networkidle');
            await use(page);
            await context.close();
        },

        createOrder : async({},use)=>{
             const apiContext = await request.newContext();
                try {
                    const loginResponse = await apiContext.post(
                        "https://rahulshettyacademy.com/api/ecom/auth/login",
                        { data: logindata }
                    );
            
                    const loginResponseJson = await loginResponse.json();
                     token = loginResponseJson.token;
            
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
            
                    const orderResponseJson = await orderResponse.json();
                    orderId = orderResponseJson.orders[0];
                    expect(orderId).toBeTruthy();
                } finally {
                    await apiContext.dispose();
                }

                await use({token,orderId});
},

    testDataForProduct: async({},use)=>{
        await use({

        productName: "iphone 13 pro"
        });


    }


    });