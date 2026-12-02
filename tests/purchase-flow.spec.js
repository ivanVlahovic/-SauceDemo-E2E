const { test, expect } = require('@playwright/test');

test('E2E - Complete successful purchase flow', async ({ page }) => {

    // Open SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');

    // Verify successful login
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // Add two products to cart
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');

    // Verify cart
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    await page.click('.shopping_cart_link');

    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Proceed to checkout
    await page.click('[data-test="checkout"]');

    // Enter customer information
    await page.fill('[data-test="firstName"]', 'Ivan');
    await page.fill('[data-test="lastName"]', 'Test');
    await page.fill('[data-test="postalCode"]', '11000');

    await page.click('[data-test="continue"]');

    // Verify order overview
    await expect(page.locator('.cart_item')).toHaveCount(2);

    await expect(page.locator('.summary_subtotal_label'))
        .toHaveText('Item total: $39.98');

    // Finish purchase
    await page.click('[data-test="finish"]');

    // Verify successful order
    await expect(page.locator('.complete-header'))
        .toHaveText('Thank you for your order!');

    await expect(page.locator('.complete-text'))
        .toContainText('Your order has been dispatched');

    // Return to products page
    await page.click('[data-test="back-to-products"]');

    await expect(page).toHaveURL(/inventory.html/);

});
