import { test, expect } from '../fixtures/auth.fixture'
import { ENV } from '../config/env'
import { HeaderPage } from '../pages/HeaderPage'

test.describe('Login', () => {
  test('Login to Sauce Demo as standard user @smoke', async ({ loginPage, inventoryPage }) => {
    const headerPage = new HeaderPage(inventoryPage.page)

    await loginPage.goto()
    await loginPage.login(ENV.STANDARD_USER, ENV.PASSWORD)

    await expect(inventoryPage.page).toHaveURL('/inventory.html')
    await expect(headerPage.shoppingCartLink).toBeVisible()
  })

  test('Try to login to Sauce Demo as locked user @regression', async ({ loginPage }) => {
    await loginPage.goto()
    await loginPage.login(ENV.LOCKED_USER, ENV.PASSWORD)

    await expect(loginPage.errorButton).toBeVisible()
  })
})
