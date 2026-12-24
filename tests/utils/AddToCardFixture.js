const { test: base } = require('@playwright/test');

const test = base.extend({

    addToCardFixture: async ({ page }, use) => {

        await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

        await use(page);
    }

});

module.exports = { test };