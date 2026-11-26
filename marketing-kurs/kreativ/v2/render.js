// Marketing kurs v2 kreativlari: oq fon + qora/ko'k tipografiya + 3D obyekt (bg/*.jpg)
// Ishga tushirish: node render.js  → post-6..10.jpg (1080x1350), story-6..10.jpg (1080x1920)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const FONT = 'data:font/ttf;base64,' + fs.readFileSync('/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf').toString('base64');
const B = (s) => `<span class="b">${s}</span>`;

// img: {w: rasm kengligi px, x: chap, y: yuqori} — har format uchun alohida
const C = [
  { n: 6, bg: '1-nishon.jpg',
    h: [`Reklamani`, `${B('nishonga')} uring`], tag: 'Avval strategiya',
    s: [`Marketing asoslari —`, B(`21 ta dars, bepul.`)],
    o: [0.455, 0.915] },
  { n: 7, bg: '2-lampa.jpg',
    h: [`G‘oya bor,`, `${B('tizim')} yo‘q?`], tag: '21 darsda o‘rganing',
    s: [`Marketing asoslari kursi`, B(`endi bepul.`)],
    o: [0.55, 0.85] },
  { n: 8, bg: '3-soyabon.jpg',
    h: [`Hamma kabi`, B(`bo‘lmang`)], tag: 'Raqobatdan ajraling',
    s: [`Pozitsiyalash va offer —`, B(`21 darslik bepul kursda.`)],
    o: [0.41, 0.94] },
  { n: 9, bg: '4-chuchqa.jpg',
    h: [`<span class="x">990 000 so‘m</span>`, B(`Bepul`)], tag: '21 ta dars · Telegramda',
    s: [`Kursga pul to‘lamang —`, B(`bilimni bepul oling.`)],
    o: [0.435, 0.84] },
  { n: 10, bg: '5-voronka.jpg',
    h: [`Lid ko‘p,`, `${B('sotuv')} yo‘q?`], tag: 'Voronkani to‘g‘rilang',
    s: [`Sotuv voronkasi —`, B(`21 darslik bepul kursda.`)],
    o: [0.30, 0.94] },
];

function html(c, fmt) {
  const W = 1080, H = fmt === 'post' ? 1350 : 1920;
  // obyekt (o = rasmdagi yuqori/past ulush) matn ostidagi [A,B] oralig'iga sig'diriladi
  const A = fmt === 'post' ? 500 : 770, Bt = fmt === 'post' ? 1235 : 1655;
  const ar = 2048 / 1152;
  const w = Math.min(1080, (Bt - A) / ((c.o[1] - c.o[0]) * ar));
  const g = { w, x: (1080 - w) / 2, y: Bt - c.o[1] * w * ar, sTop: fmt === 'post' ? 1252 : 1680 };
  const top = fmt === 'post' ? 64 : 250; // story: yuqori 250px Instagram UI
  const hs = fmt === 'post' ? 124 : 132;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;src:url('${FONT}');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;background:#fff;font-family:M;position:relative;overflow:hidden;color:#0d0d0d}
.bg{position:absolute;left:${g.x}px;top:${g.y}px;width:${g.w}px;${g.w < 1080 ? '-webkit-mask-image:linear-gradient(to right,transparent,#000 9%,#000 91%,transparent);' : ''}}
.top{position:absolute;left:0;right:0;top:${top}px;display:flex;flex-direction:column;align-items:center;text-align:center}
.logo{display:flex;align-items:center;gap:14px;font-weight:700;font-size:30px;letter-spacing:.5px}
.logo i{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border:4px solid #0d0d0d;border-radius:12px;font-style:normal;font-weight:900;font-size:24px;letter-spacing:-1px}
.logo .d{color:#1638D4}
h1{margin-top:${fmt === 'post' ? 44 : 56}px;font-weight:900;font-size:${hs}px;line-height:.98;letter-spacing:-5px}
h1 div{white-space:nowrap}
.b{color:#1638D4}
.x{position:relative;font-size:.78em;color:#0d0d0d}
.x:after{content:"";position:absolute;left:-3%;right:-3%;top:52%;height:12px;background:#E5322D;transform:rotate(-6deg);border-radius:6px}
.tag{margin-top:${fmt === 'post' ? 30 : 38}px;background:#1638D4;color:#fff;font-weight:800;font-size:${fmt === 'post' ? 34 : 38}px;letter-spacing:3px;text-transform:uppercase;padding:14px 30px 15px}
.s{position:absolute;top:${g.sTop}px;font-weight:800;font-size:${fmt === 'post' ? 40 : 46}px;line-height:1.18;letter-spacing:-1px;
  left:0;right:0;text-align:center}
.s span.w{background:rgba(255,255,255,.88);padding:2px 10px}
</style></head><body>
<img class="bg" src="data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'bg', c.bg)).toString('base64')}">
<div class="top">
  <div class="logo"><i>ER</i><span>Elmurod Raimbayev<span class="d">.</span></span></div>
  <h1>${c.h.map(l => `<div>${l}</div>`).join('')}</h1>
  <div class="tag">${c.tag}</div>
</div>
<div class="s"><span class="w">${c.s[0]}</span><br><span class="w">${c.s[1]}</span></div>
</body></html>`;
}

(async () => {
  const only = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const c of C) {
    if (only && String(c.n) !== only) continue;
    for (const fmt of ['post', 'story']) {
      const H = fmt === 'post' ? 1350 : 1920;
      await p.setViewportSize({ width: 1080, height: H });
      await p.setContent(html(c, fmt), { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      const out = path.join(__dirname, '..', `${fmt}-${c.n}.jpg`);
      await p.screenshot({ path: out, type: 'jpeg', quality: 92 });
      console.log(out);
    }
  }
  await b.close();
})();
