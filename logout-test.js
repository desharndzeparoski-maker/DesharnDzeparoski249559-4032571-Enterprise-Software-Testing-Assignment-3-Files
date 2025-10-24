import { Selector } from 'testcafe';

fixture`F14 - User Login & Logout Test`
    .page`https://ecommerce-playground.lambdatest.io/index.php?route=account/login`
    .beforeEach(async t => {
        await t.maximizeWindow(); // Ensure all elements are visible
    });

test('User can log in and then log out successfully', async t => {
    // --- Selectors ---
    const emailInput = Selector('#input-email');
    const passwordInput = Selector('#input-password');
    const loginButton = Selector('input[value="Login"]');
    const accountHeader = Selector('h2').withText('My Account');
    const myAccountMenu = Selector('a.nav-link').withText('My account');
    //const logoutLink = Selector('a').withText('Logout');
    const logoutHeader = Selector('h1').withText('Account Logout');

    const userEmail = 'PeerOscar.Personal@gmail.com';
    const userPassword = 'Happy_Hacker';

    // --- Step 1: Log in ---
    await t
        .typeText(emailInput, userEmail, { paste: true })
        .typeText(passwordInput, userPassword, { paste: true })
        .click(loginButton)
        .expect(accountHeader.exists)
        .ok('❌ Login failed! User did not reach the My Account page', { timeout: 10000 });

    console.log('✅ Login successful!');

// --- Step 2: Log out ---
    const logoutLink = Selector('a.list-group-item').withText('Logout');

    await t
      //  .hover(myAccountMenu)           // Hover to reveal the dropdown if needed
     //   .scrollIntoView(logoutLink)     // Scroll to make sure it is visible
        .click(logoutLink)              // Click the logout link
        .expect(logoutHeader.exists)
        .ok('❌ Logout failed! User did not reach the Account Logout page', { timeout: 10000 });

    console.log('✅ Logout successful!');

});
