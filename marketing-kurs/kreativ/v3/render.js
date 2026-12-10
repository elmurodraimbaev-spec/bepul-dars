// Marketing kurs v3 — "Yangi yil" kreativlari. Talab: shu papkada `npm i three@0.170.0`; avval `node cubes.js c1.png [[...]]` (3D kublar), keyin `node render.js`
// node render.js → out/post-21..24.jpg (1080x1350), out/story-21..24.jpg (1080x1920), out/hero-y1..y4.png
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const F = '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/';
const b64 = f => fs.readFileSync(f).toString('base64');
const FN = b64(F + 'Montserrat[wght].ttf'), FI = b64(F + 'Montserrat-Italic[wght].ttf');
const img = f => 'data:image/png;base64,' + b64(path.join(__dirname, f));

// h: katta ko'k sarlavha, hs: shrift o'lchami (post), y: sariq plashkadagi so'z, s: qolgan qora qism, wm: fondagi takror so'z
const C = [
  { n: 21, k: 'y1', cubes: 'c1.png', h: 'YANGI YIL', hs: 182, y: 'yangi', s: 'bilimlar bilan', wm: 'YANGI YIL' },
  { n: 22, k: 'y2', cubes: 'c2.png', h: 'YANGI<br>DARAJA', hs: 160, lines: 2, y: 'marketingda', s: 'ko‘tariling', wm: 'DARAJA' },
  { n: 23, k: 'y3', cubes: 'c4.png', h: '2027', hs: 250, y: 'yilni', s: 'marketing bilan boshlang', wm: '2027' },
  { n: 24, k: 'y4', cubes: 'c3.png', h: 'MARKETING', hs: 150, y: 'yangi yilga', s: 'yangi bilim', wm: 'MARKETING' },
];

