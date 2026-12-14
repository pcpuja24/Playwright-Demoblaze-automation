import { Locator, Page } from '@playwright/test';

export class CartClass
{
    private readonly page: Page;
  private readonly productRows: Locator;
  private readonly totalPrice: Locator;
  private readonly productNameCells: Locator;
  private readonly totalPrice: Locator;
  private readonly deleteButtons: Locator;
   constructor(page: Page) {
    this.page = page;
    this.productRows = page.locator('#tbodyid tr');
    this.productNameCells = page.locator('#tbodyid tr td:nth-child(2)');
    this.totalPrice = page.locator('#totalp');
    this.deleteButtons = page.locator('#tbodyid tr td:last-child a');
  }
  async isProductInCart(productName: string) {
    const productNames = await this.productNameCells.all()

    for (const product of productNames) {
      const name = (await product.textContent())?.trim();
      if (name === productName) {
        return true;
      }
    }

    return false;
  }
async deleteCartItem(productName: string): Promise<void> {
    const count = await this.productRows.count();
    for (let i = 0; i < count; i++) {
      const row = this.productRows.nth(i);
      const cellText = await row.textContent();
      if (cellText && cellText.includes(productName)) {
        await row.getByRole('link', { name: 'Delete' }).click();
        await row.waitFor({ state: 'detached' });
        break;
      }
    }
  }

  async getTotalPrice(){

        return await this.totalPrice.textContent();
    }
   // Wait methods
  async waitForCartToLoad() {
    await this.page.waitForSelector('#tbodyid tr', { state: 'visible' });
  }


}