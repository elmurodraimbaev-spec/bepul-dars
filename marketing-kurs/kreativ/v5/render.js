// Marketing kurs v5 — gazeta uslubi (ta'lim yo'nalishi, E1–E4)
// 1) gazeta sahifasi (HTML) → 2) rasmdagi gazetaga perspektiva bilan "bosiladi" (python warp.py) → 3) post/story kompozitsiyasi
// node render.js pages   → pages/page-eN.png
// node render.js final   → out/post-5N.jpg, out/story-5N.jpg (photo-eN.jpg tayyor bo'lishi kerak)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const G = '/usr/share/fonts/truetype/google-fonts/ofl/';
const b64 = f => fs.readFileSync(f).toString('base64');
const MONT = b64(G + 'montserrat/Montserrat[wght].ttf'), ANTON = b64(G + 'anton/Anton-Regular.ttf');
const FONTS = `@font-face{font-family:M;src:url(data:font/ttf;base64,${MONT});font-weight:100 900}
  @font-face{font-family:A;src:url(data:font/ttf;base64,${ANTON})}`;

const C = [
  { n: 51, k: 'e1', who: ['O‘QUV MARKAZ', 'RAHBARLARI'] },
  { n: 52, k: 'e2', who: ['O‘QUV MARKAZ', 'MARKETOLOGLARI'] },
  { n: 53, k: 'e3', who: ['XUSUSIY MAKTAB', 'RAHBARLARI'] },
  { n: 54, k: 'e4', who: ['XUSUSIY MAKTAB', 'MARKETOLOGLARI'] },
  { n: 50, k: 'd0', who: ['MARKETINGNI', '0 DAN O‘RGANING'], plain: true },
];
const BLUE = '#2a36d6';

