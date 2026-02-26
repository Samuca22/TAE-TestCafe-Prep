import { Selector, t } from "testcafe";
import { cleanPriceString, getTotalItemsCount, getLastGridItemIndex } from "../../../helpers/utils";


class StorePage {
    constructor() {
        this.headerButton = Selector('header#ecommerce-header').find('button'); // find() method is used to find a descendant element (equival to xpath "Descendant")
        this.logoutButton = Selector('div').withText('Log out').parent('button');
        this.filterButton = Selector('div#product-sort').find('button[role="combobox"]');
        this.gridItemPrice = (itemIndex) => Selector('div.products').child('div').nth(itemIndex).child('div').child('span');
    } 

    // Getters
    async getLoggedInUser() {
        return this.headerButton.child('span').innerText;
    }

    // Get the clean price parsed as float
    async getGridItemCleanPrice(itemIndex) {
        return cleanPriceString(await this.gridItemPrice(itemIndex).innerText);
    }

    // call the utils directly if needed
    async totalItemsCount(selector) {
        return getTotalItemsCount(selector);
    }

    async lastGridItemIndex(selector) {
        return getLastGridItemIndex(selector);
    }

    // Actions
    async clickLogout() {
        await t.click(this.headerButton);
        await t.click(this.logoutButton);

        // Click the second button in the dialog => Logout button
        await t.click(Selector('div[role="dialog"]').find('button').nth(1));
    }
    
    async clickFilterOption(index){
        await t.click(this.filterButton);
        // Select specified item index
        await t.click(Selector('div[cmdk-group-items]').child('div').nth(index));
    }

    async comparePrices(){
        // Get the first item price string and clean it
        const firstPriceStr = await this.getGridItemCleanPrice(0);
        // Get the last element in the grid
        const lastItemIndex = await getLastGridItemIndex(Selector('div.products').child('div'));
        // Scroll to the last element
        await t.scrollIntoView(this.gridItemPrice(lastItemIndex));

        // Clean the last element's price
        const lastPriceStr = await this.getGridItemCleanPrice(lastItemIndex);
        
        // Parse the values from string to float for later comparison
        const firstItemPrice = parseFloat(firstPriceStr);
        const lastItemPrice = parseFloat(lastPriceStr);

        // Compare values => first is higher than the last
        await t.expect(firstItemPrice).gte(lastItemPrice);

        console.log(firstItemPrice + ' >= ' + lastItemPrice);
    }
}
export default new StorePage();