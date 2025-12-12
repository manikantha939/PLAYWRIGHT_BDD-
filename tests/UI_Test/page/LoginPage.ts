import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
    readonly my_account_Btn:Locator;
    readonly email_box:Locator;
    readonly password_box:Locator;
    readonly submit_Btn:Locator;
    
    constructor(page:Page){
        super(page);
        this.my_account_Btn=page.locator('span').filter({ hasText: 'My account' }).last();
        this.email_box=page.locator('#input-email');
        this.password_box=page.locator('#input-password');
        this.submit_Btn=page.locator("input[value='Login']");
    }

    async navigateToURL(url:string){
        await this.page.goto(url);
    }

    async clickMyAccount(){
        await this.my_account_Btn.click();
    }

    async enterEmailAddress(emailAddress:string){
        await this.email_box.fill(emailAddress);
    }

    async enterPassword(password:string){
        await this.password_box.fill(password);
    }

    async submitForm(){
        await this.submit_Btn.click();
    }
}