import { Page, Locator } from "@playwright/test";

export class Common {
//create your page objects

    readonly header: Locator;

constructor(page: Page) {
//assign values to your page objects
    this.header = page.getByText('Swag Labs');
    

}

}