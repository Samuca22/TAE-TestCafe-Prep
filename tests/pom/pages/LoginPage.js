import { Selector, t } from "testcafe";

class LoginPage {
    
    constructor() {
        //Login inputs (by id)
        this.emailInput = Selector('input#email');
        this.passwordInput = Selector('input#password');

        // Login button (by type submit)
        this.loginButton = Selector('button[type="submit"]');

        // Input error function based on each input (to later use with ASSERTIONS -> eql)
        this.inputErrorMessage = (inputId) => Selector(`input#${inputId}`).parent('div').sibling('p');
    }

    // Getters
    // Return the inner text based on the input id passed as parameter
    async getInputError(inputId) {
        return this.inputErrorMessage(inputId).innerText;
    }


    // Setters
    async setEmail(email) {
        await t.typeText(this.emailInput, email);
    }

    async setPassword(password) {
        await t.typeText(this.passwordInput, password);
    }

    // Actions
    async clickLogin() {
        await t.click(this.loginButton);
    }
}

export default new LoginPage();