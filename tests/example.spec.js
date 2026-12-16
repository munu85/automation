const { test, expect } = require('@playwright/test');

test('my test', async ({ page }) => {
  console.log(process.env.PROJECT_URL);
  await page.goto('https://devtuth.dolphin.com.np/dartachalani/login');
  await page.getByPlaceholder(/username/i).fill(admin);
  await page.getByPlaceholder(/password/i).fill(admin);

  // Click login
  await page.getByRole('Sigin', { name: /log\s?in|sign\s?in/i }).click();


  await page.waitForLoadState('networkidle');
  await expect(page).not.toHaveURL(/login/i);
});