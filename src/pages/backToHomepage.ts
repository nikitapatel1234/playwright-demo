import { Page, Locator } from "@playwright/test";

export class BackToHomePage {
//create your page objects

    readonly verifycompleteheader: Locator;
    readonly backtoproduct: Locator;
 

constructor(page: Page) {
//assign values to your page objects
    this.verifycompleteheader = page.locator('[data-test="complete-header"]');
    this.backtoproduct = page.locator('[data-test="back-to-products"]');
  

}

}