import { Locator, Page } from '@playwright/test';

export class PlaceOrder{
private readonly page: Page;
private readonly placeOrderLink: Locator;
private readonly name: Locator;
private readonly country: Locator;
private readonly city: Locator;
private readonly creditCard: Locator;
private readonly month: Locator;
private readonly year: Locator;
private readonly purchaseButton: Locator;
private readonly confirmationMessage: Locator;

constructor(page:Page){
    this.page = page;
    this.placeOrderLink = page.locator("button", {hasText: 'Place Order'});
    this.name = page.locator("#name");
    this.country = page.locator("#country");
    this.city = page.locator("#city");
    this.creditCard = page.locator("#card");
    this.month = page.locator("#month");
    this.year = page.locator("#year");
    this.purchaseButton = page.locator("button", {hasText: 'Purchase'});
    this.confirmationMessage = page.locator(".sweet-alert");
}

async ClickPlaceOrder()
{
    await this.placeOrderLink.click();
}

async fillCustomerDetails(cName:string, cCountry:string, cCity:string, cardNumber:string, 
    expiryMonth:string, expirYear:string)
    {
       await this.name.fill(cName);
       await this.country.fill(cCountry);
       await this.city.fill(cCity);
       await this.creditCard.fill(cardNumber);
       await this.month.fill(expiryMonth);
       await this.year.fill(expirYear);
    }

 async purchaseOrder()
 {
    await this.purchaseButton.click();
 }  
 
 async getConfirmationMessage(): Promise<string | null>
 {
    return await this.confirmationMessage.textContent();
 }

async closeConfirmation() {
    await this.confirmationMessage.getByRole('button', { name: 'OK' }).click();
    }
}