const { Login } = require('./LoginPage.js');
const { Dashboard } = require('./Dashboard.js');
const { CartPage } = require('./CartPage.js');
const{Checkout} = require('./Checkout.js');
const {OrderConfirmation} = require('./OrderConfirmation.js');
const {OrderHistory} = require('./OrderHistory.js');
const {OrderDetails} = require('./OrderDetails.js');

class POManager {

    constructor(page) {
        this.page = page;
         this.loginPage = new Login(page);
         this.dashboard = new Dashboard(page);
         this.cartPage = new CartPage(page);
         this.checkout = new Checkout(page);
         this.orderConfirmation = new OrderConfirmation(page);
         this.orderHistory = new OrderHistory(page);
         this.orderDetails = new OrderDetails(page);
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

    async getCheckout() {
        return this.checkout;
    }

    async getOrderConfirmation() {
        return this.orderConfirmation;
    }

    async getOrderHistory() {
        return this.orderHistory;
    }

    async getOrderDetails() {
        return this.orderDetails;
    }
        
}

module.exports = { POManager };