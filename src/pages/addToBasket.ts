import { Page, Locator } from "@playwright/test";

export class AddToBasket {
//create your page objects
    readonly verifybackpacktitle: Locator;
    readonly addtobasketbutton: Locator;
   


constructor(page: Page) {
//assign values to your page objects
    this.verifybackpacktitle = page.locator('[data-test="item-4-title-link"]');
    this.addtobasketbutton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    
}

}