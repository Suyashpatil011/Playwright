const { Login } = require('./LoginPage.js');
const { Dashboard } = require('./Dashboard.js');
const { CartPage } = require('./CartPage.js');

class POManager {

    constructor(page) {
        this.page = page;
         this.loginPage = new Login(page);
         this.dashboard = new Dashboard(page);
         this.cartPage = new CartPage(page);

    }

    async getLoginPage() {
        return this.loginPage;
    }

    async getDashboard() {
        return this.dashboard;
    }

    async getCartPage() {
        return this.cartPage;
    }
        
}

module.exports = { POManager };