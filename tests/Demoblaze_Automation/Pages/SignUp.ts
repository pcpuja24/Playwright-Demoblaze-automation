import { Locator, Page } from '@playwright/test';

export class SignUpClass
{
//1. Defining the Properties
private readonly page: Page;
private readonly signUpLink: Locator;
private readonly usernameSignUp: Locator;
private readonly passwordSignUp: Locator;
private readonly signUpButton: Locator;

//2. Initializing the Element

constructor(page:Page)
{
 this.page = page;
 this.signUpLink = this.page.locator("#signin2");
 this.usernameSignUp = this.page.locator("#sign-username");
 this.passwordSignUp = this.page.locator("#sign-password");
 this.signUpButton = this.page.locator("div.modal-footer button", {hasText: 'Sign up'});
}
//3. create reusable methods
async navigateToSignUp()
{
   await this.signUpLink.click();
}

async fillUserNameSignUp(userName:string)
{
    await this.usernameSignUp.clear();
    await this.usernameSignUp.fill(userName);
}

async fillPasswordSignUp(password:string)
{
    await this.passwordSignUp.clear();
    await this.passwordSignUp.fill(password);
}

async submitSignUp()
{
    await this.signUpButton.click();
}

async signUp(un:string, pw:string): Promise<string>
{
 await this.navigateToSignUp();
 await this.fillUserNameSignUp(un);
 await this.fillPasswordSignUp(pw);

 const popupDialog = this.page.waitForEvent('dialog');
 await this.submitSignUp();
 const d = await popupDialog;
 const msg = d.message();
 d.accept();
 return msg;

}

}