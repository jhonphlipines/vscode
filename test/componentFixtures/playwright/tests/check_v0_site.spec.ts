import { test, expect } from '@playwright/test';

test('take screenshot of v0 demo site', async ({ page }) => {
  const url = 'https://demo-kzmkxxcv2wo0alxci153.vusercontent.net?__v0_token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..DXy-HwkTfn2VbBRv.cfb3gCZp2V-83QrzyDHBjawvFeMeKrnSJ_9WuGsh73545kaQ-opcias3jjVBzzgyADgB2jO3wcTt2xVYGqce20L6yr8RDdP883jpVntNn6WqyXOkGz0GBxd9Qcs9v304DyvkgCDhgoknC_FxY7XZ30A2TM_UXvRKMYBAEzEGRnJgcxs3UnUE-D_RTZ96CjeP-JTaQzvMyCgH3D6PiW2Yl9zHrloL9kctPxcp0txfnjYp9rT6zKNIHGtY54DsNUFCKBkOnIKB4I8A2A.cKu__UulpyqtzMCSN8QFKQ';

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  console.log('Navigating to:', url);
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });

  // Wait for the main content to be visible
  await page.waitForSelector('main', { state: 'visible', timeout: 30000 });

  // Wait a bit for animations/dynamic content
  await page.waitForTimeout(2000);

  const title = await page.title();
  console.log('Page Title:', title);

  await page.screenshot({ path: 'v0_screenshot.png', fullPage: true });
  console.log('Screenshot saved to v0_screenshot.png');
});
