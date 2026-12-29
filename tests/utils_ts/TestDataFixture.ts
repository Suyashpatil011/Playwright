import{ test as base } from '@playwright/test';
interface TestDataFixture {
    username : string
    password : string; 
    productName : string;
    countryName : string;
}

export const customTest = base.extend<{testDataFixture : TestDataFixture}>
({
    testDataFixture: async ({}, use) => {
        await use({
            username: "anshika@gmail.com",
            password: "Iamking@000",
            productName: "ADIDAS ORIGINAL",
            countryName: "Australia"
        });
    }
});