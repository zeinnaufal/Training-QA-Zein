
// Standarisasi Boilerplate Code
import { test, expect } from '@playwright/test';
import { ReportingApi } from '@reportportal/agent-js-playwright';
import path from 'path';

//baris ini berfungsi untuk menggunakan data testing
const devTestData = JSON.parse(JSON.stringify(require('../../../../data/dev/dataDev.json')));
const dataDevAdd = devTestData.MENU_PIM.ADDEMPLOYEE;
// const dataDevUpdate = devTestData.MENU_PIM.UPDATEEMPLOYEE;

const qaTestData = JSON.parse(JSON.stringify(require('../../../../data/qa/dataQa.json')));
const dataQaAdd = qaTestData.MENU_PIM.ADDEMPLOYEE;
// const dataQaUpdate = qaTestData.MENU_PIM.UPDATEEMPLOYEE;


test('Berhasil create employee', async ({ page, browserName }, testInfo) => {
    //baris ini berfungsi untuk menginputkan data scenario id yang ada di test case
    ReportingApi.setTestCaseId('TS-UI-KARYAWAN-PIM-001');
    //baris ini berfungsi untuk menginputkan data test step yang ada di test case
    ReportingApi.setDescription(`
            Test Step :
            1. Visit ke url OrangeHRM
            2. Klik menu PIM
            3. Klik button Add
            4. Input Kredensial
            5. Klik button Save
        `);
    ReportingApi.addAttributes([{ key: 'browser', value: browserName }]);
    let testData = dataDevAdd;
    if (process.env.ENV === 'qa') {
        testData = dataQaAdd;
    }
    await page.goto(process.env.WEB_URL);

    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('button', { name: ' Add' }).click();
    const filePath = path.resolve(testData.employeephoto);

    await page.locator('input[type="file"]').setInputFiles(filePath)
    await page.getByRole('textbox', { name: 'First Name' }).fill(testData.employeefirstname);
    await page.getByRole('textbox', { name: 'Middle Name' }).fill(testData.employeemiddlename);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(testData.employeelastname);
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Successfully Saved')).toBeVisible();

    const screenshot = await page.screenshot();
    await testInfo.attach("Screenshot", {
        body: screenshot,
        contentType: "image/png",
    });
});
