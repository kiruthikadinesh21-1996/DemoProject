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

When('I enter invalid username and password', async function () {
  await this.page.locator('#user-name').fill('invalid_user');
  await this.page.locator('#password').fill('invalid_password');
});

Then('It should navigated to Homepage', async function () {
  const products = this.page.locator("//span[text()='Products']");
  await expect(products).toBeVisible();
});

Then('It should show an invalid credentials error', async function () {
  const error = this.page.locator('[data-test="error"]');
  await expect(error).toBeVisible();
});
//npm install @cucumber/cucumber
//npx cucumber-js
//npx cucumber-js --import Features/support/hooks.js --import Features/steps_file/login.steps.js