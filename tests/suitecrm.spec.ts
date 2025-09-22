import { test, expect } from '@playwright/test';
import { saveCredentials, getCredentials, Credentials, getOfferLink, loginSuiteCRM } from '../utils/credentials-file-utils';

let SUITECRM_LOGIN_USERNAME = '';
let SUITECRM_LOGIN_PASSWORD = '';


test('has title', async ({ page }) => {
    await page.goto('https://suitecrm.com/demo/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/SuiteCRM/);
});

test('get login credentials', async ({ page }) => {
    await page.goto('https://suitecrm.com/demo/');
    // Detect login button
    const loginButton = page.getByRole('link', { name: 'ACCESS THE SUITECRM 7 ESR DEMO' });

    console.log(`Login button text: ${await loginButton.textContent()}`);

    // Click the get started link.
    await loginButton.scrollIntoViewIfNeeded();
    const userName = page.getByRole('paragraph').filter({ hasText: 'Username: ' }).first();
    const userNameText = await userName.textContent();

    SUITECRM_LOGIN_USERNAME = userNameText?.replace('Username: ', '') || '';
    console.log(`Username trimmed: ${SUITECRM_LOGIN_USERNAME}`);
    console.log(`Username full: ${userNameText}`);

    const password = page.getByRole('paragraph').filter({ hasText: 'Password: ' }).first();
    const passwordText = await password.textContent();

    SUITECRM_LOGIN_PASSWORD = passwordText?.replace('Password: ', '') || '';
    console.log(`Password trimmed: ${SUITECRM_LOGIN_PASSWORD}`);

    saveCredentials(SUITECRM_LOGIN_USERNAME, SUITECRM_LOGIN_PASSWORD);

});

test('login to SuiteCRM', async ({ page }) => {
    await page.goto('https://suitecrm.com/demo/');

    // Click the login button
    const loginButton = page.getByRole('link', { name: 'ACCESS THE SUITECRM 7 ESR DEMO' });
    await loginButton.click();

    const loginCredentials: Credentials = getCredentials();

    if (!loginCredentials.username || !loginCredentials.password) {
        throw new Error('Login credentials are not set. Please run the get login credentials test first.');
    }

    // Fill in the login form
    await page.fill('input[name="user_name"]', loginCredentials.username);
    await page.fill('input[name="username_password"]', loginCredentials.password);

    console.log(`Logging in with username: ${loginCredentials.username} and password: ${loginCredentials.password}`);


    // Click the login button
    await page.click('input[name="Login"]');
    expect(page.getByRole('heading', { name: 'Welcome to the SuiteCRM 7 Demo' })).toBeVisible();
    
});

test('open the most recent offer', async ({ page }) => {
    await loginSuiteCRM(page);



    // 'button[data-toggle="dropdown"]';

    //Click the offer link
    const offerLink = getOfferLink(page);

    await offerLink.waitFor({ state: 'visible' });

    // await offerLink.scrollIntoViewIfNeeded();
    await offerLink.click();
    
});


test('test editting of sales account', async ({ page }) => {
    await page.goto('https://suitecrm.com/demo/');

    // Click the login button
    const loginButton = page.getByRole('link', { name: 'ACCESS THE SUITECRM 7 ESR DEMO' });
    await loginButton.click();

    const loginCredentials: Credentials = getCredentials();

    if (!loginCredentials.username || !loginCredentials.password) {
        throw new Error('Login credentials are not set. Please run the get login credentials test first.');
    }

    // Fill in the login form
    await page.fill('input[name="user_name"]', loginCredentials.username);
    await page.fill('input[name="username_password"]', loginCredentials.password);

    console.log(`Logging in with username: ${loginCredentials.username} and password: ${loginCredentials.password}`);


    // Click the login button
    await page.click('input[name="Login"]');
    // await expect(page.getByRole('heading', { name: 'Welcome to the SuiteCRM 7 Demo' })).toBeVisible();

    // 'button[data-toggle="dropdown"]';

    //Click the Sales link
    const salesButton = page.getByRole('link', { name: 'Sales' });
    await salesButton.click();     

    // Click the Accounts link
    const accountsLink = page.getByRole('link', { name: 'Accounts' });
    await accountsLink.click();

    // Click edit button for the first account
    //const editButton = page.getByRole('link', { name: 'Edit' }).first();
    const editButton = await page.click('a.edit-link[title="Edit"]');
    await page.fill('input[name="phone_fax"]', '1234567890');
   await page.evaluate(() => {
  window.scrollBy(0, 1000); // Scroll down 1000 pixels
});
    await page.click('input[title="Save"]');
    
})