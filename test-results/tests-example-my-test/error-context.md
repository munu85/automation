# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/example.spec.js >> my test
- Location: tests/example.spec.js:3:1

# Error details

```
ReferenceError: admin is not defined
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('my test', async ({ page }) => {
  4  |   console.log(process.env.PROJECT_URL);
  5  |   await page.goto('https://devtuth.dolphin.com.np/dartachalani');
> 6  |   await page.getByPlaceholder(/username/i).fill(admin);
     |                                                 ^ ReferenceError: admin is not defined
  7  |   await page.getByPlaceholder(/password/i).fill(admin);
  8  | 
  9  |   // Click login
  10 |   await page.getByRole('Sigin', { name: /log\s?in|sign\s?in/i }).click();
  11 | 
  12 | 
  13 |   await page.waitForLoadState('networkidle');
  14 |   await expect(page).not.toHaveURL(/login/i);
  15 | });
```