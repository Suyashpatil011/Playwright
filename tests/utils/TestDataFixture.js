const { test: base } = require('@playwright/test');

exports.test = base.extend({
    testDataFixture: async ({}, use) => {
        await use({
            username: "anshika@gmail.com",
            password: "Iamking@000",
            productName: "ADIDAS ORIGINAL",
            countryName: "Australia"
        });
    }
});