const{test,expect,browser} = require('@playwright/test');




test.only('switching of windows & tabs' ,async ({browser}) =>
    {
     
     const context =  await browser.newContext();
     const page = await context.newPage();
     
     await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
     const doc = page.locator("[href*='doc']")
     const [newPage] =  await Promise.all([context.waitForEvent('page'),doc.click(),])
     const text = await newPage.locator('.red').textContent();
     const arrayOfTest = text.split('@')
     const emailaddress = arrayOfTest[1].split(' ')[0]
     console.log(emailaddress);
    
     await page.locator('#username').fill(emailaddress)
     page.pause
     

    })