import { ClientFunction } from "testcafe"
import LoginPage from "../pages/LoginPage"
import StorePage from "../pages/StorePage"

fixture `Login Tests`
.page `https://practice.qabrains.com/ecommerce/login`;

//TC01: Empty email and password fields
test('TC01: Empty email and password fields', async t => {

    await LoginPage.clickLogin();

    await t.expect(await LoginPage.getInputError('email')).eql('Email is a required field');
    await t.expect(await LoginPage.getInputError('password')).eql('Password is a required field');
});

//TC02: Invalid email format
test.skip('TC02: Invalid email format', async t => {

    await LoginPage.setEmail('invalid_email.com');
    await LoginPage.setPassword('Password123');

    await LoginPage.clickLogin();

    await t.expect(await LoginPage.getInputError('email')).eql('Email must be a valid email', { timeout: 2000 });
});

//TC03: Incorrect email and password
test('TC03: Incorrect email and password', async t => {

    await LoginPage.setEmail('incorrect_email@gmail.com');
    await LoginPage.setPassword('IncorrectPassword');

    await LoginPage.clickLogin();

    await t.expect(await LoginPage.getInputError('email')).eql('Username is incorrect.');
    await t.expect(await LoginPage.getInputError('password')).eql('Password is incorrect.');
});

//TC04: Successful login
test('TC04: Successful login', async t => {
    // Step 1 - Enter valid email and password
    await LoginPage.setEmail('practice@qabrains.com');
    await LoginPage.setPassword('Password123');

    await LoginPage.clickLogin();

    await t.wait(2000);
    await t.expect(await StorePage.headerButton.child('span').withExactText('practice@qabrains.com').exists).ok();
});