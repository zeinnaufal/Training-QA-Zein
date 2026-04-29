// Standarisasi Boilerplate Code
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test.use({ storageState: { cookies: [], origins: [] } });

test('Login menggunakan kredensial invalid / lowercase', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-LOGIN-005');
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman login OrangeHRM
      2. Masukkan username/password salah atau huruf kecil
      3. Error "Invalid credentials" muncul
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  await page.getByRole('textbox', { name: 'Username' }).fill('adminn');
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('div.oxd-alert-content')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('div.oxd-alert-content')).toContainText('Invalid credentials');

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Login Invalid", { body: screenshot, contentType: "image/png" });
});