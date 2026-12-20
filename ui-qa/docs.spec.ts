import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const releaseBaseline = JSON.parse(readFileSync(new URL('../release-baseline.json', import.meta.url), 'utf8'));

const routes = [
  { path: '/docs/build/plugins', name: 'plugins' },
  { path: '/docs/build/plugins/commentary-forms', name: 'forms-plugin' },
  { path: '/docs', name: 'home' },
  { path: '/docs/start', name: 'start' },
  { path: '/docs/reference/cli', name: 'cli-reference' },
  { path: '/docs/workflows/review-a-local-draft', name: 'local-draft' },
  { path: '/docs/reference/api/add-review-participant', name: 'api-operation' },
  { path: '/docs/use/decisions', name: 'decisions' },
  { path: '/docs/workflows/review-and-decide', name: 'review-tour' },
  { path: '/docs/workflows/build-a-review-guide', name: 'guide-tour' },
  { path: '/docs/workflows/set-up-a-review-profile', name: 'profile-tour' },
  { path: '/docs/workflows/make-a-workspace-decision', name: 'decision-tour' },
  { path: '/docs/use/final-reviews', name: 'final-reviews' },
  { path: '/docs/use/knowledge', name: 'knowledge' },
  { path: '/docs/build/decision-knowledge', name: 'workspace-automation' },
  { path: '/docs/reference/mcp/commentary-decision-passes', name: 'decision-pass-reference' },
];

const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

test.describe('public documentation pages', () => {
  for (const route of routes) {
    test(`${route.path} has a complete, responsive reading surface`, async ({ page }, testInfo) => {
      for (const viewport of [
        { name: 'wide', width: 1920, height: 1080 },
        { name: 'desktop', width: 1280, height: 800 },
        { name: 'tablet', width: 768, height: 1024 },
        { name: 'phone', width: 375, height: 812 },
      ]) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        const response = await page.goto(route.path, { waitUntil: 'networkidle' });
        expect(response?.status(), `${route.path} response`).toBe(200);
        await expect(page).toHaveTitle(/Commentary Docs/);
        await expect(page.locator('main h1')).toHaveCount(1);
        await expect(page.locator('main h1')).toBeVisible();

        const layout = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          mainCount: document.querySelectorAll('main').length,
          brokenImages: [...document.images]
            .filter((image) => image.complete && image.naturalWidth === 0)
            .map((image) => image.getAttribute('src')),
        }));
        expect(layout.mainCount).toBe(1);
        expect(layout.scrollWidth - layout.clientWidth).toBeLessThanOrEqual(1);
        expect(layout.brokenImages).toEqual([]);

        if (route.name === 'local-draft' && viewport.name === 'desktop') {
          const sidebar = page.getByRole('navigation', { name: 'Main' });
          const toc = page.getByRole('navigation', { name: /On this page/ });
          await expect(sidebar).toHaveCount(1);
          await expect(sidebar.getByRole('link', { name: 'Start with Commentary' })).toBeVisible();
          await expect(toc).toHaveCount(1);
          await expect(toc.getByRole('link', { name: 'Create the review' })).toBeVisible();
        }

        await page.screenshot({
          path: testInfo.outputPath(`${route.name}-${viewport.name}.png`),
          fullPage: false,
        });
      }
    });
  }
});

test('guided Decision Pass guide links to its actual MCP reference and schema', async ({ page }) => {
  await page.goto('/docs/build/decision-knowledge');
  await page.getByRole('main').getByRole('link', { name: 'commentary_decision_passes', exact: true }).click();
  await expect(page).toHaveURL('/docs/reference/mcp/commentary-decision-passes');
  await expect(page.getByRole('main').getByRole('heading', { level: 1, name: 'commentary_decision_passes' })).toBeVisible();
  const schema = await page.request.get('/docs/reference/mcp/commentary-decision-passes.json');
  expect(schema.status()).toBe(200);
  expect((await schema.json()).properties.action.enum).toContain('create');
});

test('home and onboarding lead to the guided review sequence', async ({ page }) => {
  await page.goto('/docs');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { name: 'Review and decide on agent work' })).toBeVisible();
  const tours = [
    ['Walk through a Review', '/docs/workflows/review-and-decide'],
    ['Build a Review Guide', '/docs/workflows/build-a-review-guide'],
    ['Set up a Review Profile', '/docs/workflows/set-up-a-review-profile'],
    ['Make a workspace Decision', '/docs/workflows/make-a-workspace-decision'],
  ];
  for (const [title, route] of tours) {
    await expect(main.getByRole('link', { name: title, exact: true }).first()).toHaveAttribute('href', route);
  }

  await main.getByRole('link', { name: 'Get started', exact: true }).first().click();
  await main.getByRole('link', { name: 'Walk through a Review', exact: true }).click();
  await expect(page).toHaveURL('/docs/workflows/review-and-decide');
  await main.getByRole('link', { name: 'build a Guide for your own work' }).click();
  await expect(page).toHaveURL('/docs/workflows/build-a-review-guide');
  await main.getByRole('link', { name: 'set up reusable expectations' }).click();
  await expect(page).toHaveURL('/docs/workflows/set-up-a-review-profile');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByText('Guided tours', { exact: true })).toBeVisible();
  await nav.getByRole('link', { name: 'Make a workspace Decision' }).click();
  await expect(page).toHaveURL('/docs/workflows/make-a-workspace-decision');
});

