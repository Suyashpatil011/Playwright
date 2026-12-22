import { expect,test } from "@playwright/test";

test('Locator Practice', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //using regular x path
    const name = await page.locator("//input[@name='email']")
    await name.fill("Suyash");
    console.log(await name.inputValue());
    //using getbyplaceholder
    const pass = page.getByPlaceholder('Password');
    await pass.fill("Suyash@001");
    console.log(await pass.inputValue())
    //using getbyrole
    const checkbox = page.
    getByRole("checkbox",{name : 'Check me out if you Love IceCreams!'});

    await checkbox.check();
    if(await checkbox.isChecked()){
        console.log("Button is checked");
    }else{
        console.log("Button is not checked");
    }
     await checkbox.uncheck();
    if(await checkbox.isChecked()){
        console.log("Button is checked");
    }else{
        console.log("Button is unchecked");        
    }
});

