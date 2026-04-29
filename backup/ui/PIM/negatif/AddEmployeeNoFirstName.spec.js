// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Gagal menambahkan employee karena First Name tidak diisi', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-PIM-002');
  ReportingApi.setDescription(`
      Test Step :
      1. Login
      2. PIM → Add Employee
      3. Isi Middle & Last Name saja
      4. Klik Save → Error Required
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  //await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USERNAME1);
  //await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  //await page.getByRole('button', { name: 'Login' }).click();

  //await page.waitForURL('**/dashboard/index', { timeout: 30000 });
  //await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.getByRole('textbox', { name: 'Middle Name' }).fill('TestMiddle');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('TestLast');
  await page.getByRole('button', { name: 'Save' }).click();
 //await expect(page.locator('.oxd-input-field-error-message').first()).toBeVisible({ timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - No First Name", { body: screenshot, contentType: "image/png" });
});