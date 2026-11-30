/* =====================================================================
   CREATIVE-GENERATOR · Meta Ads im Namen von Fachkräfte Kompass
   ---------------------------------------------------------------------
   Stellen der JIT electronic GmbH im Auftritt von Fachkräfte Kompass:
   - Logo:    creatives/marke/fk-logo.svg (Original-SVG der FK-Website)
   - Schrift: Plus Jakarta Sans (identische Datei wie auf der FK-Website)
   - Farben:  FK-Palette (Navy #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0,
              Grün #5BD69A)
   - Fotos:   ausschließlich JIT-Fotos aus bilder/website/

   Schema (bewährte Recruiting-Anzeige):
     großes Foto · Hook in Versalien · schräger Balken mit der Stelle ·
     3 Benefits als Haken · knalliger Button. Wenig Text, sofort erfassbar.

     node creatives/build.cjs            # alle 18 Creatives + ZIP
     node creatives/build.cjs kabel      # nur Dateien, die "kabel" enthalten

   Ergebnis: creatives/<stelle>-<nr>-<motiv>-<format>.png
   Formate:  story 1080×1920 · post 1080×1350 · quer 1200×628
   ===================================================================== */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const HERE = __dirname;
const TMP  = path.join(HERE, '.render.html');
const CACHE = path.join(HERE, '.cache');
const FILTER = process.argv[2] || '';

/* Nur FK-Farben: Navy, Blau, Hellblau, Weiß */
const FK = { navy:'#0F1B2D', navy2:'#0B1220', blau:'#2B59C3', hell:'#7FA2F0', hell2:'#C9D8FA', weiss:'#FFFFFF' };

const FONT = `@font-face{font-family:"PJS";font-weight:400 800;font-display:block;src:url(data:font/woff2;base64,${
  fs.readFileSync(path.join(HERE, 'fonts', 'plus-jakarta-sans-var.woff2')).toString('base64')}) format("woff2")}`;
const LOGO = fs.readFileSync(path.join(HERE, 'marke', 'fk-logo.svg'), 'utf8')
  .replace('<svg ', '<svg class="logo" aria-label="Fachkräfte Kompass" ');

/* Fotos: hochwertig vergrößert (Lanczos + leichtes Nachschärfen), damit
   die 1000-px-Website-Fotos im großen Format sauber bleiben. Original
   bleibt unverändert in bilder/website/. */
function foto(f) {
  const src = path.join(HERE, '..', 'bilder', 'website', f);
  if (!fs.existsSync(src)) throw new Error('Foto fehlt: bilder/website/' + f);
  fs.mkdirSync(CACHE, { recursive: true });
  const out = path.join(CACHE, f.replace(/\.\w+$/, '') + '@2x.jpg');
  if (!fs.existsSync(out)) {
    execFileSync('python3', ['-I', '-c', `
import sys
from PIL import Image, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB')
f = max(1, 2200 / im.width)
im = im.resize((round(im.width*f), round(im.height*f)), Image.LANCZOS)
im = im.filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
im.save(sys.argv[2], quality=93)
`, src, out]);
  }
  return '.cache/' + encodeURIComponent(path.basename(out));
}

const I = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  pin:   '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* =====================================================================
   INHALTE – nur belegte Fakten
   ===================================================================== */
const BENEFITS = ['Gleitzeit', 'Betriebliche Altersvorsorge', 'Tolles Team & gute Gemeinschaft'];
const ORT = 'Bergkirchen-Feldgeding bei Dachau';

