// Genera el carrusel en PNG (1080x1920) a partir de datos.json.
// Si existe capturas/<id>.png (o .jpg/.webp) se usa la captura real;
// si no, se dibuja una ventana de navegador de muestra con la URL.
// Uso: node render.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const DIR = __dirname;
const OUT = path.join(DIR, 'salida');
const datos = JSON.parse(fs.readFileSync(path.join(DIR, 'datos.json'), 'utf8'));
const total = datos.sitios.length + 2;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const negritas = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

function captura(id) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
    const f = path.join(DIR, 'capturas', `${id}.${ext}`);
    if (fs.existsSync(f)) {
      const mime = ext === 'jpg' ? 'jpeg' : ext;
      return `data:image/${mime};base64,${fs.readFileSync(f).toString('base64')}`;
    }
  }
  return null;
}

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px}
body{font-family:'Inter Display','Inter',sans-serif;color:#F3F4F1;background:#0B0D0C;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;
  background:
    radial-gradient(900px 700px at 85% 8%, rgba(198,255,61,.16), transparent 60%),
    radial-gradient(800px 800px at 0% 100%, rgba(255,138,30,.10), transparent 60%),
    #0B0D0C}
.grid{position:absolute;inset:0;opacity:.07;
  background-image:linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:linear-gradient(180deg,#000 0%,transparent 70%)}
.safe{position:absolute;left:80px;right:80px;top:150px;bottom:330px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono';font-size:30px;font-weight:600;letter-spacing:2px;color:#9BA39E}
.num{color:#C6FF3D}
.pill{display:inline-flex;align-items:center;gap:12px;font-family:'JetBrains Mono';font-weight:700;font-size:28px;letter-spacing:3px;
  color:#0B0D0C;background:#C6FF3D;padding:12px 22px;border-radius:8px}
.hl{color:#0B0D0C;background:#C6FF3D;padding:0 14px;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.prog{position:absolute;left:80px;right:80px;top:110px;display:flex;gap:8px}
.prog i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.14)}
.prog i.on{background:#C6FF3D}

/* portada */
.cover h1{font-size:138px;line-height:1.08;font-weight:900;letter-spacing:-5px;margin-top:60px}
.cover .sub{margin-top:60px;font-size:46px;font-weight:600;color:#C9CEC9}
.cover .stack{margin-top:auto;display:grid;grid-template-columns:repeat(5,1fr);gap:18px}
.cover .stack div{aspect-ratio:1;border-radius:26px;background:#161A18;border:2px solid #232926;display:flex;align-items:center;justify-content:center;font-size:72px}

/* sitio */
.shot{margin-top:46px;border-radius:28px;overflow:hidden;border:2px solid #2A302D;background:#121513;
  box-shadow:0 40px 90px rgba(0,0,0,.6), 0 0 0 10px rgba(198,255,61,.05)}
.bar{height:74px;display:flex;align-items:center;gap:14px;padding:0 26px;background:#1A1E1C;border-bottom:2px solid #262B28}
.dot{width:20px;height:20px;border-radius:50%}
.urlbox{flex:1;margin-left:18px;height:46px;border-radius:23px;background:#0E100F;display:flex;align-items:center;padding:0 24px;
  font-family:'JetBrains Mono';font-size:26px;color:#C9CEC9}
.urlbox span{color:#6F7772;margin-right:10px}
.view{height:640px;position:relative;background:#0F1211}
.view img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
.ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;
  background:repeating-linear-gradient(45deg,#121513 0 24px,#141816 24px 48px)}
.ph .g{font-size:170px}
.ph .d{font-family:'JetBrains Mono';font-size:40px;font-weight:700;color:#C6FF3D}
.site h2{margin-top:64px;font-size:92px;line-height:1.02;font-weight:900;letter-spacing:-3px}
.site .url{margin-top:28px;font-family:'JetBrains Mono';font-size:40px;font-weight:700;color:#C6FF3D}
.site p{margin-top:30px;font-size:46px;line-height:1.32;font-weight:500;color:#C9CEC9}
.site p b{color:#fff;font-weight:800}
.warn{margin-top:auto;display:flex;gap:20px;align-items:flex-start;padding:26px 30px;border-radius:20px;
  background:rgba(255,138,30,.10);border:2px solid rgba(255,138,30,.45);font-size:36px;line-height:1.3;font-weight:600;color:#FFD2A6}
.warn em{font-style:normal;font-size:40px}

/* cierre */
.end h1{font-size:140px;line-height:1.02;font-weight:900;letter-spacing:-5px;margin-top:80px}
.end .sub{margin-top:50px;font-size:56px;font-weight:700;color:#C9CEC9}
.end .list{margin-top:70px;display:grid;grid-template-columns:1fr 1fr;gap:16px 30px;font-family:'JetBrains Mono';font-size:32px;color:#9BA39E}
.end .list b{color:#C6FF3D;margin-right:12px}
.end .cta{margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding:36px 44px;border-radius:26px;background:#C6FF3D;color:#0B0D0C}
.end .cta .t{font-size:54px;font-weight:900;letter-spacing:-1px}
.end .cta .u{font-family:'JetBrains Mono';font-size:34px;font-weight:700}
`;

const prog = (i) => `<div class="prog">${Array.from({ length: total }, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`;
const top = (i) => `<div class="top"><span>${esc(datos.usuario)}</span><span><span class="num">${String(i + 1).padStart(2, '0')}</span> / ${total}</span></div>`;
const page = (body) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="bg"></div><div class="grid"></div>${body}</body></html>`;

function portada() {
  const p = datos.portada;
  let lineas = p.titulo.map((l) => {
    let h = esc(l);
    for (const w of p.resaltar) h = h.replace(w, `<span class="hl">${w}</span>`);
    return h;
  });
  return page(`${prog(0)}<div class="safe cover">${top(0)}
    <div style="margin-top:70px"><span class="pill">⚡ ${esc(p.kicker)}</span></div>
    <h1>${lineas.join('<br>')}</h1>
    <div class="sub">${esc(p.sub)}</div>
    <div class="stack">${datos.sitios.map((s) => `<div>${s.glifo}</div>`).join('')}</div>
  </div>`);
}

function sitio(s, i) {
  const img = captura(s.id);
  const view = img
    ? `<img src="${img}">`
    : `<div class="ph"><div class="g">${s.glifo}</div><div class="d">${esc(s.url)}</div></div>`;
  return page(`${prog(i)}<div class="safe site">${top(i)}
    <div class="shot">
      <div class="bar"><i class="dot" style="background:#FF5F57"></i><i class="dot" style="background:#FEBC2E"></i><i class="dot" style="background:#28C840"></i>
        <div class="urlbox"><span>🔒</span>${esc(s.url)}</div></div>
      <div class="view">${view}</div>
    </div>
    <div style="margin-top:56px"><span class="pill">${esc(s.tag)}</span></div>
    <h2>${esc(s.titulo)}</h2>
    <div class="url">→ ${esc(s.url)}</div>
    <p>${negritas(s.texto)}</p>
    ${s.aviso ? `<div class="warn"><em>⚠️</em><span>${esc(s.aviso)}</span></div>` : ''}
  </div>`);
}

function cierre() {
  const c = datos.cierre;
  const i = total - 1;
  return page(`${prog(i)}<div class="safe end">${top(i)}
    <h1>${c.titulo.map(esc).join('<br>')}</h1>
    <div class="sub">${esc(c.sub)}</div>
    <div class="list">${datos.sitios.map((s, k) => `<div><b>${k + 1}</b>${esc(s.url)}</div>`).join('')}</div>
    <div class="cta"><span class="t">${esc(c.cta)}</span><span class="u">${esc(datos.usuario)}</span></div>
  </div>`);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const slides = [portada(), ...datos.sitios.map((s, k) => sitio(s, k + 1)), cierre()];
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const faltan = datos.sitios.filter((s) => !captura(s.id)).map((s) => s.id);
  for (let k = 0; k < slides.length; k++) {
    await pg.setContent(slides[k], { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    const f = path.join(OUT, `${String(k + 1).padStart(2, '0')}.png`);
    await pg.screenshot({ path: f });
    console.log('✓', path.relative(DIR, f));
  }
  await browser.close();
  if (faltan.length) console.log('\nSin captura real (usa capturas/<id>.png):', faltan.join(', '));
})();
