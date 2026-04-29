// Standarisasi Boilerplate Code - Versi Stabil Negative Test
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

/** Clear session hanya untuk test login */
test.use({ storageState: { cookies: [], origins: [] } });

test('Login dengan username huruf kecil semua - diharapkan gagal', async ({ page, browserName }, testInfo) => {
  //baris ini berfungsi untuk menginputkan data scenario id yang ada di test case
  ReportingApi.setTestCaseId('TS-UI-LOGIN-005');
  //baris ini berfungsi untuk menginputkan data test step yang ada di test case
  ReportingApi.setDescription(`
      Test Step :
      1. Buka halaman login OrangeHRM
      2. Masukkan username dengan huruf kecil yang salah (bukan 'admin')
      3. Masukkan password yang benar
      4. Klik tombol Login
      5. Validasi login gagal dan muncul pesan error
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  await page.goto(process.env.WEB_URL);
  await page.waitForLoadState('domcontentloaded');

  // Menggunakan username huruf kecil yang SALAH agar test tetap negative
  await page.getByRole('textbox', { name: 'Username' }).fill('adminn'); // salah satu huruf
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PASSWORD1);
  await page.getByRole('button', { name: 'Login' }).click();

  // Validasi error message menggunakan locator yang paling stabil di OrangeHRM
  await expect(page.locator('div.oxd-alert-content')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('div.oxd-alert-content')).toContainText('Invalid credentials');

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Login Lowercase Username Gagal", {
    body: screenshot,
    contentType: "image/png",
  });
});