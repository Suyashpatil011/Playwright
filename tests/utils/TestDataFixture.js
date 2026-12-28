const { test: base } = require('@playwright/test');

exports.test = base.extend({
    testDataFixture: async ({}, use) => {
        await use({
            username: "suyashpatil01@gmail.com",
            password: "Suyash@001",
            productName: "ADIDAS ORIGINAL",
            countryName: "Australia"
        });
    }
});