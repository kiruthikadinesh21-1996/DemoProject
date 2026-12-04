import { Given, When, Then } from "@cucumber/cucumber";
import {expect} from '@playwright/test';
import { chromium } from "@playwright/test";


Given('I am on login page', async function () {
    
    await this.page.goto('https://www.saucedemo.com/');
});

When('I should enter username and password', async function () {
  await this.page.locator('#user-name').fill('standard_user');
  await this.page.locator('#password').fill('secret_sauce');
});

When('I click the login button', async function () {
  await this.page.locator('#login-button').click();
});

Then('It should navigated to Homepage', async function () {
  const products = this.page.locator("//span[text()='Products']");
 expect(products).toBeVisible();
  
});
//npm install @cucumber/cucumber
//npx cucumber-js
//npx cucumber-js --import Features/support/hooks.js --import Features/steps_file/login.steps.js