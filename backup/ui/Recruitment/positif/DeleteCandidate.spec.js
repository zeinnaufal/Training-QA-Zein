// Standarisasi Boilerplate Code - VERSI STABIL FINAL (Locator Dashboard Fixed)
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';

test('Berhasil menghapus candidate yang telah ditambahkan', async ({ page, browserName }, testInfo) => {
  ReportingApi.setTestCaseId('TS-UI-RECRUIT-008');
  ReportingApi.setDescription(`
Test Step :
1. Buka halaman OrangeHRM
2. Login (ditangani global-setup via storageState)
3. Klik Recruitment > Candidates
4. Cari candidate
5. Klik icon delete + Yes, Delete
6. Sistem menampilkan Successfully Deleted
  `);
  ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);

  // Session sudah di-inject via storageState — tidak perlu login manual
  await page.goto(process.env.WEB_URL, { waitUntil: 'domcontentloaded' });

  // FIX: waitForURL wajib dikembalikan — tanpanya page masih di login
  // ("Session Expired") ketika storageState sudah expire atau belum redirect
  await page.waitForURL('**/dashboard/index', { timeout: 30000 });

  // === Navigasi & Hapus Candidate ===
  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('button', { name: 'Search' }).click();

  await page.locator('i.oxd-icon.bi-trash').first().click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();

  await expect(page.locator('#oxd-toaster_1')).toContainText('Successfully Deleted', { timeout: 15000 });

  const screenshot = await page.screenshot();
  await testInfo.attach("Screenshot - Delete Candidate", { body: screenshot, contentType: "image/png" });
});