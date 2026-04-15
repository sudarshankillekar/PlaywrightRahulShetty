const{expect,test } = require('@playwright/test')


test('pop out validations //hidden element//hover frames ',async ({page})=>{


await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
await expect(page.locator('#displayed-text')).toBeVisible()
await page.getByText('Hide').click()
await expect(page.locator('#displayed-text')).toBeHidden()
await page.on('dialog',dailog => dailog.accept());
await page.getByText('Confirm').click();
await page.locator('//div[@class="mouse-hover"]').hover()
// await page.getByText('Top').click()
const framesPage = page.frameLocator('courses-iframe');
await framesPage.locator("li a[href*='lifetime-access']:visible").click()
const textCheck = await framesPage.locator(('.text h2')).textContent();
console.log(textCheck.split(' ')[1])


})