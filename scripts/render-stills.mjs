// Usage: node scripts/render-stills.mjs <outDir> [id:T ...]
// Bundles the harness with esbuild and screenshots frames in headless Chrome.
import { build } from 'esbuild';
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2] ?? 'stills';
const shots = process.argv.slice(3);
fs.mkdirSync(out, { recursive: true });
const tmp = path.resolve('.harness');
fs.mkdirSync(tmp, { recursive: true });
await build({
  entryPoints: ['scripts/harness/entry.tsx'], bundle: true, outfile: path.join(tmp, 'bundle.js'),
  jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, alias: { '@': path.resolve('.') }, logLevel: 'warning',
});
fs.writeFileSync(path.join(tmp, 'index.html'), `<!doctype html><html><body style="margin:0;background:#000"><div id="root" style="width:1920px;height:1080px"></div><script src="bundle.js"></script></body></html>`);
const browser = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') console.log('[page]', m.text()); });
await page.goto('file://' + path.join(tmp, 'index.html'));
for (const s of shots) {
  const [id, T] = s.split(':');
  await page.evaluate(([id, T]) => window.show(id, parseFloat(T)), [id, T]);
  await page.waitForTimeout(60);
  await page.screenshot({ path: path.join(out, `${id}_${T}.jpg`), type: 'jpeg', quality: 82 });
}
await browser.close();
