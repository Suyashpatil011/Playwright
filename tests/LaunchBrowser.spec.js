const{test, expect} = require("@playwright/test");

test('Launch browser' , async({page})=> {
    
    page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    page.pause();

})
