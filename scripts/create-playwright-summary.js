const fs = require('node:fs');
const path = require('node:path');

const inputFile = process.argv[2] || path.join('test-results', 'junit.xml');
const outputFile = process.argv[3] || path.join('test-results', 'playwright-summary.txt');
const xml = fs.readFileSync(inputFile, 'utf8');
const suiteMatch = xml.match(/<(testsuites|testsuite)\b([^>]*)>/i);

if (!suiteMatch) {
    throw new Error(`Could not find a JUnit testsuite in ${inputFile}.`);
}

const attributes = {};
for (const match of suiteMatch[2].matchAll(/([\w:-]+)="([^"]*)"/g)) {
    attributes[match[1]] = match[2];
}

function getCount(attribute) {
    const value = Number(attributes[attribute] || 0);
    if (!Number.isInteger(value) || value < 0) {
        throw new Error(`Invalid JUnit count for "${attribute}": ${attributes[attribute]}`);
    }
    return value;
}

const total = getCount('tests');
const failed = getCount('failures') + getCount('errors');
const skipped = getCount('skipped');
const passed = total - failed - skipped;

if (passed < 0) {
    throw new Error('JUnit test counts are inconsistent.');
}

const summary = [
    'Playwright Test Summary',
    `Total: ${total}`,
    `Passed: ${passed}`,
    `Failed: ${failed}`,
    `Skipped: ${skipped}`
].join('\r\n');

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, `${summary}\r\n`, 'utf8');
