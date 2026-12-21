import { test, expect } from '@playwright/test';

test('planning navigation and indexed delivery checks', async ({page}) => {
  await page.goto('/docs/use');
  await page.locator('main a[href="/docs/use/collaborative-planning"]').first().click();
  await expect(page.locator('main h1')).toHaveText('Plan and verify a delivery');
  const shots = page.locator('main img[src*="/planning/"]');
  await expect(shots).toHaveCount(3);
  for (const image of await shots.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(300);
  }
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
  await page.locator('.pagefind-ui__search-input').fill('Verify a delivery against a plan');
  await page.locator('.pagefind-ui__result-link[href="/docs/workflows/verify-a-delivery"]').first().click();
  await expect(page.locator('main h1')).toHaveText('Verify a delivery against a plan');
});
