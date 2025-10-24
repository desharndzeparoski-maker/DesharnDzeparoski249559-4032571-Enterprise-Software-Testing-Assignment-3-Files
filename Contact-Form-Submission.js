import { Selector } from 'testcafe';

fixture('F11 - Contact Form Submission')
    .page('https://ecommerce-playground.lambdatest.io/index.php?route=information/contact')
    .beforeEach(async t => {
        await t.maximizeWindow();
    })
    .skipJsErrors(true); 

test('User can submit an enquiry via Contact Us page', async t => {
    // --- Selectors ---
    const nameInput = Selector('#input-name');
    const emailInput = Selector('#input-email');
    const enquiryInput = Selector('#input-enquiry');
    const submitButton = Selector('input[value="Submit"]');
    
    // This command line forces TestCafe to wait was going to fast without it lol.
    const successMessage = Selector('p').withText('Your enquiry has been successfully sent to the store owner!');

    // --- Step 2: Verify page loaded ---
    await t
        .expect(nameInput.exists)
        .ok('❌ Contact Us form did not load.', { timeout: 10000 });

    // --- Step 3: Fill out and submit the form ---
    await t
        .typeText(nameInput, 'Desharn', { paste: true })
        .typeText(emailInput, 'desharn.dzeparoski@student.uts.edu.au', { paste: true })
        .typeText(enquiryInput, 'This is a test enquiry for automation testing.', { paste: true })
        .click(submitButton);

    // --- Step 4: Verify success message ---
    await t
        .expect(successMessage.exists)
        .ok('❌ Success message not found.', { timeout: 10000 });

    console.log('✅ Contact form submitted successfully!');
});