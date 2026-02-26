import { chromium } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { ENV } from './env'

async function globalSetup(): Promise<void> {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  const page = await context.newPage()

  await page.goto(ENV.BASE_URL, { waitUntil: 'domcontentloaded' })

  const loginPage = new LoginPage(page)
  await loginPage.login(ENV.STANDARD_USER, ENV.PASSWORD)

  await context.storageState({ path: 'fixtures/.auth.json' })
  await browser.close()
}

export default globalSetup
