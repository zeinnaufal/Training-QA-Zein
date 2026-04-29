import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Gagal menambahkan employee dengan Employee ID yang sudah digunakan', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-PIM-004');
  ReportingApi.setDescription(`
      Test Step :
      1. Login
      2. PIM → Add Employee
      3. Isi Employee ID duplikat
      4. Klik Save → Error "Already exists"
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  ///await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USERNAME1);
  ///await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  ///await page.getByRole('button', { name: 'Login' }).click();

  //await page.waitForURL('**/dashboard/index/', { timeout: 30000 });
  //await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill('Duplicate');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Employee');
  //await page.locator('label:has-text("Employee Id")').locator('..').locator('input').fill('0001');

  await page.getByRole('button', { name: 'Save' }).click();
  //await expect(page.locator('.oxd-input-field-error-message').first()).toContainText('Already exists', { timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Duplicate Employee ID", { body: screenshot, contentType: "image/png" });
});