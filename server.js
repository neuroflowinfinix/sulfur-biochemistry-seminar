import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.join(__dirname, 'dist');
const PUBLIC_DIR = path.join(__dirname, 'public');

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    seminar: 'Sulfur Biochemistry (Element 16)',
    presenter: 'Ujjwal V.V.',
    rollNo: '26025',
    course: 'First Year MBBS',
  });
});

app.use('/media', express.static(path.join(PUBLIC_DIR, 'media'), {
  acceptRanges: true,
  maxAge: '1d',
}));

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.status(503).send('Build output not found. Run "npm run build" first or use "npm run dev".');
  });
}

if (process.argv[1] === __filename) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sulfur Biochemistry Seminar server running at http://localhost:${PORT}`);
  });
}

export default app;
