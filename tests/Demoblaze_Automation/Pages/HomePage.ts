import { Locator, Page } from '@playwright/test';

export class HomePageClass
{
    private readonly page:Page;
    private readonly productLinks: Locator;
    private readonly addToCartButton: Locator;
    private readonly cartLink:Locator;
    private readonly categoryLinks:Locator;

    constructor(page:Page)
    {
      this.page = page;
    this.productLinks = this.page.locator("div#tbodyid h4 a");
    this.addToCartButton = this.page.locator("a", {hasText: 'Add to cart'});
    this.cartLink = this.page.locator("#cartur");
    this.categoryLinks = page.locator('#itemc');
    }
    async navigateToCart()
    {
       await this.cartLink.click(); 
    }

      // Select product category
    async selectCategory(category: string){

        await this.categoryLinks.filter({
            hasText: category
        }).click();
    }


    async addProductIntoCart(pn:string)
    {
     await this.selectProductByName(pn);
     const popupDialog = this.page.waitForEvent('dialog');
     await this.addToCartButton.click();
     const d = await popupDialog;
     const msg = d.message();
      await d.accept();
      return msg;
    }

    async selectProductByName(productName: string)
    {
        const product = this.productLinks.filter({hasText: productName});
        await product.first().waitFor({
            state: 'visible',
            timeout: 10000
        });

        if (await product.count() === 0) {
            throw new Error(`Product not found: ${productName}`);
        }

        await product.first().click();
    }
}