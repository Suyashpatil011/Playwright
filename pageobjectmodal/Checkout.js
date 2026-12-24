const{expect} = require('@playwright/test');
class Checkout {
    constructor(page) {
        this.page = page;
        this.contryInput = page.getByPlaceholder('Select Country');
        this.contrydropDown = page.locator(".ta-results");
        this.signAccount = page.locator(".user__name [type='text']").first();
        this.submitButton = page.locator(".action__submit");
    }

    async selectCountry(countryName) {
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
    async submitOrder(username) {
        await expect(this.signAccount).toHaveText(username);
        await this.submitButton.click();
    }
}


module.exports = { Checkout };

