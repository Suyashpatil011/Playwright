const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const reportFile = path.resolve(process.argv[2] || path.join('allure-report', 'index.html'));
const pdfFile = path.resolve(process.argv[3] || path.join('allure-report', 'allure-overview.pdf'));

if (!fs.existsSync(reportFile)) {
    throw new Error(`Allure report was not found: ${reportFile}`);
}

async function createPdf() {
    const browser = await chromium.launch({ headless: true });

    try {
        const page = await browser.newPage({
            viewport: { width: 1600, height: 1200 },
            deviceScaleFactor: 1
        });

        await page.goto(pathToFileURL(reportFile).href, { waitUntil: 'load' });
        await page.waitForFunction(
            () => {
                const text = document.body?.innerText || '';
                return text.includes('Overview') && text.includes('test case');
            },
            null,
            { timeout: 30000 }
        );

        await page.pdf({
            path: pdfFile,
            format: 'A4',
            landscape: true,
            printBackground: true
        });
    } finally {
        await browser.close();
    }

    if (!fs.existsSync(pdfFile) || fs.statSync(pdfFile).size === 0) {
        throw new Error(`Allure PDF was not created: ${pdfFile}`);
    }
}

createPdf().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
