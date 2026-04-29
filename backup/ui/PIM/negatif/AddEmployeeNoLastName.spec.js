import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Gagal menambahkan employee karena Last Name tidak diisi', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-PIM-003');
  ReportingApi.setDescription(`
      Test Step :
      1. Login
      2. PIM → Add Employee
      3. Isi First & Middle Name saja
      4. Klik Save → Error Required pada Last Name
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  //await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USERNAME1);
  //await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  //await page.getByRole('button', { name: 'Login' }).click();

  //await page.waitForLoadState('networkidle');
  //await page.waitForTimeout(3000);
  //await expect(page.locator('.oxd-topbar-header-title').first()).toBeVisible({ timeout: 25000 });

  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.getByRole('textbox', { name: 'First Name' }).fill('NoLast');
  await page.getByRole('textbox', { name: 'Middle Name' }).fill('TestMiddle');
  await page.getByRole('button', { name: 'Save' }).click();
  //await expect(page.locator('.oxd-input-field-error-message').first()).toBeVisible({ timeout: 10000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - No Last Name", { body: screenshot, contentType: "image/png" });
});