const STELLEN = [
  { key:'kabelkonfektion', stelle:'Kabelkonfektion',
    motive:[
      { key:'wir-suchen-dich', hook:['Wir suchen', 'dich!'],          f:'Kabelkonfektion_DSC1816.jpg', pos:'40% 45%' },
      { key:'gleitzeit',       hook:['Dein neuer Job', 'mit Gleitzeit!'], f:'C2A9828.jpg',              pos:'60% 50%' },
    ] },
  { key:'vergusstechnik', stelle:'Vergusstechnik',
    motive:[
      { key:'wir-suchen-dich', hook:['Wir suchen', 'dich!'],          f:'64A2461.jpg',         pos:'55% 50%' },
      { key:'gleitzeit',       hook:['Dein neuer Job', 'mit Gleitzeit!'], f:'Verguss_64A2465.jpg', pos:'50% 40%' },
    ] }
];

/* Story: Meta-Safe-Zones – Text nur zwischen 270 px und 1536 px. */
const FORMATE = {
  story: { w:1080, h:1920, safe:[270, 1536], photoH:1060 },
  post:  { w:1080, h:1350, safe:[40, 1310],  photoH:780 },
  quer:  { w:1200, h:628,  safe:[30, 598] }
};

/* ---------- Bausteine ---------- */
const hook   = (h) => `<h1 class="hook"><span>${h[0]}</span><em>${h[1]}</em></h1>`;
const balken = (s) => `<div class="balken"><small>Fertigungsmitarbeiter/in (m/w/d)</small><b>${s.stelle}</b></div>`;
const ort    = () => `<div class="ort">${ic('pin')}${ORT}</div>`;
const haken  = () => `<ul class="haken">${BENEFITS.map(t => `<li><span class="ck">${ic('check')}</span>${t}</li>`).join('')}</ul>`;
const cta    = () => `<div class="cta">Jetzt in 60 Sek. bewerben${ic('arrow')}</div>`;
const logo   = () => `<div class="logobox">${LOGO}</div>`;

