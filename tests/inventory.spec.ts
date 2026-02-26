import { authorizedTest, expect } from '../fixtures/auth.fixture'
import { HeaderPage } from '../pages/HeaderPage'
import { CartPage } from '../pages/CartPage'

authorizedTest.describe('Inventory', () => {
  authorizedTest('Add product to cart @smoke', async ({ inventoryPage }) => {
    const headerPage = new HeaderPage(inventoryPage.page)

    await inventoryPage.addToCartByTitle('Sauce Labs Backpack')

    await expect(headerPage.shoppingCartLink).toContainText('1')
  })

  authorizedTest('Start the checkout process @smoke', async ({ inventoryPage }) => {
    const headerPage = new HeaderPage(inventoryPage.page)
    const cartPage = new CartPage(inventoryPage.page)

    await inventoryPage.addToCartByTitle('Sauce Labs Bike Light')
    await expect(headerPage.shoppingCartLink).toContainText('1')

    await headerPage.openCart()
    await expect(inventoryPage.page).toHaveURL(/\/cart/)

    await cartPage.checkout()
    await expect(inventoryPage.page).toHaveURL(/\/checkout-step-one/)
  })
})
