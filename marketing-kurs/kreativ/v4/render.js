// Marketing kurs v4 — haykal uslubi. cut1..4.png (yashil fondan kesilgan haykallar, Canva AI) shu papkada. node render.js → out/post-NN.jpg, out/story-NN.jpg (C ro'yxatidagi variantlar)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const G = '/usr/share/fonts/truetype/google-fonts/ofl/';
const b64 = f => fs.readFileSync(f).toString('base64');
const ANTON = b64(G + 'anton/Anton-Regular.ttf'), ROBO = b64(G + 'roboto/Roboto[wdth,wght].ttf'), MONT = b64(G + 'montserrat/Montserrat[wght].ttf');
const img = f => 'data:image/png;base64,' + b64(path.join(__dirname, f));

// t: tepadagi kichik matn (chapda), h: katta yashil sarlavha, b: pastdagi kichik matn (o'ngda), s: haykal, sx: haykal kengligi ulushi, sy: tepadan siljish
const C = [
  { n: 41, k: 'e1', t: 'O‘QUV MARKAZ', h: 'RAHBARLARI', b: 'UCHUN <em>BEPUL MARKETING</em> KURSI', s: 'cut3.png', f: 0.077, o: 0.8 },
  { n: 42, k: 'e2', t: 'O‘QUV MARKAZ', h: 'MARKETOLOGLARI', b: 'UCHUN <em>BEPUL MARKETING</em> KURSI', s: 'cut4.png', f: 0.061, o: 0.66 },
  { n: 43, k: 'e3', t: 'XUSUSIY MAKTAB', h: 'RAHBARLARI', b: 'UCHUN <em>BEPUL MARKETING</em> KURSI', s: 'cut1.png', f: 0.04, o: 0.72 },
  { n: 44, k: 'e4', t: 'XUSUSIY MAKTAB', h: 'MARKETOLOGLARI', b: 'UCHUN <em>BEPUL MARKETING</em> KURSI', s: 'cut2.png', f: 0.0 },
];
const GREEN = '#5fd39b';

