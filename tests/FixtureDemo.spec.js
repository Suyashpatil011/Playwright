  const { expect } = require('@playwright/test');
  const { custometest } = require('./utils/fixture.js');

  custometest('fixture demo', async ({ autheticationpage, createOrder, testDataForProduct }) => {
    await autheticationpage.locator("button[routerlink*='myorders']").click();
    await expect(
      autheticationpage.getByText(createOrder.orderId, { exact: true })
    ).toBeVisible();
    console.log(testDataForProduct.productName);
    autheticationpage.pause()
  });
