import { Locator, Page } from '@playwright/test';

export class LoginClass
{
//1. Defining the Properties
private readonly page: Page;
private readonly loginLink: Locator;
private readonly usernameLogin: Locator;
private readonly passwordLogin: Locator;
private readonly loginButton: Locator;

//2. Initializing the Element

constructor(page:Page)
{
 this.page = page;
 this.loginLink = this.page.locator("#login2");
 this.usernameLogin = this.page.locator("#loginusername");
 this.passwordLogin = this.page.locator("#loginpassword");
 this.loginButton = this.page.locator("div.modal-footer button", {hasText: 'Log in'});
}
//3. create reusable methods
async navigateToLogin()
{
   await this.loginLink.click();
}

async fillUserNameLogin(userName:string)
{
    await this.usernameLogin.clear();
    await this.usernameLogin.fill(userName);
}

async fillPasswordLogin(password:string)
{
    await this.passwordLogin.clear();
    await this.passwordLogin.fill(password);
}

async submitLogin()
{
    await this.loginButton.click();
}

async login(un:string, pw:string)
{
 await this.navigateToLogin();
 await this.fillUserNameLogin(un);
 await this.fillPasswordLogin(pw);
 await this.submitLogin();
}

}