// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Gagal menambahkan candidate dengan format email yang tidak valid', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-RECRUIT-005');
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman OrangeHRM
      2. Login (ditangani global-setup via storageState)
      3. Klik Recruitment → Candidates → Add
      4. Isi email format tidak valid
      5. Klik Save
      6. Error validasi muncul
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  // Session sudah di-inject via storageState — tidak perlu login manual
  await page.goto(process.env.WEB_URL, { waitUntil: 'domcontentloaded' });

  // === Navigasi ===
  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('link', { name: 'Candidates' }).click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('heading', { name: 'Add Candidate' })).toBeVisible({ timeout: 15000 });

  // === Isi Form dengan email tidak valid ===
  // FIX: OrangeHRM tidak pakai input[name="firstName/lastName/emp_email"]
  // — gunakan getByRole textbox sesuai snapshot
  await page.getByRole('textbox', { name: 'First Name' }).fill('Invalid');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Email');

  // Field email adalah textbox "Type here" pertama (sesuai page snapshot)
  await page.locator('input[placeholder="Type here"]').first().fill('invalid-email-format');

  await page.getByRole('button', { name: 'Save' }).click();

  // === Validasi error muncul ===
  await expect(page.locator('.oxd-input-field-error-message').first()).toBeVisible({ timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Invalid Email Format", { body: screenshot, contentType: "image/png" });
});