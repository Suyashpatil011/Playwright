import { test as base, type Page } from '@playwright/test';


type addToCardFixture = {
    addToCardFixture: Page;
};

export const test = base.extend<addToCardFixture>({

    addToCardFixture: async ({ page }, use) => {

        await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

        await use(page);
    }

});

module.exports = { test };