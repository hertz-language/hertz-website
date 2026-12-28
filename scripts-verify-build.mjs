import { readFile, access } from 'node:fs/promises';

const required = [
  'index.html', '404.html', 'contributors/index.html', 'downloads/index.html',
  'issues/index.html', 'playground/index.html', 'docs/index.html',
  'docs/ai-integration/index.html', 'docs/architecture/index.html',
  'docs/cli/index.html', 'docs/contributing/index.html',
  'docs/installation/index.html', 'docs/quickstart/index.html', 'docs/migration/index.html', 'docs/networking/index.html',
  'docs/runtime/index.html', 'docs/stdlib/index.html', 'docs/syntax/index.html',
  'docs/type-system/index.html', 'docs/vscode/index.html',
  'architecture/index.html', 'migration/index.html', 'status/index.html',
  'api/docs.json', 'api/status.json', 'api/health.json',
  'robots.txt', 'sitemap.xml',
];

for (const file of required) await access('dist/' + file);

const docs = JSON.parse(await readFile('dist/api/docs.json', 'utf8'));
const status = JSON.parse(await readFile('dist/api/status.json', 'utf8'));

if (!Array.isArray(docs.docs) || docs.docs.length < 10) {
  throw new Error('Documentation index is incomplete');
}
if (docs.version !== '0.0.5') {
  throw new Error('Documentation API version is stale');
}
if (status.version !== '0.0.5' || status.executable !== 'hz') {
  throw new Error('Language status must identify Hertz v0.0.5 and the hz executable');
}
if (status.capabilities.hertz_owned_parser !== true ||
    status.capabilities.cranelift_native_backend !== 'restricted subset') {
  throw new Error('Language status must reflect the v0.0.5 Rust frontend and restricted native backend');
}
if (!status.typing.Any.includes('never inferred') ||
    !status.typing.object.includes('safe semantic top type')) {
  throw new Error('Any/object type-system boundaries are missing');
}
const intro = docs.docs.find((doc) => doc.slug === 'index');
if (!intro || !intro.content.includes('v0.0.5') || !intro.content.includes('Any')) {
  throw new Error('Introduction documentation is stale');
}
for (const requiredDoc of ['installation', 'quickstart', 'cli', 'architecture', 'runtime', 'syntax', 'type-system']) {
  if (!docs.docs.some((doc) => doc.slug === requiredDoc && doc.content.includes('v0.0.5'))) {
    throw new Error('Missing or stale documentation page: ' + requiredDoc);
  }
}

console.log('Verified ' + required.length + ' build artifacts and ' + docs.docs.length + ' documentation entries for Hertz v0.0.5.');
