const{expect,test} = require('@playwright/test')



test('practice locators',async({page})=>{

   await page.goto('https://rahulshettyacademy.com/angularpractice/');
   await page.getByLabel('Check me out if you Love IceCreams!').check();
   await page.getByLabel('Gender').selectOption('Female');
   await page.getByLabel('Student').check();
   await page.getByPlaceholder('Password').fill('sudarshan')
   await page.getByRole('Button',{name:'Submit'}).click()
   await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
   await page.getByRole('link',{name:'Shop'}).click();
   await page.locator('app-card').filter({hasText:'Blackberry'}).getByRole('button').click();
   await page.pause();
  



})