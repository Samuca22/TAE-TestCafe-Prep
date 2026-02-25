import { Selector } from "testcafe";


class StorePage {
    constructor() {
        this.headerButton = Selector('header#ecommerce-header').find('button'); // find() method is used to find a descendant element (equival to xpath "Descendant")
        this.logoutButton = Selector('div').withText('Log out').parent('button');
    }

    async clickLogout() {
        await t.click(this.headerButton);
        await t.click(this.logoutButton);
    }
}
export default new StorePage();