import { test as base, type Browser, type Page } from '@playwright/test'
import { access, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { LoginPage } from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'
import { ENV } from '../config/env'

const AUTH_FILE = 'fixtures/.auth.json'

async function createAuthorizedStorageState(browser: Browser): Promise<void> {
  const context = await browser.newContext({ baseURL: ENV.BASE_URL })
  const page = await context.newPage()
  const loginPage = new LoginPage(page)

  await loginPage.goto()
  await loginPage.login(ENV.STANDARD_USER, ENV.PASSWORD)
  await page.waitForURL('**/inventory.html')
  await context.storageState({ path: AUTH_FILE })
  await context.close()
}

async function isAuthorizedStorageStateValid(browser: Browser): Promise<boolean> {
  const context = await browser.newContext({
    baseURL: ENV.BASE_URL,
    storageState: AUTH_FILE,
  })
  const page = await context.newPage()

  try {
    await page.goto('/inventory.html')
    await page.waitForURL('**/inventory.html', { timeout: 5000 })
    await page.getByTestId('inventory-item-name').first().waitFor({ timeout: 5000 })
    return true
  } catch {
    return false
  } finally {
    await context.close()
  }
}

async function ensureAuthorizedStorageState(browser: Browser): Promise<void> {
  let authStateExists = true
  try {
    await access(AUTH_FILE)
  } catch {
    authStateExists = false
  }

  await mkdir(dirname(AUTH_FILE), { recursive: true })

  if (authStateExists) {
    const isValid = await isAuthorizedStorageStateValid(browser)
    if (isValid) return
  }

  await createAuthorizedStorageState(browser)
}

type AuthFixtures = {
  authenticatedPage: Page
  loginPage: LoginPage
  inventoryPage: InventoryPage
}

const test = base.extend<AuthFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page))
  },

  authenticatedPage: async ({ browser }, use) => {
    await ensureAuthorizedStorageState(browser)
    const context = await browser.newContext({ storageState: AUTH_FILE })
    const page = await context.newPage()
    await use(page)
    await context.close()
  },
})

export const authorizedTest = test.extend<{ inventoryPage: InventoryPage }>({
  inventoryPage: async ({ browser }, use) => {
    await ensureAuthorizedStorageState(browser)

    const context = await browser.newContext({
      baseURL: ENV.BASE_URL,
      storageState: AUTH_FILE,
    })
    const page = await context.newPage()
    await page.goto('/inventory.html')
    await use(new InventoryPage(page))
    await context.close()
  },
})

export { test }
export { expect } from '@playwright/test'
