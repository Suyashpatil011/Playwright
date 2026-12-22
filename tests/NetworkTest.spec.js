const { custometest } = require('./utils/fixture.js');
const { expect } = require('@playwright/test');
const fakeData = { data: [], message: 'No Orders' };
const ordersEndpoint = '/api/ecom/order/get-orders-for-customer/';

custometest('NetworkResponse intercept', async ({ autheticationpage }) => {
  await autheticationpage.route(
    `**${ordersEndpoint}*`,
    async route => {
      await route.fulfill({ json: fakeData });
    }
  );

  const ordersResponse = autheticationpage.waitForResponse(response =>
    response.url().includes(ordersEndpoint)
  );
  await autheticationpage.locator("button[routerlink*='myorders']").click();
  await ordersResponse;
  await expect(autheticationpage.locator('.mt-4')).toContainText('No Orders');
  autheticationpage.pause()
});