function page(c, fmt) {
  const W = 1080, H = fmt === 'post' ? 1350 : fmt === 'story' ? 1920 : 1080;
  const story = fmt === 'story', hero = fmt === 'hero';
  const top = story ? 230 : 58;
  const hs = story ? Math.round(c.hs * 1.08) : c.hs;
  const cubeSize = (story ? 1000 : 980) - (c.lines ? 90 : 0), cubeTop = (story ? 560 : 330) + (c.lines ? hs*0.6 : 0);
  if (hero) return `<!doctype html><html><head><style>html,body{margin:0;width:${W}px;height:${H}px;background:transparent}
    img{width:${W}px;height:${H}px;filter:drop-shadow(0 0 22px rgba(255,170,70,.55)) drop-shadow(0 30px 40px rgba(120,50,0,.25))}</style></head>
    <body><img src="${img(c.cubes)}"></body></html>`;
  const wmRows = story ? 4 : 4;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:M;src:url(data:font/ttf;base64,${FN}) format('truetype');font-weight:100 900;font-style:normal}
  @font-face{font-family:M;src:url(data:font/ttf;base64,${FI}) format('truetype');font-weight:100 900;font-style:italic}
  *{box-sizing:border-box;margin:0}
  body{width:${W}px;height:${H}px;overflow:hidden;font-family:M;position:relative;
    background:${story ? 'linear-gradient(180deg,#ffffff 0%,#fbf6f2 22%,#f8e2cf 45%,#eab08a 62%,#b5602c 74%,#7a3512 86%,#5a250b 100%)' : 'linear-gradient(180deg,#ffffff 0%,#fbf6f2 30%,#f8e2cf 58%,#eab08a 80%,#8a3f17 100%)'}}
  .wm{position:absolute;left:-40px;right:-40px;top:${story ? 560 : 300}px;font-style:italic;font-weight:900;font-size:${Math.min(250, c.hs*1.25)}px;
    line-height:.92;letter-spacing:-6px;color:transparent;-webkit-text-stroke:2px rgba(26,60,255,.07);text-align:center;white-space:nowrap}
  .wm div:nth-child(odd){color:rgba(255,255,255,.35)}
  .bar{position:absolute;left:62px;right:62px;top:${top}px;display:flex;justify-content:space-between;align-items:center}
  .lg{display:flex;align-items:center;gap:14px;font-weight:900;font-size:24px;line-height:1.02;letter-spacing:.3px}
  .lg i{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border:5px solid #0d0d0d;border-radius:12px;font-style:normal;font-weight:900;font-size:20px;letter-spacing:-1px}
  .lg b{color:#1a3cff}
  .rt{text-align:right;font-weight:900;font-size:30px;line-height:1;letter-spacing:-.5px}
  .rt span{display:block;font-weight:500;letter-spacing:.5px}
  h1{position:absolute;left:0;right:0;top:${top + (story ? 110 : 96)}px;text-align:center;font-style:italic;font-weight:900;font-size:${hs}px;line-height:.9;letter-spacing:${-hs*0.035}px;
    background:linear-gradient(180deg,#3a6bff 0%,#1a3cff 45%,#0a1fb8 100%);-webkit-background-clip:text;color:transparent;
    filter:drop-shadow(0 6px 0 rgba(10,31,184,.12));padding:0 30px}
  .sub{position:absolute;left:0;right:0;top:${top + (story ? 110 : 96) + hs*0.9*(c.lines||1) + 18}px;display:flex;justify-content:center;align-items:center;gap:14px;
    font-style:italic;font-weight:900;font-size:${story ? 62 : 58}px;letter-spacing:-1.5px;color:#0d0d0d;line-height:1}
  .sub .y{background:#ffd400;padding:6px 16px 8px;transform:rotate(-2.5deg);box-shadow:0 6px 0 rgba(0,0,0,.08)}
  .sub .u{position:relative}
  .sub .u:after{content:"";position:absolute;left:4%;right:-2%;bottom:-16px;height:12px;border-radius:50%;border-bottom:6px solid #ffd400;transform:rotate(-1.5deg)}
  .cubes{position:absolute;left:${(W-cubeSize)/2}px;top:${cubeTop}px;width:${cubeSize}px;height:${cubeSize}px;
    filter:drop-shadow(0 0 24px rgba(255,170,70,.6)) drop-shadow(0 40px 50px rgba(110,40,0,.28))}
  .bl{position:absolute;left:62px;bottom:${story ? 330 : 64}px;color:#fff;font-weight:600;font-size:${story ? 36 : 34}px;line-height:1.12;text-shadow:0 2px 12px rgba(0,0,0,.25)}
  .bl b{font-weight:900}
  .br{position:absolute;right:62px;bottom:${story ? 330 : 64}px;text-align:right;color:#fff}
  .old{position:relative;display:inline-block;font-weight:700;font-size:${story ? 36 : 34}px;letter-spacing:-.3px;text-shadow:0 2px 12px rgba(0,0,0,.25)}
  .old:after{content:"";position:absolute;left:-6%;right:-6%;top:52%;height:5px;background:#ff2b2b;border-radius:3px;transform:rotate(-8deg)}
  .new{margin-top:10px;display:inline-block;background:#1a3cff;color:#fff;font-weight:900;font-style:italic;font-size:${story ? 66 : 62}px;letter-spacing:1px;padding:8px 26px 10px;
    box-shadow:0 12px 28px rgba(10,31,184,.45)}
  </style></head><body>
  <div class="wm">${Array.from({length: wmRows}, () => `<div>${c.wm}</div>`).join('')}</div>
  <div class="bar"><div class="lg"><i>ER</i><div>ELMUROD<br>RAIMBAYEV<b>.</b></div></div>
    <div class="rt">BEPUL<span>MINI KURS</span></div></div>
  <h1>${c.h}</h1>
  <div class="sub"><span class="y">${c.y}</span><span class="u">${c.s}</span></div>
  <img class="cubes" src="${img(c.cubes)}">
  <div class="bl"><b>21 ta dars</b><br>Telegram orqali</div>
  <div class="br"><span class="old">990 000 so‘m</span><br><span class="new">BEPUL</span></div>
  </body></html>`;
}

(async () => {
  const only = process.argv[2] ? +process.argv[2] : null;
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const b = await chromium.launch();
  for (const c of C) {
    if (only && c.n !== only) continue;
    for (const fmt of ['post', 'story', 'hero']) {
      const H = fmt === 'post' ? 1350 : fmt === 'story' ? 1920 : 1080;
      const p = await b.newPage({ viewport: { width: 1080, height: H } });
      await p.setContent(page(c, fmt)); await p.evaluate(() => document.fonts.ready);
      const out = path.join(__dirname, 'out', fmt === 'hero' ? `hero-${c.k}.png` : `${fmt}-${c.n}.jpg`);
      await p.screenshot(fmt === 'hero' ? { path: out, omitBackground: true } : { path: out, type: 'jpeg', quality: 92 });
      await p.close();
    }
    console.log('ok', c.n);
  }
  await b.close();
})();
