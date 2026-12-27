import { test, expect } from '@playwright/test';

test('theme toggle persists across navigation and stylesheet loads', async ({ page }) => {
  await page.goto('/hertz-website/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);
  const stylesheet = page.locator('link[rel=stylesheet]').first();
  await expect(stylesheet).toHaveAttribute('href', /\/hertz-website\/_astro\/.+\.css$/);
  const cssResponse = await page.request.get(await stylesheet.getAttribute('href') || '');
  expect(cssResponse.ok()).toBeTruthy();
  await page.getByRole('button', { name: 'Switch color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/hertz-website/docs/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('main developer portal routes load', async ({ page }) => {
  for (const [path, heading] of [
    ['/contributors/', 'Contributors.'], ['/downloads/', 'Downloads & releases.'],
    ['/issues/', 'Issues across Hertz.'], ['/playground/', 'Try the syntax.'],
    ['/docs/', 'Hertz documentation'], ['/docs/ai-integration/', 'AI & MCP integration'],
  ]) {
    await page.goto(`/hertz-website${path}`);
    await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible();
  }
});

test('playground never presents mock execution as compiler output', async ({ page }) => {
  await page.goto('/hertz-website/playground/');
  await expect(page.getByRole('button', { name: 'Run unavailable' })).toBeDisabled();
  await expect(page.getByText('No compiler is connected. This is an editable source preview only.')).toBeVisible();
});


test('all internal navigation stays inside the GitHub Pages base path', async ({ page }) => {
  await page.goto('/hertz-website/');
  const internalLinks = await page.locator('a[href]').evaluateAll(links =>
    links.map(link => (link as HTMLAnchorElement).getAttribute('href') || '')
      .filter(href => href.startsWith('/') || href.startsWith('./') || href.startsWith('../'))
  );
  for (const href of internalLinks) {
    const resolved = new URL(href, page.url());
    expect(resolved.pathname).toMatch(/^\/hertz-website(?:\/|$)/);
  }

  for (const path of ['/docs/', '/playground/', '/downloads/', '/contributors/', '/issues/', '/architecture/', '/migration/', '/status/']) {
    const response = await page.request.get(`/hertz-website${path}`);
    expect(response.status(), `${path} should resolve`).toBe(200);
  }
});