test('Pagefind search supports keyboard opening, scoped filters, and Escape', async ({ page }) => {
  await page.goto('/docs');
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
  const dialog = page.locator('dialog');
  await expect(dialog).toHaveAttribute('open', '');
  const search = page.locator('.pagefind-ui__search-input');
  await expect(search).toBeFocused();

  for (const query of ['CLI', 'token', 'comments', 'skill', 'exact scoped filter']) {
    await search.fill(query);
    await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
  }

  await search.fill('CLI');
  const section = page.locator('.pagefind-ui__filter-block').nth(0);
  await section.locator('summary').click();
  await section.locator('label[for="section-build"]').click();
  await expect(page.locator('#section-build')).toBeChecked();
  await expect.poll(async () => {
    const hrefs = await page.locator('.pagefind-ui__result-link').evaluateAll((links) =>
      links.map((link) => (link as HTMLAnchorElement).getAttribute('href') ?? ''),
    );
    return hrefs.length > 0 && hrefs.every((href) => href === '/docs/build' || href.startsWith('/docs/build/'));
  }).toBe(true);

  await page.keyboard.press('Escape');
  await expect(dialog).not.toHaveAttribute('open', '');
  await expect(page.getByRole('button', { name: 'Search documentation' })).toBeFocused();
});

test('mobile navigation opens, closes with Escape, and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/docs/workflows/review-a-local-draft');
  const menuButton = page.getByRole('button', { name: 'Menu' });
  const mainNavigation = page.getByRole('navigation', { name: 'Main' });
  const draftLink = mainNavigation.getByRole('link', { name: 'Review and revise local draft content' });

  await expect(draftLink).toBeHidden();
  await menuButton.click();
  await expect(draftLink).toBeVisible();
  await expect(mainNavigation.getByRole('link', { name: 'Commentary agent skills' })).toBeVisible();
  await page.screenshot({ path: test.info().outputPath('mobile-menu-open.png') });
  await page.keyboard.press('Escape');
  await expect(draftLink).toBeHidden();
  await expect(menuButton).toBeFocused();
});

for (const route of routes) {
  test(`${route.path} is accessible in light and dark themes`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme });
      await page.goto(route.path, { waitUntil: 'networkidle' });
      await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
      const accessibility = await new AxeBuilder({ page }).withTags(axeTags).analyze();
      expect(accessibility.violations, `${route.path} in ${colorScheme} mode`).toEqual([]);
    }
  });
}

test('the open mobile menu is accessible', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/docs/workflows/review-a-local-draft');
  await page.getByRole('button', { name: 'Menu' }).click();
  const mobileAccessibility = await new AxeBuilder({ page }).withTags(axeTags).analyze();
  expect(mobileAccessibility.violations, 'mobile navigation open').toEqual([]);
});

test('mobile readers retain working content and navigation without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 812 },
  });
  try {
    const page = await context.newPage();
    await page.goto(new URL('/docs/start', baseURL).toString());
    await expect(page.locator('main h1')).toHaveText('Start with Commentary');
    const navigation = page.getByRole('navigation', { name: 'Main' });
    const draftWorkflow = navigation.getByRole('link', { name: 'Review and revise local draft content' });
    await expect(draftWorkflow).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('no-javascript-phone.png') });
    await draftWorkflow.click();
    await expect(page).toHaveURL(/\/docs\/workflows\/review-a-local-draft$/);
    await expect(page.locator('main h1')).toHaveText('Review and revise local draft content');
  } finally {
    await context.close();
  }
});

// DOCS-001: discover a workflow bundle, then install a focused skill.
test('plugin discovery connects outcomes, included skills, and installation choices', async ({ page }) => {
  const skillsRef = releaseBaseline.skillsSource.ref;
  await page.goto('/docs/build');
  await page.locator('main').getByRole('link', { name: 'Plugins by workflow and installation' }).click();
  await expect(page).toHaveURL(/\/docs\/build\/plugins$/);
  await page.locator('main').getByRole('link', { name: 'Forms', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Commentary Forms plugin');
  await expect(page.locator('main')).toContainText('commentary-forms@commentary-skills');
  await page.locator('main').getByRole('link', { name: 'Create a Commentary Form', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/build\/skills\/commentary-form-creation$/);
  await page.locator('main').getByRole('link', { name: 'Copy the installation commands' }).click();
  await expect(page).toHaveURL(/#installation-options$/);
  await expect(page.locator('#installation-options')).toBeInViewport();
  await expect(page.locator('main')).toContainText(`npx skills add https://github.com/commentary-dev/commentary-skills/tree/${skillsRef}/skills/commentary-form-creation`);
  await expect(page.locator('main')).toContainText(`gh skill install commentary-dev/commentary-skills commentary-form-creation@${skillsRef} --agent github-copilot`);
  await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
  await page.locator('.pagefind-ui__search-input').fill('Commentary Forms plugin');
  await expect(page.locator('.pagefind-ui__result-link[href="/docs/build/plugins/commentary-forms"]').first()).toBeVisible();
});
