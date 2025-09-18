import { Page, Locator } from "@playwright/test";

export class LoginPage {
//create your page objects

    readonly username: Locator;
    readonly password: Locator;
    readonly clicklogin: Locator;
    readonly loginerror: Locator;

constructor(page: Page) {
//assign values to your page objects
    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.clicklogin = page.locator('[data-test="login-button"]');
    this.loginerror = page.locator('[data-test="error"]');

}

}