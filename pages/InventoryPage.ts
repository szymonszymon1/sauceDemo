import { type Page, type Locator } from '@playwright/test'
import { BasePage } from './BasePage'

export class InventoryPage extends BasePage {
  private readonly productTitles: Locator
  private readonly addToCartButtons: Locator

  constructor(page: Page) {
    super(page)
    this.productTitles = page.getByTestId('inventory-item-name')
    this.addToCartButtons = page.locator('[data-test*="add-to-cart"]')
  }

  private async getProductIndex(title: string): Promise<number> {
    const titles = await this.productTitles.allInnerTexts()
    const index = titles.indexOf(title)
    if (index === -1) throw new Error(`Product "${title}" not found`)
    return index
  }

  async addToCartByTitle(title: string): Promise<void> {
    const index = await this.getProductIndex(title)
    await this.addToCartButtons.nth(index).click()
  }
}
