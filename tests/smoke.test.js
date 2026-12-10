import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import app from '../server.js';
import worker from '../src/worker.js';
import { SCENES } from '../src/data/scenes.js';
import { CHLORIDE_SCENES } from '../src/data/chlorideScenes.js';
import { COBALT_MOLYBDENUM_SCENES } from '../src/data/cobaltMolybdenumScenes.js';
import { MANGANESE_SCENES } from '../src/data/manganeseScenes.js';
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

assert.equal(SEMINARS.length, 4, 'Expected 4 seminars registered in SEMINARS');
assert.equal(SEMINARS[0].number, 1);
assert.equal(SEMINARS[0].name, 'neuroflowinfinix');
assert.equal(SEMINARS[0].password, 'sat0001');
assert.equal(SEMINARS[0].presenter, 'Ujjwal V.V.');
assert.equal(SEMINARS[0].rollNo, '26025');

assert.equal(SEMINARS[1].number, 2);
assert.equal(SEMINARS[1].name, 'chloride metabolism');
assert.equal(SEMINARS[1].password, 'jay111');
assert.equal(SEMINARS[1].presenter, 'Jayesh Patil');
assert.equal(SEMINARS[1].rollNo, '26064');

assert.equal(SEMINARS[2].number, 3);
assert.equal(SEMINARS[2].name, 'cobalt and molybdenum');
assert.equal(SEMINARS[2].password, 'guitar333');
assert.equal(SEMINARS[2].presenter, 'Alok Yadav');
assert.equal(SEMINARS[2].rollNo, '26098');

assert.equal(SEMINARS[3].number, 4);
assert.equal(SEMINARS[3].name, 'biochemical functions of manganese');
assert.equal(SEMINARS[3].password, 'om999');
assert.equal(SEMINARS[3].presenter, 'Om Thule');
assert.equal(SEMINARS[3].rollNo, '26091');

assert.equal(SCENES.length, 4, 'Expected 4 spacious slides for Sulfur seminar');
assert.equal(SCENES.reduce((acc, s) => acc + s.beats.length, 0), 12, 'Expected 12 beats for Sulfur seminar');
assert.ok(SCENES[0].subtitle.includes('Ujjwal V.V.'));
assert.ok(SCENES[0].subtitle.includes('26025'));

assert.equal(CHLORIDE_SCENES.length, 5, 'Expected 5 spacious slides for Chloride Metabolism seminar');
assert.equal(CHLORIDE_SCENES.reduce((acc, s) => acc + s.beats.length, 0), 15, 'Expected 15 beats for Chloride Metabolism seminar');
assert.ok(CHLORIDE_SCENES[0].subtitle.includes('Jayesh Patil'));
assert.ok(CHLORIDE_SCENES[0].subtitle.includes('26064'));

assert.equal(COBALT_MOLYBDENUM_SCENES.length, 5, 'Expected 5 spacious slides for Cobalt & Molybdenum seminar');
assert.equal(COBALT_MOLYBDENUM_SCENES.reduce((acc, s) => acc + s.beats.length, 0), 15, 'Expected 15 beats for Cobalt & Molybdenum seminar');
assert.ok(COBALT_MOLYBDENUM_SCENES[0].subtitle.includes('Alok Yadav'));
assert.ok(COBALT_MOLYBDENUM_SCENES[0].subtitle.includes('26098'));

assert.equal(MANGANESE_SCENES.length, 4, 'Expected 4 spacious slides for Manganese seminar');
assert.equal(MANGANESE_SCENES.reduce((acc, s) => acc + s.beats.length, 0), 12, 'Expected 12 beats for Manganese seminar');
assert.ok(MANGANESE_SCENES[0].subtitle.includes('Om Thule'));
assert.ok(MANGANESE_SCENES[0].subtitle.includes('26091'));

function verifySceneSvgFile(relPath, expectedCount) {
  const scenesSrc = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  assert.equal(
    /<g[^>]*transform=[^>]*className=["'][^"']*(svg-|beat-stage)/.test(scenesSrc) ||
      /<g[^>]*className=["'][^"']*(svg-|beat-stage)[^>]*transform=/.test(scenesSrc),
    false,
    `Found <g> combining transform attribute with CSS animated className in ${relPath}`
  );
  const viewBoxMatches = scenesSrc.match(/viewBox="0 0 1440 700"/g) || [];
  assert.equal(viewBoxMatches.length, expectedCount, `Expected ${expectedCount} 1440x700 SVGs in ${relPath}`);

  const sceneBlocks = scenesSrc.split(/export function /).slice(1);
  assert.equal(sceneBlocks.length, expectedCount, `Expected ${expectedCount} exported scene components in ${relPath}`);
  for (const block of sceneBlocks) {
    const calloutBoxes = [];
    const calloutRe = /<DiagramCallout[\s\S]*?x=\{(\d+)\}[\s\S]*?y=\{(\d+)\}[\s\S]*?w=\{(\d+)\}[\s\S]*?h=\{(\d+)\}/g;
    let m;
    while ((m = calloutRe.exec(block)) !== null) {
      calloutBoxes.push({ x: Number(m[1]), y: Number(m[2]), w: Number(m[3]), h: Number(m[4]) });
    }
    assert.equal(calloutBoxes.length, 3, `Expected 3 DiagramCallouts per slide in ${relPath}`);
    for (let i = 0; i < calloutBoxes.length; i++) {
      const box = calloutBoxes[i];
      assert.ok(box.x >= 800 && box.x + box.w <= 1400, `Callout horizontal bounds invalid in ${relPath}: ${JSON.stringify(box)}`);
      assert.ok(box.y >= 24 && box.y + box.h <= 676, `Callout vertical bounds invalid in ${relPath}: ${JSON.stringify(box)}`);
      if (i > 0) {
        const prev = calloutBoxes[i - 1];
        assert.ok(box.y - (prev.y + prev.h) >= 20, `Callouts overlap or lack spacing in ${relPath}: ${JSON.stringify(prev)} vs ${JSON.stringify(box)}`);
      }
    }
  }
}

verifySceneSvgFile('src/components/scenes/BiochemScenes.jsx', 4);
verifySceneSvgFile('src/components/scenes/ChlorideScenes.jsx', 5);
verifySceneSvgFile('src/components/scenes/CobaltMolybdenumScenes.jsx', 5);
verifySceneSvgFile('src/components/scenes/ManganeseScenes.jsx', 4);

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
  assert.ok(indexHtml.includes('Biochemistry Seminar Directory'));
} finally {
  await new Promise((resolve) => server.close(resolve));
}

console.log('All Sulfur, Chloride, Cobalt & Molybdenum, and Manganese Biochemistry Seminar checks passed.');
