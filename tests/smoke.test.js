import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import app from '../server.js';
import worker from '../src/worker.js';
import { SCENES, VIDEO_CUES } from '../src/data/scenes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function walkFiles(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkFiles(full));
    } else if (/\.(js|jsx|css|html)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const EMOJI_REGEX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const FORBIDDEN_TERMS = ['polycrest', 'rubric', 'psorinum', 'lycopodium', 'calcarea', 'homeopath', 'materia medica', 'ragged philosopher'];

const sourceFiles = [
  path.join(ROOT, 'index.html'),
  ...walkFiles(path.join(ROOT, 'src')),
];

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  assert.equal(EMOJI_REGEX.test(content), false, `Emoji found in ${file}`);
  const lower = content.toLowerCase();
  for (const term of FORBIDDEN_TERMS) {
    assert.equal(lower.includes(term), false, `Non-biochemical term "${term}" found in ${file}`);
  }
}

assert.equal(SCENES.length, 15, 'Expected 15 dedicated biochemical seminar slides');
assert.ok(VIDEO_CUES.length >= 8, 'Expected at least 8 video chapter cues');
assert.ok(SCENES[0].subtitle.includes('Ujjwal V.V.'), 'Presenter name missing');
assert.ok(SCENES[0].subtitle.includes('26025'), 'Roll No missing');

const MAX_CF_ASSET_BYTES = 25 * 1024 * 1024;

for (const clip of ['sulfur_biochem_reel.mp4', 'sulfur_crystal_intro.mp4']) {
  const stat = fs.statSync(path.join(ROOT, 'public/media', clip));
  assert.ok(stat.size > 1_000_000, `Expected ${clip} to be > 1MB`);
  assert.ok(stat.size < MAX_CF_ASSET_BYTES, `Expected ${clip} to be < 25 MiB for Cloudflare deployment`);
}

assert.ok(fs.existsSync(path.join(ROOT, 'wrangler.jsonc')), 'Expected wrangler.jsonc for Cloudflare Workers');
const workerHealthRes = await worker.fetch(new Request('https://example.workers.dev/api/health'), {
  ASSETS: { fetch: () => new Response('ok') },
});
assert.equal(workerHealthRes.status, 200);
const workerHealthJson = await workerHealthRes.json();
assert.equal(workerHealthJson.ok, true);
assert.equal(workerHealthJson.rollNo, '26025');

assert.ok(fs.existsSync(path.join(ROOT, 'dist/index.html')), 'Expected dist/index.html build output');

const server = http.createServer(app);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

try {
  const healthRes = await fetch(`http://127.0.0.1:${port}/api/health`);
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.ok, true);
  assert.equal(healthJson.rollNo, '26025');

  const indexRes = await fetch(`http://127.0.0.1:${port}/`);
  assert.equal(indexRes.status, 200);
  const indexHtml = await indexRes.text();
  assert.ok(indexHtml.includes('Ujjwal V.V.'));

  const mediaRes = await fetch(`http://127.0.0.1:${port}/media/sulfur_biochem_reel.mp4`, {
    headers: { Range: 'bytes=0-1023' },
  });
  assert.equal(mediaRes.status, 206);
} finally {
  await new Promise((resolve) => server.close(resolve));
}

console.log('All Sulfur Biochemistry Seminar checks passed.');
