// Marketing kurs v2 kreativlari: oq fon + qora/ko'k tipografiya + 3D obyekt (bg/*.jpg)
// Ishga tushirish: node render.js  → post-11..15.jpg (1080x1350), story-11..15.jpg (1080x1920)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const FONT = 'data:font/ttf;base64,' + fs.readFileSync('/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf').toString('base64');
const B = (s) => `<span class="b">${s}</span>`;

// h: sarlavha qatorlari, tag: ko'k yorliq (BEPUL har birida aniq ko'rinadi), s: pastki ikki qator, o: obyektning rasmdagi yuqori/past ulushi
const C = [
  { n: 11, bg: '5-voronka.jpg',
    h: [`Marketing`, B(`kursi`)], tag: 'Bepul',
    s: [`21 ta dars — strategiyadan`, B(`sotuv voronkasigacha.`)],
    o: [0.30, 0.94] },
  { n: 12, bg: '4-chuchqa.jpg',
    h: [B(`Bepul`), `marketing kursi`], tag: 'Bepul',
    s: [`Tayyor shablonlar bilan,`, B(`Telegram orqali.`)],
    o: [0.435, 0.84] },
  { n: 13, bg: '3-soyabon.jpg',
    h: [`SMM dan`, B(`marketingga`), `o‘tish`], tag: 'Bepul',
    s: [`Marketing asoslari —`, B(`21 ta dars, bepul.`)],
    o: [0.41, 0.94] },
  { n: 14, bg: '2-lampa.jpg',
    h: [`Kontent`, `makerlikdan`, `${B('SMM ga')} o‘tish`], tag: 'Bepul',
    s: [`Marketing asoslari —`, B(`21 ta dars, bepul.`)],
    o: [0.55, 0.85] },
  { n: 15, bg: '1-nishon.jpg',
    h: [`Targetingdan`, B(`marketingga`), `o‘tish`], tag: 'Bepul',
    s: [`Marketing asoslari —`, B(`21 ta dars, bepul.`)],
    o: [0.455, 0.915] },
];

function html(c, fmt) {
  const W = 1080, H = fmt === 'post' ? 1350 : 1920;
  // obyekt (o = rasmdagi yuqori/past ulush) matn ostidagi [A,B] oralig'iga sig'diriladi
  const g = { sTop: fmt === 'post' ? 1252 : 1680 };
  const top = fmt === 'post' ? 64 : 250; // story: yuqori 250px Instagram UI
  const hs = fmt === 'post' ? 124 : 132;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;src:url('${FONT}');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;background:#fff;font-family:M;position:relative;overflow:hidden;color:#0d0d0d}
.bg{position:absolute}
.bg.m{-webkit-mask-image:linear-gradient(to right,transparent,#000 9%,#000 91%,transparent)}
.top{position:absolute;left:0;right:0;top:${top}px;display:flex;flex-direction:column;align-items:center;text-align:center}
.logo{display:flex;align-items:center;gap:14px;font-weight:700;font-size:30px;letter-spacing:.5px}
.logo i{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border:4px solid #0d0d0d;border-radius:12px;font-style:normal;font-weight:900;font-size:24px;letter-spacing:-1px}
.logo .d{color:#1638D4}
h1{margin-top:${fmt === 'post' ? 44 : 56}px;font-weight:900;font-size:${hs}px;line-height:.98;letter-spacing:-5px}
h1 div{white-space:nowrap}
h1{display:inline-block}
.b{color:#1638D4}
.x{position:relative;font-size:.78em;color:#0d0d0d}
.x:after{content:"";position:absolute;left:-3%;right:-3%;top:52%;height:12px;background:#E5322D;transform:rotate(-6deg);border-radius:6px}
.tag{margin-top:${fmt === 'post' ? 26 : 34}px;background:#1638D4;color:#fff;font-weight:900;font-size:${fmt === 'post' ? 64 : 72}px;line-height:1;letter-spacing:6px;text-transform:uppercase;padding:16px 40px 18px;transform:rotate(-2deg);box-shadow:0 12px 28px rgba(22,56,212,.3)}
.pr{display:flex;align-items:center;justify-content:center;gap:${fmt === 'post' ? 30 : 34}px;margin-top:${fmt === 'post' ? 26 : 34}px}
.pr .tag{margin-top:0}
.old{position:relative;font-weight:800;font-size:${fmt === 'post' ? 50 : 56}px;letter-spacing:-1.5px;color:#222;white-space:nowrap}
.old:after{content:"";position:absolute;left:-5%;right:-5%;top:50%;height:${fmt === 'post' ? 8 : 9}px;margin-top:-4px;background:#E5322D;border-radius:5px;transform:rotate(-8deg)}
.s{position:absolute;top:${g.sTop}px;font-weight:800;font-size:${fmt === 'post' ? 40 : 46}px;line-height:1.18;letter-spacing:-1px;
  left:0;right:0;text-align:center}
.s span.w{background:rgba(255,255,255,.88);padding:2px 10px}
</style></head><body>
<img class="bg" src="data:image/jpeg;base64,${fs.readFileSync(path.join(__dirname, 'bg', c.bg)).toString('base64')}">
<div class="top">
  <div class="logo"><i>ER</i><span>Elmurod Raimbayev<span class="d">.</span></span></div>
  <h1>${c.h.map(l => `<div>${l}</div>`).join('')}</h1>
  <div class="pr"><span class="old">990 000 so‘m</span><div class="tag">${c.tag}</div></div>
</div>
<script>
window.lay=function(){
  var h=document.querySelector('h1'), fs=parseFloat(getComputedStyle(h).fontSize);
  while(h.scrollWidth>980 && fs>60){fs-=2;h.style.fontSize=fs+'px';}
  var A=document.querySelector('.top').getBoundingClientRect().bottom+${fmt === 'post' ? 18 : 30}, Bt=${fmt === 'post' ? 1235 : 1655};
  var ar=2048/1152, o=[${c.o}], w=Math.min(1080,(Bt-A)/((o[1]-o[0])*ar));
  var im=document.querySelector('.bg'); im.style.width=w+'px'; im.style.left=(1080-w)/2+'px'; im.style.top=(Bt-o[1]*w*ar)+'px';
  var top=Bt-o[1]*w*ar, f=Math.max(0,A-top-40), ms=['linear-gradient(to bottom,transparent '+f+'px,#000 '+(f+110)+'px)'];
  if(w<1080) ms.push('linear-gradient(to right,transparent,#000 9%,#000 91%,transparent)');
  im.style.webkitMaskImage=ms.join(','); im.style.webkitMaskComposite='source-in'; im.style.maskComposite='intersect';
};
</script>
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
      await p.evaluate(() => window.lay());
      const out = path.join(__dirname, '..', `${fmt}-${c.n}.jpg`);
      await p.screenshot({ path: out, type: 'jpeg', quality: 92 });
      console.log(out);
    }
  }
  await b.close();
})();
