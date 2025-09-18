import { Page, Locator } from "@playwright/test";

export class CompleteOrderPage {
//create your page objects

    readonly firstname: Locator;
    readonly lastname: Locator;
    readonly postcode: Locator;
    readonly coninuebutton: Locator;
    readonly finishbutton: Locator;

constructor(page: Page) {
//assign values to your page objects
    this.firstname = page.locator('[data-test="firstName"]');
    this.lastname = page.locator('[data-test="lastName"]');
    this.postcode = page.locator('[data-test="postalCode"]');
    this.coninuebutton = page.locator('[data-test="continue"]');
    this.finishbutton = page.locator('[data-test="finish"]');
   

}

}