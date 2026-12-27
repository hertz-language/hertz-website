import { readFile, access } from 'node:fs/promises';
const required = [
  'index.html', '404.html', 'contributors/index.html', 'downloads/index.html',
  'issues/index.html', 'playground/index.html', 'docs/index.html',
  'docs/ai-integration/index.html', 'architecture/index.html', 'migration/index.html',
  'status/index.html', 'api/docs.json', 'api/status.json', 'api/health.json',
  'robots.txt', 'sitemap.xml',
];
for (const file of required) await access(`dist/${file}`);
const docs = JSON.parse(await readFile('dist/api/docs.json', 'utf8'));
const status = JSON.parse(await readFile('dist/api/status.json', 'utf8'));
if (!Array.isArray(docs.docs) || docs.docs.length < 10) throw new Error('Documentation index is incomplete');
if (status.capabilities.parser !== false || status.capabilities.production_runtime !== false) throw new Error('Language status metadata must reflect current implementation');
console.log(`Verified ${required.length} build artifacts and ${docs.docs.length} documentation entries.`);
