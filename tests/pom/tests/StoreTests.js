import { ClientFunction, Selector } from 'testcafe';
import StorePage from '../pages/StorePage';
import LoginPage from '../pages/LoginPage';
import { getTotalItemsCount } from '../../../helpers/utils';

fixture `Store Tests`
.page `https://practice.qabrains.com/ecommerce`
.beforeEach(async t => {
    await LoginPage.setEmail('practice@qabrains.com');
    await LoginPage.setPassword('Password123');
    await LoginPage.clickLogin();

    await t.wait(3000);
});


//TC01: Verify that the logged in user is displayed in the header
test.skip
('TC01 - Verify user logged in', async t => {

    await t.expect(await StorePage.getLoggedInUser()).eql('practice@qabrains.com')
    console.log('Logged user => ' + await StorePage.getLoggedInUser());
});

//TC02: Logout
test.skip
('TC02: Logout user', async t => {
    // Get user email from header element
    const user = await StorePage.getLoggedInUser(); //Note to self: Need to get the username while still in the storePage

    await StorePage.clickLogout();

    console.log(user + ' logged out');
    await t.wait(2000);
});

//TC03: Order prices high -> low
test('TC03: Order prices high -> low', async t => {
    // Get grid items
    const productsGrid = Selector('div.products');
    const totalItems = await getTotalItemsCount(productsGrid.child('div'));

    console.log('Total items in grid = ' + totalItems);

    await StorePage.clickFilterOption(3);
    await StorePage.comparePrices(totalItems);

});