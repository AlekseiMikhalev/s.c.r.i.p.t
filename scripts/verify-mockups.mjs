import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'src/screens/screenManifest.ts');
const source = await readFile(manifestPath, 'utf8');
const entries = [...source.matchAll(/\{ id: (\d+), title: '([^']+)', path: '([^']+)', image: '([^']+)'/g)]
  .map(([, id, title, route, image]) => ({ id: Number(id), title, route, image }));

const fail = (message) => { console.error(`FAIL: ${message}`); process.exitCode = 1; };
if (entries.length !== 19) fail(`Expected 19 screen entries, found ${entries.length}.`);
if (new Set(entries.map((entry) => entry.route)).size !== entries.length) fail('Screen routes must be unique.');
if (new Set(entries.map((entry) => entry.image)).size !== entries.length) fail('Screen image paths must be unique.');

for (const entry of entries) {
  const expectedId = entries.indexOf(entry) + 1;
  if (entry.id !== expectedId) fail(`Screen order mismatch at ${entry.title}: expected id ${expectedId}.`);
  if (!entry.image.startsWith('/images/mockups/') || !entry.image.endsWith('.webp')) fail(`Invalid optimized image path for ${entry.title}.`);
  try { await access(path.join(root, 'public', entry.image.slice(1))); }
  catch { fail(`Missing image asset for ${entry.title}: ${entry.image}`); }
}

const app = await readFile(path.join(root, 'src/App.tsx'), 'utf8');
if (!app.includes('screenManifest.map')) fail('App routes are not generated from the approved screen manifest.');
if (!app.includes('<ScreenPreview />')) fail('App routes do not render the approved screen preview.');
if (process.exitCode) process.exit(process.exitCode);
console.log(`Verified ${entries.length} unique screen routes and ${entries.length} local WebP mockup assets.`);
