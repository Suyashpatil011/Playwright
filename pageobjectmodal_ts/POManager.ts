import {LoginPage} from './LoginPage.ts'
import {Dashboard } from './Dashboard.ts';
import{ CartPage} from './CartPage.ts'
import {Checkout} from './Checkout.ts'
import { OrderConfirmation } from './OrderConfirmation.ts';
import{ OrderHistory} from './OrderHistory.ts'
import {OrderDetails} from'./OrderDetails.ts';
import{Page} from '@playwright/test'

export class POManager {

    loginPage : LoginPage;
    dashboard : Dashboard;
    cartPage : CartPage
    checkout : Checkout
    orderConfirmation : OrderConfirmation
    orderHistory : OrderHistory
    orderDetails : OrderDetails
    page : Page;

    constructor(page : any) {
        this.page = page;
         this.loginPage = new LoginPage(page);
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