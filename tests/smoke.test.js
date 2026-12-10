import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import app from '../server.js';
import worker from '../src/worker.js';
import { SCENES } from '../src/data/scenes.js';
import { SEMINARS } from '../src/data/seminars.js';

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
const FORBIDDEN_TERMS = [
  'polycrest',
  'rubric',
  'psorinum',
  'lycopodium',
  'calcarea',
  'homeopath',
  'materia medica',
  'ragged philosopher',
  'videotheatermodal',
  'video_cues',
  'videocueid',
  '.mp4',
  'sulfur_biochem_reel',
  'sulfur_crystal_intro',
];

const sourceFiles = [
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'server.js'),
  path.join(ROOT, 'README.md'),
  ...walkFiles(path.join(ROOT, 'src')),
];

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  assert.equal(EMOJI_REGEX.test(content), false, `Emoji found in ${file}`);
  const lower = content.toLowerCase();
  for (const term of FORBIDDEN_TERMS) {
    assert.equal(lower.includes(term), false, `Forbidden/reel term "${term}" found in ${file}`);
  }
}

assert.equal(fs.existsSync(path.join(ROOT, 'public/media')), false, 'Expected public/media reel directory to be removed');
assert.equal(fs.existsSync(path.join(ROOT, 'src/components/VideoTheaterModal.jsx')), false, 'Expected VideoTheaterModal.jsx to be removed');

assert.equal(SEMINARS.length >= 1, true, 'Expected at least 1 seminar entry in SEMINARS');
assert.equal(SEMINARS[0].number, 1, 'Expected first seminar to be numbered 1');
assert.equal(SEMINARS[0].name, 'neuroflowinfinix', 'Expected first seminar to be named neuroflowinfinix');
assert.equal(SEMINARS[0].password, 'sat0001', 'Expected password for neuroflowinfinix seminar to be sat0001');

assert.equal(SCENES.length, 4, 'Expected exactly 4 spacious slides for the 5-minute seminar');
const totalBeats = SCENES.reduce((acc, scene) => acc + scene.beats.length, 0);
assert.equal(totalBeats, 12, 'Expected 12 structured animation beats across the 4 slides');
assert.ok(SCENES[0].subtitle.includes('Ujjwal V.V.'), 'Presenter name missing');
assert.ok(SCENES[0].subtitle.includes('26025'), 'Roll No missing');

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
} finally {
  await new Promise((resolve) => server.close(resolve));
}

console.log('All Sulfur Biochemistry Seminar checks passed.');
