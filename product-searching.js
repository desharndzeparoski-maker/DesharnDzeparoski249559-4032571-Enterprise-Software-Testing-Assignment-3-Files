import { Selector } from 'testcafe';

fixture`F4 - Product Searching Test`
    .page`https://ecommerce-playground.lambdatest.io/index.php?route=common/home`
    .skipJsErrors();

test('User can search for a product and see auto-suggestions', async t => {
    await t.maximizeWindow();

    const searchInput = Selector('input[name="search"]');
    const suggestionContainer = Selector('ul.dropdown-menu').filterVisible();
    const suggestionItems = suggestionContainer.find('li a');
    const productHeader = Selector('h1').withText('iPhone');
    const productName = 'iPhone';

    // Type more slowly so the AJAX search can trigger - TESTCAFE was going to fast at first
    await t
        .click(searchInput)
        .typeText(searchInput, productName, { paste: true, speed: 0.3 });

    
    await t.takeScreenshot({ path: 'before_waiting.png' });

    
    await t
        .expect(suggestionContainer.exists)
        .ok('❌ Search suggestion dropdown did not appear', { timeout: 10000 });

    // Need to screenshot after waiting
    await t.takeScreenshot({ path: 'after_waiting.png' });

    const iphoneLink = suggestionItems.withText(productName).nth(0);
    await t.expect(iphoneLink.exists).ok(`❌ No link found for "${productName}"`, { timeout: 10000 });

    const iphoneSuggestionItem = iphoneLink.parent('li');
    const iphoneSuggestionImage = iphoneSuggestionItem.find('img');
    const iphoneSuggestionPrice = iphoneSuggestionItem.find('.price');

    await t
        .expect(iphoneSuggestionImage.exists).ok('❌ No image found in suggestion')
        .expect(iphoneSuggestionPrice.exists).ok('❌ No price found in suggestion');

    await t
        .click(iphoneLink)
        .expect(productHeader.exists)
        .ok(`❌ Did not navigate to "${productName}" product page`, { timeout: 10000 });
});
