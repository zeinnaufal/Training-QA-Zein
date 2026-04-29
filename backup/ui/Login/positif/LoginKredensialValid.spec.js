// Standarisasi Boilerplate Code - Versi Stabil untuk Chromium, Firefox, dan WebKit
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

/** Clear session hanya untuk test login */
test.use({ storageState: { cookies: [], origins: [] } });

test('Login menggunakan kredensial yang benar', async ({ page, browserName }, testInfo) => {
  //baris ini berfungsi untuk menginputkan data scenario id yang ada di test case
  ReportingApi.setTestCaseId('TS-UI-LOGIN-001');
  //baris ini berfungsi untuk menginputkan data test step yang ada di test case
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman login OrangeHRM
      2. Masukkan username Admin
      3. Masukkan password yang benar (admin123)
      4. Klik tombol Login
      5. Berhasil masuk ke halaman Dashboard
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  // Alur berpikir manusia:
  // 1. Navigasi ke halaman login
  // 2. Tunggu halaman sepenuhnya loaded
  // 3. Gunakan locator textbox yang paling reliable
  // 4. Tunggu heading Dashboard muncul (bukan hanya visible)
  // 5. Ambil screenshot sebagai bukti

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USERNAME1);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  await page.getByRole('button', { name: 'Login' }).click();

  // Validasi yang lebih stabil di semua browser
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Login Berhasil Dashboard", {
    body: screenshot,
    contentType: "image/png",
  });
});