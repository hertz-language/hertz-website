import { test, expect } from '@playwright/test';

test('theme toggle persists across navigation and stylesheet loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', /light|dark/);
  const stylesheet = page.locator('link[rel=stylesheet]').first();
  await expect(stylesheet).toHaveAttribute('href', /\/_astro\/.+\.css$/);
  const cssResponse = await page.request.get(await stylesheet.getAttribute('href') || '');
  expect(cssResponse.ok()).toBeTruthy();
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
    await page.goto(`${path}`);
    await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible();
  }
});

test('playground never presents mock execution as compiler output', async ({ page }) => {
  await page.goto('/playground/');
  await expect(page.getByRole('button', { name: 'Run unavailable' })).toBeDisabled();
  await expect(page.getByText('No browser compiler is connected. Use the installed hz v0.0.5 CLI for local compilation.')).toBeVisible();
});


test('all internal navigation stays inside the custom-domain root', async ({ page }) => {
  await page.goto('/');
  const internalLinks = await page.locator('a[href]').evaluateAll(links =>
    links.map(link => (link as HTMLAnchorElement).getAttribute('href') || '')
      .filter(href => href.startsWith('/') || href.startsWith('./') || href.startsWith('../'))
  );
  for (const href of internalLinks) {
    const resolved = new URL(href, page.url());
    expect(resolved.pathname).not.toMatch(/^\/hertz-website(?:\/|$)/);
  }

  for (const path of ['/docs/', '/playground/', '/downloads/', '/contributors/', '/issues/', '/architecture/', '/migration/', '/status/']) {
    const response = await page.request.get(`${path}`);
    expect(response.status(), `${path} should resolve`).toBe(200);
  }
});


test('v0.0.5 homepage and project status reflect the released compiler', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Current stable release: v0.0.5')).toBeVisible();
  await expect(page.getByText('Experimental v0.0.5 release.')).toBeVisible();

  await page.goto('/status/');
  await expect(page.getByText('Hertz-owned Rust lexer, AST and parser')).toBeVisible();
  await expect(page.getByText('Native Any/object runtime ABI')).toBeVisible();
});

test('v0.0.5 documentation and machine-readable status are consistent', async ({ page }) => {
  await page.goto('/docs/');
  await expect(page.getByRole('heading', { name: 'Hertz documentation' })).toBeVisible();
  await page.goto('/docs/installation/');
  await expect(page.getByText(/Hertz v0.0.5/).first()).toBeVisible();
  await page.goto('/docs/type-system/');
  await expect(page.getByRole('heading', { name: 'Any' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'object' })).toBeVisible();

  const status = await page.request.get('/api/status.json');
  expect(status.ok()).toBeTruthy();
  const body = await status.json();
  expect(body.version).toBe('0.0.5');
  expect(body.executable).toBe('hz');
  expect(body.capabilities.hertz_owned_parser).toBe(true);
  expect(body.capabilities.production_runtime).toBe(false);
  expect(body.typing.Any).toContain('never inferred');
});

test('playground accurately states that browser execution is unavailable', async ({ page }) => {
  await page.goto('/playground/');
  await expect(page.getByText(/Hertz v0.0.5 has a native compiler CLI/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Run unavailable' })).toBeDisabled();
  await expect(page.getByText(/Use the installed hz v0.0.5 CLI/).first()).toBeVisible();
});


test('every published documentation topic route loads', async ({ page }) => {
  for (const slug of [
    'ai-integration', 'architecture', 'cli', 'contributing', 'installation',
    'migration', 'networking', 'quickstart', 'runtime', 'stdlib', 'syntax',
    'type-system', 'vscode',
  ]) {
    const response = await page.goto('/docs/' + slug + '/');
    expect(response?.status(), slug + ' documentation route should load').toBe(200);
  }
  const response = await page.request.get('/api/docs.json');
  const payload = await response.json();
  expect(payload.version).toBe('0.0.5');
  expect(payload.docs.length).toBe(14);
});

test('contributor portal provides pathways and working issue filters', async ({ page }) => {
  await page.goto('/contribute/');
  await expect(page.getByRole('heading', { name: 'Build Hertz with us.' })).toBeVisible();
  await expect(page.getByLabel('Repository')).toBeVisible();
  await expect(page.getByLabel('Skill')).toBeVisible();
  await expect(page.getByLabel('Search')).toBeVisible();
  await expect(page.getByLabel('Difficulty')).toBeVisible();
  await page.getByLabel('Difficulty').selectOption('beginner');
  await expect(page.getByRole('heading', { name: 'Contribution lifecycle' })).toBeVisible();
  await page.getByLabel('Repository').selectOption('hertz');
  await expect(page.locator('#feed-count')).toContainText(/issues shown/);
  await page.getByLabel('Search').fill('unlikely-issue-title-123');
  await expect(page.locator('#filter-empty')).toBeVisible();
});

test('contributor portal explains source data and static-feed freshness', async ({ page }) => {
  await page.goto('/contribute/');
  await expect(page.getByText(/This static snapshot refreshes on scheduled website deployments/)).toBeVisible();
  const safeLinks = await page.locator('#issue-list a').evaluateAll(links =>
    links.every(link => (link as HTMLAnchorElement).target === '_blank' && (link as HTMLAnchorElement).rel.includes('noreferrer'))
  );
  expect(safeLinks).toBeTruthy();
});
