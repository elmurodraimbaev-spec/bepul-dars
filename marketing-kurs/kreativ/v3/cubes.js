// node cubes.js out.png '[["blue","funnel"],["orange","target"],["teal","bulb"]]'
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
(async () => {
  const [out, cubesJson] = process.argv.slice(2);
  const srv = http.createServer((q, r) => {
    const f = path.join(__dirname, decodeURIComponent(q.url.split(/[?#]/)[0]));
    if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(f).pipe(r);
  }).listen(0);
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1400, height: 1400 } });
  p.on('console', m => console.log('page:', m.text())); p.on('pageerror', e => console.log('err:', e.message));
  const hash = encodeURIComponent(JSON.stringify({ size: 1400, cubes: JSON.parse(cubesJson || 'null') || undefined }));
  await p.goto(`http://127.0.0.1:${port}/scene.html#${hash}`);
  await p.waitForFunction('window.__done', null, { timeout: 120000 });
  const d = await p.evaluate('window.__png');
  fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64'));
  await b.close(); srv.close();
})();
