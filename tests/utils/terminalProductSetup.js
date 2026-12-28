const readline = require('node:readline');

const availableProducts = [
    'ADIDAS ORIGINAL',
    'ZARA COAT 3',
    'iphone 13 pro',
    'Practice T-Shirt',
    'Iphone',
    'API ORDER FIXTURE'
];

module.exports = async function terminalProductSetup() {
    if (!process.argv.some((argument) => argument.includes('TerminalData'))) {
        return;
    }

    if (process.env.PRODUCT_NAME) {
        return;
    }

    if (!process.stdin.isTTY) {
        throw new Error(
            'Interactive product selection requires a terminal. Run `npm run test:terminal-product`.'
        );
    }

    console.log('Available products:');
    availableProducts.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });

    const prompt = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    const answer = await new Promise((resolve) => {
        prompt.question('Select a product by number or exact name: ', resolve);
    });
    prompt.close();

    const selection = answer.trim();
    const selectedIndex = Number(selection) - 1;
    const productName = Number.isInteger(selectedIndex) && selectedIndex >= 0
        ? availableProducts[selectedIndex]
        : selection;

    if (!availableProducts.includes(productName)) {
        throw new Error('Choose a product from the list above.');
    }

    process.env.PRODUCT_NAME = productName;
};