// Gazeta sahifasi: 1880x1350 (rasmdagi gazeta nisbati)
function pageHtml(c) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
  *{box-sizing:border-box;margin:0}
  body{width:1880px;height:1350px;background:#fff;font-family:M;color:#111;position:relative;overflow:hidden}
  .wrap{position:absolute;left:110px;right:110px;top:90px;bottom:90px;display:flex;flex-direction:column}
  .mast{display:flex;justify-content:space-between;align-items:flex-end;font-family:A;font-size:44px;letter-spacing:3px}
  .mast span:last-child{font-family:M;font-weight:700;font-size:30px;letter-spacing:1px}
  .r1{height:12px;background:${BLUE};margin-top:14px}
  .r2{height:3px;background:#111;margin-top:8px}
  .kick{margin-top:40px;font-weight:800;font-size:34px;letter-spacing:6px;color:${BLUE}}
  .h{margin-top:18px;font-weight:900;line-height:.92;letter-spacing:-.04em}
  .h div{white-space:nowrap}
  .h .b{color:${BLUE}}
  .cols{margin-top:44px;display:grid;grid-template-columns:repeat(3,1fr);gap:0 46px;border-top:3px solid #111;padding-top:26px}
  .cols div{font-size:31px;line-height:1.35;font-weight:500;color:#222}
  .cols b{display:block;font-weight:800;font-size:33px;color:#111;margin-bottom:6px}
  .foot{margin-top:auto;border-top:3px solid #111;padding-top:18px;display:flex;justify-content:space-between;font-weight:600;font-size:30px}
  .foot b{font-weight:800}
  </style></head><body><div class="wrap">
    <div class="mast"><span>MARKETING GAZETASI</span><span>№ 21 · 2026</span></div>
    <div class="r1"></div><div class="r2"></div>
    <div class="kick">MAXSUS TAKLIF</div>
    <div class="h" id="h"><div>${c.who[0]}</div><div>${c.who[1]}</div>${c.plain ? '<div class="b">BEPUL MARKETING</div><div class="b">KURSI</div>' : '<div>UCHUN <span class="b">BEPUL</span></div><div class="b">MARKETING KURSI</div>'}</div>
    <div class="cols">
      <div><b>Strategiya</b>Brifdan boshlab bir sahifalik marketing strategiyasigacha.</div>
      <div><b>Mijoz va bozor</b>CustDev, JTBD, TAM-SAM-SOM va raqobatchilar tahlili.</div>
      <div><b>Sotuv</b>Voronka, lid magnit, offer va ${c.who[0].startsWith('XUSUSIY') ? 'xususiy maktabga o‘quvchi yig‘ish keysi' : 'o‘quv markaz keyslari'}.</div>
    </div>
    <div class="foot"><span><b>21 ta dars</b> · tayyor shablonlar · real keyslar</span><span>Telegram orqali</span></div>
  </div>
  <script>
    document.fonts.ready.then(()=>{ const h=document.getElementById('h'); let fs=260; h.style.fontSize=fs+'px';
      const W=1660; const rows=[...h.children];
      while ((rows.some(r=>r.scrollWidth>W) || h.offsetHeight>560) && fs>40){ fs-=2; h.style.fontSize=fs+'px'; }
      window.__ok=1; });
  </script></body></html>`;
}

// Yakuniy kompozitsiya: fon ko'k, rasm pastga tekislangan, ustida logo, pastida katta BEPUL
function finalHtml(c, fmt, photo) {
  const W = 1080, H = fmt === 'post' ? 1350 : 1920, story = fmt === 'story';
  const pw = story ? 1700 : 1500;               // rasm kengligi (yon tomonlari kesiladi)
  const ph = Math.round(pw * 2473 / 3154);
  const top = H - ph;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
  *{box-sizing:border-box;margin:0}
  body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:#2b36cf}
  .ph{position:absolute;left:${(W - pw) / 2}px;top:${top}px;width:${pw}px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 140px);mask-image:linear-gradient(180deg,transparent 0,#000 140px)}
  .logo{position:absolute;left:0;right:0;top:${story ? 230 : 54}px;text-align:center;font-family:M;font-weight:800;font-size:${story ? 40 : 36}px;color:#fff;letter-spacing:-.5px}
  .logo b{color:#ffd400}
  .tag{position:absolute;left:0;right:0;top:${story ? 300 : 112}px;text-align:center;font-family:M;font-weight:700;font-size:${story ? 34 : 30}px;color:#dfe3ff;letter-spacing:4px}
  .price{position:absolute;right:${story ? 50 : 40}px;bottom:${story ? 250 : 48}px;text-align:right;transform:rotate(-4deg);transform-origin:right bottom}
  .old{position:relative;display:inline-block;font-family:A;font-size:${story ? 76 : 66}px;color:#fff;letter-spacing:1px;line-height:1;background:#111;padding:10px 18px 6px}
  .old:after{content:"";position:absolute;left:4%;right:4%;top:50%;height:${story ? 8 : 7}px;margin-top:-2px;background:#ff3030;border-radius:4px;transform:rotate(-6deg)}
  .new{display:inline-block;margin-top:10px;background:#ffd400;color:#111;font-family:A;font-size:${story ? 210 : 190}px;line-height:.95;padding:16px 38px 4px;letter-spacing:4px;box-shadow:0 16px 40px rgba(0,0,0,.35)}
  </style></head><body>
  <img class="ph" src="${photo}">
  <div class="logo">Elmurod Raimbayev<b>.</b></div>
  <div class="tag">MARKETING KURSI · 21 TA DARS</div>
  <div class="price"><span class="old">990 000 SO‘M</span><br><span class="new">BEPUL</span></div>
  </body></html>`;
}

(async () => {
  const mode = process.argv[2] || 'pages';
  const br = await chromium.launch();
  for (const c of C) {
    if (mode === 'pages') {
      fs.mkdirSync(path.join(__dirname, 'pages'), { recursive: true });
      const p = await br.newPage({ viewport: { width: 1880, height: 1350 } });
      await p.setContent(pageHtml(c)); await p.waitForFunction('window.__ok');
      await p.screenshot({ path: path.join(__dirname, 'pages', `page-${c.k}.png`) }); await p.close();
    } else {
      fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
      const photo = 'data:image/jpeg;base64,' + b64(path.join(__dirname, `photo-${c.k}.jpg`));
      for (const fmt of ['post', 'story']) {
        const H = fmt === 'post' ? 1350 : 1920;
        const p = await br.newPage({ viewport: { width: 1080, height: H } });
        await p.setContent(finalHtml(c, fmt, photo)); await p.evaluate(() => document.fonts.ready);
        await p.screenshot({ path: path.join(__dirname, 'out', `${fmt}-${c.n}.jpg`), type: 'jpeg', quality: 92 }); await p.close();
      }
    }
    console.log('ok', c.k);
  }
  await br.close();
})();
