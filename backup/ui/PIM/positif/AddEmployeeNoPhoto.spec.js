// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Berhasil menambahkan employee baru tanpa mengupload foto', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-PIM-006');
  ReportingApi.setDescription(`
      Test Step :
      1. Login
      2. PIM → Add Employee
      3. Isi data lengkap
      4. Save → Successfully Saved
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  //await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USERNAME1);
  //await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  //await page.getByRole('button', { name: 'Login' }).click();

  //await page.waitForURL('**/dashboard/index', { timeout: 30000 });
  //await page.waitForTimeout(2000);

  //await page.getByRole('link', { name: 'PIM' }).click();
  //await page.getByRole('button', { name: 'Add' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill('NoPhoto');
  await page.getByRole('textbox', { name: 'Middle Name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Employee');

  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(1500);

  await expect(page.locator('#oxd-toaster_1')).toContainText('Successfully Saved', { timeout: 20000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Add Employee No Photo", { body: screenshot, contentType: "image/png" });
});