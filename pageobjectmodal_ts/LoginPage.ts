import { Page,Locator } from "@playwright/test";
export class LoginPage {
    readonly page : Page;
    readonly usernameInput :Locator;
    readonly passwordInput :Locator;
    readonly loginButton : Locator;
    constructor(page: any) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('email@example.com');
        this.passwordInput = page.getByPlaceholder('enter your passsword');
        this.loginButton = page.getByRole('button', { name: 'Login' });

    }

    async gotoUrl() {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async Validlogin(username :string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');


    }


}
module.exports = { LoginPage };
