// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Berhasil menambahkan vacancy baru dengan data valid', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-RECRUIT-007');
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman OrangeHRM
      2. Login (explicit)
      3. Klik Recruitment > Vacancies
      4. Klik Add
      5. Isi data valid
      6. Klik Save
      7. Berhasil
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL, { waitUntil: 'domcontentloaded' });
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
  await page.locator('label:has-text("Vacancy Name")').locator('..').locator('input').fill('Senior QA Automation Engineer');

  await page.getByRole('textbox', { name: /Hiring Manager/i }).fill('Admin');
  await page.getByText('Admin').first().click();

  await page.getByRole('button', { name: 'Save' }).click();
  await page.waitForTimeout(1000);

  await expect(page.locator('#oxd-toaster_1')).toContainText('Successfully Saved', { timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Add Vacancy Valid", { body: screenshot, contentType: "image/png" });
});