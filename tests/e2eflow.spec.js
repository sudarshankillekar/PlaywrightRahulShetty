const{expect,test}= require('@playwright/test')

test('registration flow' ,async ({page})=>{

   await page.goto('https://rahulshettyacademy.com/client/#/auth/register');  
   await page.locator('#firstName').fill('sudarshan')
   await page.locator('#lastName').fill('killekar')
   await page.locator('#userEmail').fill('sudarshankillekar98@gmail.com');
   await page.locator('#userMobile').fill('8904356647');
   await page.locator('//div//label//following-sibling::select').selectOption('Engineer');
   await page.locator('//input[@value = "Male"]').click();
   expect(page.locator('//input[@value = "Male"]')).toBeChecked();
   await page.locator('#userPassword').fill('98@Killekar');
   await page.locator('#confirmPassword').fill('98@Killekar');
   await page.getByRole('checkbox').check();
   await page.locator('#login').click()
   await page.pause();

})

test.only('end to end ecommerce flow',async({page})=>{
   
   const productName = "ZARA COAT 3" 
   const product = page.locator('.card-body') 
   await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
   await page.locator('#userEmail').fill('sudarshankillekar98@gmail.com'); 
   await page.locator('#userPassword').fill('98@Killekar')
   await page.locator('#login').click();
   await page.locator('//div[@class="card"]//div//h5').first().waitFor();
   const data =  await page.locator('//div[@class="card"]//div//h5').allInnerTexts();
   console.log(data)

   const count  = await product.count();

   for(let i = 0 ;i<count;++i){
     if(await product.nth(i).locator('b').textContent()=== productName)
        {
        await  product.nth(i).locator('text= Add To Cart').click();
        break;
        }
   }

  await page.locator('[routerlink*="/dashboard/cart"]').click();
  await page.locator('div li').first().waitFor();
  const bool =  await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
  expect(bool).toBeTruthy();
  await page.getByRole('button',{name:/Checkout/i}).click()
  await page.locator("//div[text()='Credit Card Number ']//following-sibling::input").fill('4542 9931 9292 2293');
  await page.locator("//div[text()='CVV Code ']//following-sibling::input").fill('123')
  await page.locator("//div[text()='Name on Card ']//following-sibling::input").fill('Sudarshan killekar')
  await page.locator("//div[text()='Apply Coupon ']//following-sibling::input").fill('rahulshettyacademy')
  await page.getByRole('button',{name:/Apply Coupon/i }).click()
  const bool1 = page.locator("'text='* Coupon Applied'").isVisible()
  expect(bool1).toBeTruthy();
  await page.locator('//div//div//label//following-sibling::input').fill('sudarshankillekar1998@gmail.com')
  await page.locator('[placeholder*="Select Country"]').pressSequentially('ind')

  const dropdown = page.locator('.ta-results');
  await dropdown.waitFor();
  const Optionscount =    await dropdown.locator('button').count();
  
  for(let i = 0 ;i<Optionscount;++i){
  
    const text =   await dropdown.locator('button').nth(i).textContent();

    if(text === ' India')
        {
        await dropdown.locator('button').nth(i).click();
        break;
        }

    }

    await page.locator('text=Place Order ').click()

    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ")
    const orderid =  await page.locator('.em-spacer-1 .ng-star-inserted ').textContent();
    console.log(orderid)
    await page.locator('button[routerlink*="/dashboard/myorders"]').click(); 

    await page.locator('tbody').waitFor()
    
    const rows =    await page.locator('tbody tr');
    
    for(let i = 0 ;i<await rows.count();++i){

      const Roworderawait = await rows.nth(i).locator('th').textContent();

    if(orderid.includes(Roworderawait))
        {
        await rows.nth(i).locator('button').first().click()
        break;
        }
    }

    const orderIddetails =  await page.locator("//div[@class = 'col-text -main']").textContent();
     expect(orderid.includes(orderIddetails)).toBeTruthy();
   
   
    await page.pause();
   
} )

