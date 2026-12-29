import { expect, Page, Locator } from '@playwright/test';

export class Checkout {
    readonly page: Page;
    readonly contryInput : Locator;
   readonly contrydropDown : Locator;
    readonly signAccount : Locator;
    readonly submitButton : Locator;
    constructor(page: Page) {
        this.page = page;
        this.contryInput = page.getByPlaceholder('Select Country');
        this.contrydropDown = page.locator(".ta-results");
        this.signAccount = page.locator(".user__name [type='text']").first();
        this.submitButton = page.locator(".action__submit");
    }

    async selectCountry(countryName: String) {
        await this.contryInput.pressSequentially("ind", { delay: 150 })
        await this.contrydropDown.waitFor({ state: 'visible' });
        await this.contrydropDown.waitFor();
        const optionsCount = await this.contrydropDown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await this.contrydropDown.locator("button").nth(i).textContent();
            if (text === " India") {
                await this.contrydropDown.locator("button").nth(i).click();
                break;
            }
        }


    }
    async submitOrder(username: string ) {
        await expect(this.signAccount).toHaveText(username);
        await this.submitButton.click();
    }
}


module.exports = { Checkout };