function page(c, fmt) {
  const W = 1080, H = fmt === 'post' ? 1350 : 1920, story = fmt === 'story';
  const top = story ? 230 : 60;
  const hTop = top + (story ? 170 : 150);
  const sW = story ? 1240 : 1000, sTop = 0;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:A;src:url(data:font/ttf;base64,${ANTON})}
  @font-face{font-family:R;src:url(data:font/ttf;base64,${ROBO});font-weight:100 900;font-stretch:75% 100%}
  @font-face{font-family:M;src:url(data:font/ttf;base64,${MONT});font-weight:100 900}
  *{box-sizing:border-box;margin:0}
  body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:#26292b}
  .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px);background-size:54px 54px;background-position:-1px -1px}
  .glow{position:absolute;left:50%;top:${story ? 1180 : 900}px;width:${story ? 1300 : 1150}px;height:${story ? 1500 : 1150}px;transform:translate(-50%,-50%);
    background:radial-gradient(closest-side,rgba(95,211,155,.95),rgba(95,211,155,.55) 45%,rgba(95,211,155,0) 100%);filter:blur(10px)}
  .vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,transparent 55%,rgba(0,0,0,.45) 100%)}
  .logo{position:absolute;left:0;right:0;top:${top}px;text-align:center;font-family:M;font-weight:800;font-size:34px;color:#fff;letter-spacing:-.5px}
  .logo b{color:${GREEN}}
  .t{position:absolute;left:62px;top:${hTop - (story ? 66 : 62)}px;font-family:R;font-stretch:75%;font-weight:600;font-size:${story ? 62 : 58}px;color:#eef0ec;letter-spacing:.5px;line-height:1}
  h1{position:absolute;left:0;right:0;top:${hTop}px;text-align:center;font-family:A;font-weight:400;color:${GREEN};line-height:.86;white-space:nowrap;letter-spacing:1px}
  .b{position:absolute;right:62px;font-family:R;font-stretch:75%;font-weight:600;font-size:${story ? 64 : 58}px;color:#fff;letter-spacing:.5px;line-height:1;text-align:right;z-index:3;font-weight:700;background:rgba(20,22,23,.62);padding:8px 14px 6px;margin-right:-14px;
    text-shadow:0 2px 6px rgba(0,0,0,.6),0 4px 24px rgba(0,0,0,.55)}
  .st{position:absolute;left:${(W - sW) / 2}px;top:${sTop}px;width:${sW}px;z-index:2;filter:drop-shadow(0 20px 40px rgba(0,0,0,.35))}
  .fade{position:absolute;left:0;right:0;bottom:0;height:${story ? 900 : 500}px;background:linear-gradient(180deg,rgba(28,30,31,0),rgba(28,30,31,.88) 50%,#1c1e1f);z-index:3}
  .b em{font-style:normal;color:${GREEN}}
  .bot{position:absolute;left:62px;right:62px;bottom:${story ? 330 : 56}px;display:flex;justify-content:space-between;align-items:flex-end;z-index:4;color:#fff}
  .bl{font-family:M;font-weight:600;font-size:${story ? 30 : 28}px;line-height:1.25;color:#d9dcd8}
  .bl .mk{display:block;font-family:A;font-size:${story ? 92 : 84}px;line-height:.95;color:#fff;letter-spacing:1px;margin-bottom:8px}
  .bl .mk i{font-style:normal;color:${GREEN}}
  .br{text-align:right}
  .old{position:relative;display:inline-block;font-family:A;font-size:${story ? 72 : 66}px;line-height:1;color:#fff;letter-spacing:1px}
  .old:after{content:"";position:absolute;left:-6%;right:-6%;top:50%;height:${story ? 6 : 5}px;margin-top:-1px;background:#ff3b3b;border-radius:3px;transform:rotate(-5deg);box-shadow:0 2px 8px rgba(0,0,0,.4)}
  .new{display:inline-block;margin-top:12px;background:${GREEN};color:#0f1a14;font-family:A;font-size:${story ? 200 : 180}px;line-height:1;padding:14px 34px 6px;letter-spacing:3px;
    box-shadow:0 0 40px rgba(95,211,155,.55),0 14px 30px rgba(0,0,0,.4);transform:rotate(-2deg)}
  </style></head><body>
  <div class="grid"></div><div class="glow"></div><div class="vig"></div>
  <div class="logo">Elmurod Raimbayev<b>.</b></div>
  <div class="t">${c.t}</div>
  <h1 id="h"><span id="hs">${c.h}</span></h1>
  <div class="b" id="b">${c.b}</div>
  <img class="st" src="${img(c.s)}">
  <div class="fade"></div>
  <div class="bot"><div class="bl"><span class="mk"><i>MARKETING</i><br>KURSI</span>21 ta dars · Telegram orqali</div>
    <div class="br"><span class="old">990 000 SO‘M</span><br><span class="new">BEPUL</span></div></div>
  <script>
    document.fonts.ready.then(() => {
    const h = document.getElementById('h'); let fs = 400; h.style.fontSize = fs + 'px';
    const hs = document.getElementById('hs');
    while (hs.offsetWidth > ${W - 110} && fs > 80) { fs -= 2; h.style.fontSize = fs + 'px'; }
    const st = document.querySelector('.st'); const imgH = ${sW} * 1408 / 1136;
    const headY = h.offsetTop + fs * ${(c.o || 0.42) + (story ? 0.08 : 0)};
    st.style.top = (headY - ${c.f} * imgH) + 'px';
    const b = document.getElementById('b'); b.style.top = (h.offsetTop + fs * 0.86 + ${story ? 22 : 18}) + 'px';
    window.__fs = fs; });
  </script>
  </body></html>`;
}

(async () => {
  const only = process.argv[2] ? +process.argv[2] : null;
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  const br = await chromium.launch();
  for (const c of C) {
    if (only && c.n !== only) continue;
    for (const fmt of ['post', 'story']) {
      const H = fmt === 'post' ? 1350 : 1920;
      const p = await br.newPage({ viewport: { width: 1080, height: H } });
      await p.setContent(page(c, fmt)); await p.evaluate(() => document.fonts.ready);
      await p.waitForFunction('window.__fs');
      await p.screenshot({ path: path.join(__dirname, 'out', `${fmt}-${c.n}.jpg`), type: 'jpeg', quality: 92 });
      await p.close();
    }
    console.log('ok', c.n);
  }
  await br.close();
})();
