import { test, expect } from '@playwright/test';

test('theme toggle persists across navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);
  await page.getByRole('button', { name: 'Switch color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/docs/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('main developer portal routes load', async ({ page }) => {
  for (const [path, heading] of [
    ['/contributors/', 'Contributors.'], ['/downloads/', 'Downloads & releases.'],
    ['/issues/', 'Issues across Hertz.'], ['/playground/', 'Try the syntax.'],
    ['/docs/', 'Hertz documentation'], ['/docs/ai-integration/', 'AI & MCP integration'],
  ]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible();
  }
});

test('playground never presents mock execution as compiler output', async ({ page }) => {
  await page.goto('/playground/');
  await expect(page.getByRole('button', { name: 'Run unavailable' })).toBeDisabled();
  await expect(page.getByText('No compiler is connected. This is an editable source preview only.')).toBeVisible();
});
