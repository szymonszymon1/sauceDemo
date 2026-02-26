import { type Locator, type Page } from '@playwright/test'
import { BasePage } from './BasePage'

export class HeaderPage extends BasePage {
  readonly shoppingCartLink: Locator

  constructor(page: Page) {
    super(page)
    this.shoppingCartLink = page.getByTestId('shopping-cart-link')
  }

  async openCart(): Promise<void> {
    await this.shoppingCartLink.click()
  }
}
