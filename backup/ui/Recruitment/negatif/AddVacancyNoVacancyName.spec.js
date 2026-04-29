// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Gagal menambahkan vacancy karena Vacancy Name kosong', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-RECRUIT-003');
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman OrangeHRM
      2. Login (explicit)
      3. Klik Recruitment > Vacancies > Add
      4. Pilih Job Title, kosongkan Vacancy Name
      5. Klik Save
      6. Sistem menampilkan error "Required"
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
  await page.getByText('Vacancies').click();
  await page.getByRole('button', { name: 'Add' }).click();

  await page.locator('.oxd-select-text').first().click();
  await page.getByRole('option', { name: 'QA Engineer' }).click();
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.locator('.oxd-input-field-error-message').first()).toBeVisible({ timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Vacancy No Name", { body: screenshot, contentType: "image/png" });
});