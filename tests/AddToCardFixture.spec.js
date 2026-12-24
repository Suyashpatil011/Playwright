const { test } = require('./utils/AddToCardFixture.js');
const { expect } = require('@playwright/test');

test('AddToCard Fixture Test', async ({ addToCardFixture }) => {

    await expect(addToCardFixture).toHaveURL(
        'https://rahulshettyacademy.com/client/#/auth/login'
    );

});