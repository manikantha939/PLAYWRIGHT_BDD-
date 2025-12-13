import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';

const { Given, When, Then } = createBdd(test);

//
// page.locator('a').filter({ hasText: 'Login' }).first()
// page.locator('#input-email')
// page.locator('#input-password')
// page.locator("input[value='Login']")

Given('I navigate to {string}', async ({ logInPage }, url) => {
  await logInPage.navigateToURL(url);
});

Given('I click on My account', async ({ logInPage }) => {
  await logInPage.clickMyAccount();
});

Given(
  'I enter E-Mail Address {string}',
  async ({ logInPage }, emailaddress) => {
    await logInPage.enterEmailAddress(emailaddress);
  }
);

Given('I enter password {string}', async ({ logInPage }, password) => {
  await logInPage.enterPassword(password);
});

When('I click on submit button', async ({ logInPage }) => {
  await logInPage.submitForm();
});

Then(
  'I should verify url contains {string}',
  async ({ page }, unlogged_URL) => {
    await expect(page).toHaveURL(new RegExp(unlogged_URL));
  }
);

Then(
  'I should verify user is not able to login and url contains {string}',
  async ({}) => {
    console.log('test');
  }
);
