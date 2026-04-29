// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Gagal menambahkan candidate karena Email tidak diisi', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-RECRUIT-002');
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman OrangeHRM
      2. Login (explicit)
      3. Klik menu Recruitment
      4. Isi First Name & Last Name saja
      5. Klik Save
      6. Error pada Email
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

  await page.getByRole('textbox', { name: /First Name/i }).fill('NoEmail');
  await page.getByRole('textbox', { name: /Last Name/i }).fill('Candidate');
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.locator('.oxd-input-field-error-message').first()).toBeVisible({ timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Candidate No Email", { body: screenshot, contentType: "image/png" });
});