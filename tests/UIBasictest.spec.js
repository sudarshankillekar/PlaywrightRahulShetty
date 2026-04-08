const {test, expect} = require('@playwright/test');

test('browser context playwright test',async ({browser})=>{

     const context = await browser.newContext();
     const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

});

test('openeing browser with page',async({page})=>{

await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const title =  await page.title();
console.log(title)
await expect(page).toHaveTitle(title);


});

test('verify incorrect username password error message',async ({page})=>{

   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await page.locator('#username').fill('sudarshankillekarnkn@gmail.com');
   await page.locator('#password').fill('test');
   await page.locator('#signInBtn').click();
   const errormessage =   await page.locator('[Style*="block"]').textContent();
   expect(errormessage).toContain('Incorrect username/password.');
   console.log(errormessage)
})


test('login with correct credentials and verify for dashboard message',async({page})=>{
 
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await page.locator('#username').fill('rahulshettyacademy');
   await page.locator('#password').fill('Learning@830$3mK2');
   await page.locator('#signInBtn').click();
   console.log(await page.locator('.card-body a').first().textContent());
   console.log(await page.locator('.card-body a').allTextContents());

})

test('registration flow' ,async ({page})=>{

   await page.goto('https://rahulshettyacademy.com/client/#/auth/register');  
   await page.locator('#firstName').fill('sudarshan')
   await page.locator('#lastName').fill('killekar')
   await page.locator('#userEmail').fill('sudarshankillekar98@gmail.com');
   await page.locator('#userMobile').fill('8904356647');
   await page.locator('//div//label//following-sibling::select').selectOption('Engineer');
   await page.locator('//input[@value = "Male"]').click();
//    await page.getByLabel('Male').check();
   await page.locator('#userPassword').fill('killekar');
   await page.locator('#confirmPassword').fill('killekar');
   await page.getByRole('checkbox').check();
   await page.locator('#login').click()
   await page.pause();


})

test.only('verify for blinking link',async({page})=>{

   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   const doc = page.locator("[href*='doc']") 
   await expect(doc).toHaveAttribute("class","blinkingText");


})

