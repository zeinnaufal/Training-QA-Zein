
// Standarisasi Boilerplate Code
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

/** script berikut berfungsi untuk clear session.
 *  script ini harus dihapus disemua file,
 *  kecuali file untuk modul login dan register
 */
test.use({ storageState: { cookies: [], origins: [] } });

test('Login Tanpa menggunakan username dan password', async ({ page, browserName }, testInfo) => {
  //baris ini berfungsi untuk menginputkan data scenario id yang ada di test case
  ReportingApi.setTestCaseId('TS-UI-KARYAWAN-LOGIN-003');
  //baris ini berfungsi untuk menginputkan data test step yang ada di test case
  ReportingApi.setDescription(`
      Test Step :
      1. Visit ke url OrangeHRM
      2. Langsung klik button Login tanpa menginputkan username dan password
      3. User tidak berhasil login dan tertahan di halaman login
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);
  await page.goto(process.env.WEB_URL);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('form')).toContainText('Required');

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot", {
    body: screenshot,
    contentType: "image/png",
  });
});