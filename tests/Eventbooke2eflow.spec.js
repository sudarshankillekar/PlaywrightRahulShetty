const{expect,test} = require('@playwright/test');

const FIXED_TIME = new Date('2024-01-01T00:00:00Z').valueOf().toString();
const date = 23
test('Event booking e2e flow',async ({page})=>{
const now = (await page.evaluate(() => Date.now())).toString()
await page.goto('https://eventhub.rahulshettyacademy.com/login')    
await page.getByPlaceholder('you@email.com').fill('sudarshankillekar1998@gmail.com')
await page.getByLabel('Password').fill('98@Sudarshan98')
await page.locator('#login-btn').click()
await page.getByRole('link',{'name':'Browse Events →'}).isVisible()
await page.getByText('Admin').click()
await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
// await page.getByText('Manage Events').waitFor()
// await page.page.getByText('Manage Events').click()
// await page.getByText('Manage Events').click()
await page.locator('#event-title-input').fill('event for honey singh')
await page.getByPlaceholder('Describe the event…').fill('attending 500 plus pleople')
await page.locator('#category').selectOption('Concert')
await page.getByLabel('City').fill('Banglore')
await page.getByLabel('Venue').fill('Marriot')
// await page.locator("input[id='event-date-&-time']").click()
await page.getByText('Title*DescriptionCategory*').click();
await page.getByRole('textbox', { name: 'Event Date & Time*' }).click()
await page.getByLabel('Price ($)').fill('120')
await page.locator('add-event-btn').click()
await page.pause()

})