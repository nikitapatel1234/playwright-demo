import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/loginPage';
import { AddToBasket } from '../src/pages/addToBasket';
import { CheckOutPage } from '../src/pages/checkOut';
import { userLoginDetails } from '../src/data/loginData';
import { CompleteOrderPage } from '../src/pages/completeOrder';
import { BackToHomePage } from '../src/pages/backToHomepage';
import { Common } from '../src/pages/common';

test.beforeEach('Given browser is open', async ({ page }) => {
    console.log(`Running ${test.info().title}`);
    await page.goto(userLoginDetails.pageurl);
});

test.describe('Secure login page feature', () => {

    test('Scenario: Verify that user can successfully log in with valid credential and finish order successfully',
        {
            annotation: {
                type: 'issue',
                description: 'This is an example test annotation it tests feature ABC123',
            },
        },

        async ({ page }) => {

           const loginPage = new LoginPage(page);
           const common = new Common(page);
           const checkOut = new CheckOutPage(page);
           const addToBasket = new AddToBasket(page);
           const completeOrder = new CompleteOrderPage(page);
           const backToHomepage = new BackToHomePage(page);
      

            await test.step('When user enters their username', async () => {
                await expect(common.header).toBeVisible();
                await expect(loginPage.username).toBeVisible();
                await loginPage.username.click();
                await loginPage.username.fill(userLoginDetails.username);
            });

            await test.step('And user enters their password', async () => {
                await expect(loginPage.password).toBeVisible();
                await loginPage.password.click();
                await loginPage.password.fill(userLoginDetails.password);
            });

            await test.step('Then user clicks on login button', async () => {
                await expect(loginPage.clicklogin).toBeVisible();
                await loginPage.clicklogin.click();
            });

            await test.step('And user add product in basket', async () => {
                await expect(addToBasket.verifybackpacktitle).toBeVisible();
                await expect(addToBasket.addtobasketbutton).toBeVisible();
                await addToBasket.addtobasketbutton.click();
            });

            await test.step('And user clicks on checout', async () => {
                await expect(checkOut.shoppingcart).toBeVisible();
                await checkOut.shoppingcart.click();
                await expect(checkOut.checkoutbutton).toBeVisible();
                await checkOut.checkoutbutton.click();
            });

            await test.step('And user complete the order', async () => {
                await expect(completeOrder.firstname).toBeVisible();
                await completeOrder.firstname.click();
                await completeOrder.firstname.fill(userLoginDetails.firstname);
                await expect(completeOrder.lastname).toBeVisible();
                await completeOrder.lastname.click();
                await completeOrder.lastname.fill(userLoginDetails.lastname);
                await expect(completeOrder.postcode).toBeVisible();
                await completeOrder.postcode.click();
                await completeOrder.postcode.fill(userLoginDetails.postcode);
                await expect(completeOrder.coninuebutton).toBeVisible();
                await completeOrder.coninuebutton.click();
                await expect(completeOrder.finishbutton).toBeVisible();
                await completeOrder.finishbutton.click();
            });

            await test.step('And user clicks back to homepage', async () => {
                await expect(backToHomepage.verifycompleteheader).toBeVisible();
                await expect(backToHomepage.backtoproduct).toBeVisible();
                await backToHomepage.backtoproduct.click();
            });
        });


    test('Scenario: Verify that user can not log in with invalid credential',

        {
            annotation: {
                type: 'issue',
                description: 'This is an example test annotation it tests feature ABC123',
            },
        },


        async ({ page }) => {


          const loginPage = new LoginPage(page);
           const common = new Common(page);

            await test.step('When user enters their username', async () => {
                await expect(common.header).toBeVisible();
                await expect(loginPage.username).toBeVisible();
                await loginPage.username.click();
                await loginPage.username.fill(userLoginDetails.username);
            });

            await test.step('And user enters their password', async () => {
                await expect(loginPage.password).toBeVisible();
                await loginPage.password.click();
                await loginPage.password.fill(userLoginDetails.invalidpassword);
            });

            await test.step('Then user clicks on login button', async () => {
                await expect(loginPage.clicklogin).toBeVisible();
                await loginPage.clicklogin.click();
            });

            await test.step('And verify login error', async () => {
                await expect(loginPage.loginerror).toBeVisible();
            });

        });

});


test.afterEach('Then I close the browser', async ({ page }) => {
    await page.close();
});