function html(fmt, s, m) {
  const f = FORMATE[fmt];
  const bild = `background-image:url('${foto(m.f)}');background-position:${m.pos}`;
  let body;
  if (fmt === 'quer') {
    body = `<div class="qphoto" style="${bild}"></div><div class="qshade"></div>
      <div class="qtext">${logo()}${hook(m.hook)}${balken(s)}${haken()}${cta()}</div>`;
  } else {
    body = `<div class="photo" style="height:${f.photoH}px;${bild}"></div><div class="shade" style="height:${f.photoH}px"></div>
      ${logo()}
      <div class="stack">${hook(m.hook)}${balken(s)}${ort()}${haken()}${cta()}</div>`;
  }
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${css(fmt, f)}</style></head><body>${body}</body></html>`;
}

/* =====================================================================
   CSS
   ===================================================================== */
const Z = {
  story: { pad:64, logo:46, hook:116, sm:34, big:112, mwd:34, ort:30, li:46, ck:62, cta:50, st:200, gap:30 },
  post:  { pad:56, logo:40, hook:92,  sm:28, big:92,  mwd:28, ort:25, li:36, ck:50, cta:42, st:160, gap:22 },
  quer:  { pad:40, logo:26, hook:50,  sm:16, big:50,  mwd:16, ort:14, li:20, ck:28, cta:22, st:104, gap:12 }
};
function css(fmt, f) {
  const z = Z[fmt];
  const bottom = f.h - f.safe[1];
  return `${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px;overflow:hidden}
body{position:relative;font-family:"PJS",sans-serif;color:${FK.weiss};-webkit-font-smoothing:antialiased;
  background:radial-gradient(80% 45% at 100% 100%, rgba(43,89,195,.55), transparent 70%), linear-gradient(180deg,${FK.navy},${FK.navy2})}
.photo{position:absolute;top:0;left:0;right:0;background-size:cover}
.shade{position:absolute;top:0;left:0;right:0;background:linear-gradient(180deg,
  rgba(11,18,32,.55) 0%, rgba(11,18,32,0) 24%, rgba(11,18,32,0) 42%, rgba(15,27,45,.72) 70%, ${FK.navy} 100%)}

.logobox{position:absolute;z-index:3;left:${z.pad - 18}px;top:${f.safe[0] + (fmt === 'story' ? 20 : 0)}px;padding:${z.logo * .36}px ${z.logo * .55}px;border-radius:${z.logo * .45}px;
  background:rgba(15,27,45,.8);backdrop-filter:blur(6px)}
.logo{display:block;height:${z.logo}px;width:auto;color:#fff}


.stack{position:absolute;z-index:2;left:${z.pad}px;right:${z.pad}px;bottom:${bottom}px;display:flex;flex-direction:column;gap:${z.gap}px}
.stack .cta{margin-top:${z.gap * .6}px}
.fill{flex:1}

/* Hook: groß, Versalien, zweite Zeile hellblau */
.hook{display:flex;flex-direction:column;font-weight:800;text-transform:uppercase;font-size:${z.hook}px;line-height:.93;letter-spacing:-.035em;
  text-shadow:0 ${z.hook * .04}px ${z.hook * .3}px rgba(0,0,0,.55)}
.hook span,.hook em{display:block;white-space:nowrap}
.hook em{font-style:normal;color:${FK.hell}}

/* Schräger Balken mit der Stelle */
.balken{align-self:flex-start;max-width:100%;transform:rotate(-2.2deg);transform-origin:left center;margin:${z.gap * .3}px 0 ${z.gap * .2}px -${z.pad * .35}px;
  background:${FK.blau};color:${FK.weiss};padding:${z.big * .16}px ${z.big * .3}px ${z.big * .2}px;border-radius:${z.big * .12}px;
  box-shadow:0 ${z.big * .2}px ${z.big * .5}px rgba(0,0,0,.4)}
.balken small{display:block;font-size:${z.sm}px;font-weight:700;letter-spacing:-.01em;opacity:.85}
.balken b{display:block;white-space:nowrap;font-size:${z.big}px;font-weight:800;text-transform:uppercase;letter-spacing:-.04em;line-height:.98}
.balken span{font-size:${z.mwd}px;font-weight:800;margin-left:${z.mwd * .35}px;white-space:nowrap}

.ort{display:flex;align-items:center;gap:${z.ort * .35}px;font-size:${z.ort}px;font-weight:600;color:${FK.hell2}}
.ort .ic{width:${z.ort}px;height:${z.ort}px;color:${FK.hell}}

/* Benefits als dicke Haken */
.haken{list-style:none;display:grid;gap:${z.li * .36}px}
.haken li{display:flex;align-items:center;gap:${z.li * .45}px;font-size:${z.li}px;font-weight:800;letter-spacing:-.025em;line-height:1.1}
.ck{flex:0 0 auto;width:${z.ck}px;height:${z.ck}px;border-radius:50%;display:grid;place-items:center;background:${FK.hell};color:${FK.navy}}
.ck .ic{width:${z.ck * .58}px;height:${z.ck * .58}px;stroke-width:3.4}

/* Button wie auf der FK-Seite: Hellblau, Navy-Schrift */
.cta{display:flex;align-items:center;justify-content:center;gap:${z.cta * .4}px;background:${FK.hell};color:${FK.navy};font-weight:800;
  font-size:${z.cta}px;letter-spacing:-.02em;text-transform:uppercase;padding:${z.cta * .6}px ${z.cta * .8}px;border-radius:${z.cta * .5}px;
  box-shadow:0 0 0 ${z.cta * .2}px rgba(127,162,240,.22),0 ${z.cta * .45}px ${z.cta * 1.2}px rgba(0,0,0,.45)}
.cta .ic{width:${z.cta * 1.05}px;height:${z.cta * 1.05}px;stroke-width:3}

/* Querformat: Foto rechts, Text links */
${fmt === 'quer' ? `
.qphoto{position:absolute;top:0;right:0;bottom:0;width:62%;background-size:cover}
.qshade{position:absolute;inset:0;background:linear-gradient(90deg,${FK.navy} 0%,${FK.navy} 38%,rgba(15,27,45,.85) 48%,rgba(15,27,45,.15) 72%,rgba(15,27,45,0) 100%)}
.qtext{position:absolute;z-index:2;left:${z.pad}px;top:${f.safe[0]}px;bottom:${f.h - f.safe[1]}px;width:58%;display:flex;flex-direction:column;justify-content:space-between}
.qtext .logobox{position:static;align-self:flex-start;padding:0;background:none;backdrop-filter:none}
.qtext .cta{align-self:flex-start}` : ''}
`;
}

/* ---------- Download-Seite (creatives/index.html) ---------- */
function galerie(dateien) {
  const FMT = { story:'Story · 1080×1920', post:'Post · 1080×1350', quer:'Querformat · 1200×628' };
  const esc = (t) => t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  const sec = STELLEN.map(s => `<section><h2>Fertigungsmitarbeiter/in ${s.stelle} (m/w/d)</h2>` + s.motive.map((m, i) => {
    const cells = Object.keys(FORMATE).map(fm => { const fn = `${s.key}-${i + 1}-${m.key}-${fm}.png`;
      return dateien.includes(fn) ? `<figure class="c ${fm}"><a href="${fn}" target="_blank" rel="noopener"><img src="${fn}" alt="${esc(s.stelle)} – ${FMT[fm]}" loading="lazy"></a><figcaption><span>${FMT[fm]}</span><a class="dl" href="${fn}" download>Download</a></figcaption></figure>` : ''; }).join('');
    return `<h3>Variante ${i + 1}: „${m.hook.join(' ')}“</h3><div class="row">${cells}</div>`; }).join('') + `</section>`).join('');
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>Creatives Download</title><style>
:root{--bg:#F6F7F9;--card:#fff;--ink:#0F1B2D;--mute:#4A5568;--line:#DDE2E9;--accent:#2B59C3;--btn:#7FA2F0}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0B1220;--card:#121B2C;--ink:#E8ECF2;--mute:#A3AEBF;--line:#26324A;--accent:#9DB8F5}}
*{box-sizing:border-box;margin:0}body{background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;padding:24px 16px 60px}
.wrap{max-width:1180px;margin:0 auto}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-bottom:24px}
h1{font-size:24px;letter-spacing:-.02em}p.lead{color:var(--mute);margin-top:4px}
.zip{display:inline-flex;align-items:center;background:var(--btn);color:#0F1B2D;font-weight:800;padding:12px 20px;border-radius:12px;text-decoration:none}
.zip.alt{background:transparent;color:var(--accent);border:1.5px solid var(--line)}
section{margin-top:30px}h2{font-size:19px}h3{font-size:14px;color:var(--mute);font-weight:700;margin:16px 0 10px}
.row{display:grid;grid-template-columns:.9fr 1.1fr 1.6fr;gap:14px;align-items:start}
@media(max-width:760px){.row{grid-template-columns:1fr 1fr}.c.quer{grid-column:1/-1}}
figure.c{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden}
figure img{display:block;width:100%;height:auto;background:#0F1B2D}
figcaption{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;font-size:12.5px;color:var(--mute)}
.dl{color:var(--accent);font-weight:700;text-decoration:none;white-space:nowrap}
</style></head><body><div class="wrap"><header><div><h1>Creatives · Meta Ads</h1>
<p class="lead">JIT electronic GmbH im Auftritt von Fachkräfte Kompass · ${dateien.length} Dateien</p></div>
<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="zip" href="creatives-jit-electronic.zip" download>Alle als ZIP herunterladen</a><a class="zip alt" href="werbetexte.md" target="_blank" rel="noopener">Werbetexte</a></div></header>
${sec}</div></body></html>`;
}

/* =====================================================================
   RENDERN + Qualitätsprüfung
   ===================================================================== */
(async () => {
  const browser = await chromium.launch();
  const probleme = [], dateien = [];
  for (const s of STELLEN) for (const [mi, m] of s.motive.entries()) for (const fmt of Object.keys(FORMATE)) {
    const datei = `${s.key}-${mi + 1}-${m.key}-${fmt}.png`;
    if (FILTER && !datei.includes(FILTER)) continue;
    const f = FORMATE[fmt];
    fs.writeFileSync(TMP, html(fmt, s, m));
    const page = await (await browser.newContext({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 1 })).newPage();
    await page.goto('file://' + TMP, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    /* Hook-Zeilen und Stellenwort auf die verfügbare Breite einpassen (je eine Zeile) */
    await page.evaluate((W) => {
      const box = document.querySelector('.stack, .qtext');
      const maxW = box.clientWidth;
      document.querySelectorAll('.hook span, .hook em').forEach(el => {
        let fs = parseFloat(getComputedStyle(el).fontSize);
        while (el.scrollWidth > maxW && fs > 12) { fs -= 1; el.style.fontSize = fs + 'px'; }
      });
      const hl = [...document.querySelectorAll('.hook span, .hook em')].map(e => parseFloat(getComputedStyle(e).fontSize));
      const min = Math.min(...hl); document.querySelectorAll('.hook span, .hook em').forEach(e => e.style.fontSize = min + 'px');
      const b = document.querySelector('.balken b'), bal = document.querySelector('.balken');
      let fs = parseFloat(getComputedStyle(b).fontSize);
      const limit = box.getBoundingClientRect().right + 6;
      while ((b.getBoundingClientRect().right > limit || b.scrollWidth > b.clientWidth + 1) && fs > 12) { fs -= 1; b.style.fontSize = fs + 'px'; }
    }, f.w);
    const check = await page.evaluate(([safe, W]) => {
      const out = [];
      document.querySelectorAll('.hook,.balken,.ort,.haken li,.cta,.logobox').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < safe[0] - 1 || r.bottom > safe[1] + 1 || r.left < 0 || r.right > W) out.push(el.className + '@' + Math.round(r.top) + '-' + Math.round(r.bottom) + '/' + Math.round(r.left) + '-' + Math.round(r.right));
      });
      const bw = document.querySelector('.balken b').getBoundingClientRect(); if (bw.right > W - 4) out.push('Stellenwort abgeschnitten');
      const st = document.querySelector('.stack, .qtext'), hk = document.querySelector('.hook');
      const lg = document.querySelector('.logobox').getBoundingClientRect(), hr = hk.getBoundingClientRect();
      if (!document.querySelector('.qtext') && hr.top < lg.bottom + 10) out.push('Hook kollidiert mit Logo');
      return out;
    }, [f.safe, f.w]);
    if (check.length) probleme.push(datei + ': ' + [...new Set(check)].join(', '));
    await page.screenshot({ path: path.join(HERE, datei) });
    await page.context().close();
    dateien.push(datei);
    console.log('✓', datei);
  }
  await browser.close();
  fs.rmSync(TMP, { force: true });

  /* Alle Creatives zusätzlich als ZIP */
  if (!FILTER) {
    const zip = path.join(HERE, 'creatives-jit-electronic.zip');
    fs.rmSync(zip, { force: true });
    execFileSync('python3', ['-I', '-c', `
import sys, zipfile, os
z = zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_STORED)
for f in sys.argv[2:]: z.write(os.path.join(os.path.dirname(sys.argv[1]), f), f)
z.close()`, zip, ...dateien]);
    console.log('✓ creatives-jit-electronic.zip');
    fs.writeFileSync(path.join(HERE, 'index.html'), galerie(dateien));
    console.log('✓ index.html (Download-Seite)');
  }
  console.log(`\n${dateien.length} Creatives gerendert.`);
  if (probleme.length) { console.log('\nPRÜFEN:\n' + probleme.join('\n')); process.exitCode = 1; }
})();
