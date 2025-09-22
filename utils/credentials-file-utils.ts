
import * as fs from 'fs';
import * as path from 'path';
import { Page, Locator, expect } from '@playwright/test';

const CREDENTIALS_PATH = path.resolve(__dirname, '../credentials.json');

export interface Credentials {
  username: string;
  password: string;
}

export function saveCredentials(username: string, password: string): void {
  const data: Credentials = { username, password };
  fs.writeFileSync(CREDENTIALS_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export function getCredentials(): Credentials {
  if (!fs.existsSync(CREDENTIALS_PATH)) {
    // Create file with empty credentials if not exists
    saveCredentials('', '');
  }
  const raw = fs.readFileSync(CREDENTIALS_PATH, 'utf-8');
  return JSON.parse(raw) as Credentials;
}


export function getOfferLink(page: Page): Locator {

    console.log('Getting offer link', page.locator('a[title="Leads"]'));

    return page.locator('a[title="Leads"]').first();
}

export function loginButtonClick(page: Page): Locator {
    return page.locator('button[data-toggle="dropdown"]');
}

export async function loginSuiteCRM(page: Page) {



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
}