// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Berhasil menambahkan candidate dengan data yang valid', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-RECRUIT-006');
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman OrangeHRM
      2. Login (explicit)
      3. Klik Recruitment
      4. Klik Candidates > Add
      5. Isi data valid
      6. Klik Save
      7. Berhasil
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');
  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USERNAME1);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  await page.getByRole('button', { name: 'Login' }).click();
  // === FIX UTAMA: Tunggu URL Dashboard ===
  await page.waitForURL('**/dashboard/index', { timeout: 30000 });
  await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.getByRole('textbox', { name: /First Name/i }).fill('Candidate');
  await page.getByRole('textbox', { name: /Last Name/i }).fill('ValidTest');
  await page.locator('label:has-text("Email")').locator('..').locator('input').fill('candidatevalid@example.com');

  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(1000);

  await expect(page.locator('#oxd-toaster_1')).toContainText('Successfully Saved', { timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Add Candidate Valid", { body: screenshot, contentType: "image/png" });
});