import { Page, Locator } from "@playwright/test";

export class CheckOutPage {
//create your page objects

    readonly shoppingcart: Locator;
    readonly checkoutbutton: Locator;
    

constructor(page: Page) {
//assign values to your page objects
    this.shoppingcart = page.locator('[data-test="shopping-cart-link"]');
    this.checkoutbutton = page.locator('[data-test="checkout"]');
   
   

}

}