/* =====================================================================
   CREATIVE-GENERATOR · Meta Ads im Namen von Fachkräfte Kompass
   ---------------------------------------------------------------------
   Stellen der JIT electronic GmbH, gestaltet im Auftritt von
   Fachkräfte Kompass (der-fachkraefte-kompass.com):
   - Logo:    creatives/marke/fk-logo.svg (Original-SVG der FK-Website,
              Pfade unverändert; einfarbig über currentColor wie auf der Seite)
   - Schrift: Plus Jakarta Sans (identische Datei wie auf der FK-Website)
   - Farben:  FK-Palette (Navy #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0,
              Grün #5BD69A)
   - Fotos:   ausschließlich JIT-Fotos aus bilder/website/

   Fokus: STELLE + BENEFITS + klare Bewerbungsaufforderung.

     node creatives/build.cjs            # alle 18 Creatives
     node creatives/build.cjs kabel      # nur Dateien, die "kabel" enthalten

   Ergebnis: creatives/<stelle>-<nr>-<motiv>-<format>.png
   Formate:  story 1080×1920 · post 1080×1350 · quer 1200×628
   ===================================================================== */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const TMP  = path.join(HERE, '.render.html');
const FILTER = process.argv[2] || '';

/* ---------- FK-Palette (aus assets/marke.css der FK-Website) ---------- */
const FK = {
  navy:  '#0F1B2D', navy2: '#0B1220',
  blau:  '#2B59C3', blau2: '#5A85E6',
  hell:  '#7FA2F0', hell2: '#C9D8FA',
  gruen: '#5BD69A', grau:  '#A3AEBF', weiss: '#FFFFFF'
};

const FONT = `@font-face{font-family:"PJS";font-weight:400 800;font-display:block;src:url(data:font/woff2;base64,${
  fs.readFileSync(path.join(HERE, 'fonts', 'plus-jakarta-sans-var.woff2')).toString('base64')}) format("woff2")}`;
const LOGO = fs.readFileSync(path.join(HERE, 'marke', 'fk-logo.svg'), 'utf8')
  .replace('<svg ', '<svg class="logo" aria-label="Fachkräfte Kompass" ');
const foto = (f) => {
  const p = path.join(HERE, '..', 'bilder', 'website', f);
  if (!fs.existsSync(p)) throw new Error('Foto fehlt: bilder/website/' + f);
  return '../bilder/website/' + encodeURIComponent(f);
};

/* ---------- Icons (Lucide) ---------- */
const I = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  pin:   '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  team:  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* =====================================================================
   INHALTE – nur belegte Fakten (Karriereseite / Briefing)
   ===================================================================== */
const BENEFITS = [
  { i:'clock',  t:'Gleitzeit' },
  { i:'shield', t:'Betriebliche Altersvorsorge', k:'Altersvorsorge' },
  { i:'team',   t:'Tolles Team' },
  { i:'heart',  t:'Gute Gemeinschaft' }
];
const ORT = 'Bergkirchen-Feldgeding bei Dachau';

const STELLEN = [
  {
    key:'kabelkonfektion', kurz:'Kabelkonfektion',
    titel:'Fertigungsmitarbeiter/in Kabelkonfektion (m/w/d)',
    checks:['Praxis in der Kabelkonfektion','Gießharze & Silikone verarbeitet','Technische Zeichnungen lesen','Gutes Deutsch im Arbeitsalltag'],
    fotos:{
      stelle:   { f:'Kabelkonfektion_DSC1816.jpg', pos:'38% 50%' },
      benefits: { f:'C2A0227.jpg',                 pos:'62% 50%' },
      check:    { f:'64A2586.jpg',                 pos:'55% 45%' }
    }
  },
  {
    key:'vergusstechnik', kurz:'Vergusstechnik',
    titel:'Fertigungsmitarbeiter/in Vergusstechnik (m/w/d)',
    checks:['Erfahrung mit 2K-Verguss & 2K-Silikon','Qualität vergossener Teile beurteilen','Technische Zeichnungen lesen','Gutes Deutsch im Arbeitsalltag'],
    fotos:{
      stelle:   { f:'64A2461.jpg',         pos:'55% 50%' },
      benefits: { f:'Verguss_64A2465.jpg', pos:'50% 45%' },
      check:    { f:'VERGUSS_2.jpg',       pos:'50% 50%' }
    }
  }
];
const MOTIVE = ['stelle', 'benefits', 'check'];

/* =====================================================================
   FORMATE
   Story: Meta-Safe-Zones – oben 14 % (270 px) und unten 20 % (384 px)
   frei von Text/Logo. Bildflächen dürfen hinein, Text nicht.
   ===================================================================== */
const FORMATE = {
  story: { w:1080, h:1920, pad:[270, 70, 384, 70] },
  post:  { w:1080, h:1350, pad:[56, 60, 56, 60] },
  quer:  { w:1200, h:628,  pad:[40, 48, 40, 48] }
};

/* ---------- Bausteine ---------- */
const pill    = (t) => `<div class="pill"><span class="live"></span>${t}</div>`;
const titel   = (s) => `<div class="titel"><span class="t1">Fertigungsmitarbeiter/in</span><span class="t2">${s.kurz}</span><span class="t3"><b>m/w/d</b><i>${ic('pin')}${ORT}</i></span></div>`;
const banner  = (s) => `<div class="banner"><small>Fertigungsmitarbeiter/in</small><span class="bt">${s.kurz}<b>m/w/d</b></span></div>`;
const cards   = () => `<div class="cards">${BENEFITS.map(b => `<div class="card"><span class="sq">${ic(b.i)}</span><b>${b.t}</b></div>`).join('')}</div>`;
const liste   = () => `<div class="liste">${BENEFITS.map(b => `<div class="li"><span class="sq">${ic(b.i)}</span><b>${b.t}</b></div>`).join('')}</div>`;
const checks  = (s) => `<ul class="checks">${s.checks.map(t => `<li><span class="ck">${ic('check')}</span>${t}</li>`).join('')}</ul>`;
const chips   = (n = 4) => `<div class="chips">${BENEFITS.slice(0, n).map(b => `<span>${ic(b.i)}${b.k || b.t}</span>`).join('')}</div>`;
const badge   = () => `<div class="badge"><small>in nur</small><b>60</b><span>Sek.</span><small>bewerben</small></div>`;
const cta     = (t = 'Jetzt bewerben') => `<div class="ctawrap"><div class="cta">${t}${ic('arrow')}</div><div class="sub">${ic('check')}Ohne Lebenslauf<em>·</em>Ohne Anschreiben</div></div>`;
const photo   = (fo, extra = '', cls = '') => `<div class="photo ${cls}"><div class="frame"></div><div class="img" style="background-image:url('${foto(fo.f)}');background-position:${fo.pos}"></div>${extra}</div>`;
/* Story: Foto randlos oben, Logo auf dem abgedunkelten Kopf, Sticker unten rechts */
const band    = (fo, h) => `<div class="band" style="height:${h}px"><div class="img" style="background-image:url('${foto(fo.f)}');background-position:${fo.pos}"></div><div class="bandlogo">${LOGO}</div>${badge()}</div><div style="height:${h - 270 - 70}px;flex:0 0 auto"></div>`;

/* ---------- Layouts ---------- */
function layout(fmt, motiv, s) {
  const fo = s.fotos[motiv];
  if (fmt === 'story') {
    if (motiv === 'stelle')   return `${band(fo, 680)}${pill('Wir suchen dich!')}${titel(s)}${cards()}<div class="fill"></div>${cta()}`;
    if (motiv === 'benefits') return `${band(fo, 580)}${pill('Deine Vorteile als')}${banner(s)}${liste()}<div class="fill"></div>${cta()}`;
    return `${band(fo, 580)}${pill('Passt das zu dir?')}${titel(s)}${checks(s)}${chips(3)}<div class="fill"></div>${cta('Passt? Jetzt bewerben')}`;
  }
  const top = `<div class="top">${LOGO}</div>`;
  if (fmt === 'post') {
    if (motiv === 'stelle')   return `${top}${photo(fo, badge(), 'grow')}${pill('Wir suchen dich!')}${titel(s)}${cards()}${cta()}`;
    if (motiv === 'benefits') return `${top}${pill('Deine Vorteile als')}${banner(s)}<div class="split">${liste()}${photo(fo, badge())}</div>${cta()}`;
    return `${top}${pill('Passt das zu dir?')}${titel(s)}<div class="split">${photo(fo, badge())}${checks(s)}</div>${cta('Passt? Jetzt bewerben')}`;
  }
  /* quer */
  const L = (inner) => `<div class="qleft">${top}${inner}</div>`;
  if (motiv === 'stelle')   return `<div class="q">${L(`${pill('Wir suchen dich!')}${titel(s)}${cards()}${cta()}`)}${photo(fo, badge(), 'qphoto')}</div>`;
  if (motiv === 'benefits') return `<div class="q">${L(`${pill('Deine Vorteile als')}${banner(s)}${liste()}${cta()}`)}${photo(fo, badge(), 'qphoto')}</div>`;
  return `<div class="q">${L(`${pill('Passt das zu dir?')}${titel(s)}${checks(s)}${cta('Passt? Jetzt bewerben')}`)}${photo(fo, badge(), 'qphoto')}</div>`;
}

/* ---------- Kompass-Orbits (Motiv aus dem FK-Logo) ---------- */
function orbits(w, h, fmt) {
  const cx = fmt === 'quer' ? w * 0.80 : w * 0.88, cy = fmt === 'story' ? h * 0.62 : fmt === 'post' ? h * 0.66 : h * 0.5;
  const rs = fmt === 'quer' ? [190, 320, 460] : [300, 480, 680, 900];
  const rings = rs.map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${FK.hell}" stroke-opacity="${0.24 - i * 0.05}" stroke-width="2"/>`).join('');
  return `<svg class="orbits" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${rings}</svg>`;
}

/* =====================================================================
   CSS – Größen je Format explizit, damit jedes Format optimal sitzt
   ===================================================================== */
const Z = {
  //        logo pill  t1   t2   t3   card cardIc cta  sub  li   liIc chk  ckIc badge gap
  story: { logo:56, pill:27, t1:58, t2:124, t3:32, card:38, cardIc:84, cta:52, sub:27, li:56, liIc:104, chk:37, ckIc:52, badge:230, gap:30 },
  post:  { logo:46, pill:22, t1:42, t2:96,  t3:26, card:28, cardIc:60, cta:40, sub:23, li:38, liIc:72, chk:30, ckIc:44, badge:190, gap:22 },
  quer:  { logo:30, pill:13, t1:22, t2:54,  t3:15, card:16, cardIc:34, cta:22, sub:13, li:24, liIc:44, chk:17, ckIc:26, badge:120, gap:12 }
};
function css(fmt, f) {
  const z = Z[fmt];
  return `${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px;overflow:hidden}
body{font-family:"PJS",sans-serif;color:${FK.weiss};background:${FK.navy};position:relative;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background:
  radial-gradient(75% 50% at 90% 65%, rgba(43,89,195,.6), transparent 70%),
  radial-gradient(60% 35% at 0% 100%, rgba(90,133,230,.22), transparent 70%),
  linear-gradient(180deg, ${FK.navy} 0%, ${FK.navy2} 100%)}
.orbits{position:absolute;inset:0}
.wrap{position:absolute;inset:0;padding:${f.pad.map(v => v + 'px').join(' ')};display:flex;flex-direction:column;gap:${z.gap}px}
.wrap>*:not(.band){position:relative;z-index:1}
.top{display:flex;align-items:center}
.logo{height:${z.logo}px;width:auto;color:${FK.weiss};display:block}
.fill{flex:1}

/* Pill mit grünem Live-Punkt */
.pill{align-self:flex-start;display:inline-flex;align-items:center;gap:${z.pill * .55}px;padding:${z.pill * .5}px ${z.pill}px;border-radius:999px;
  background:rgba(91,214,154,.14);border:2px solid rgba(91,214,154,.55);font-weight:800;font-size:${z.pill}px;letter-spacing:.12em;text-transform:uppercase;color:#D7F7E6}
.live{width:${z.pill * .5}px;height:${z.pill * .5}px;border-radius:50%;background:${FK.gruen};box-shadow:0 0 0 ${z.pill * .3}px rgba(91,214,154,.25),0 0 ${z.pill}px rgba(91,214,154,.8)}

/* Stellentitel – die Hauptaussage */
.titel{display:flex;flex-direction:column}
.t1{font-size:${z.t1}px;font-weight:700;letter-spacing:-.02em;line-height:1.05;color:${FK.weiss}}
.t2{font-size:${z.t2}px;font-weight:800;letter-spacing:-.045em;line-height:1;color:${FK.hell};margin-top:${z.t1 * .08}px;
  text-shadow:0 0 ${z.t2 * .5}px rgba(127,162,240,.35)}
.t3{display:flex;align-items:center;gap:${z.t3 * .6}px;margin-top:${z.t3 * .55}px;font-size:${z.t3}px;font-weight:600;color:${FK.hell2}}
.t3 b{background:${FK.weiss};color:${FK.navy};font-weight:800;padding:${z.t3 * .18}px ${z.t3 * .5}px;border-radius:${z.t3 * .35}px;font-size:${z.t3 * .9}px}
.t3 i{font-style:normal;display:inline-flex;align-items:center;gap:${z.t3 * .3}px}
.t3 .ic{width:${z.t3}px;height:${z.t3}px;color:${FK.hell}}

/* Benefits als weiße Karten – maximaler Kontrast */
.cards{display:grid;grid-template-columns:1fr 1fr;gap:${z.gap * .55}px}
.card{display:flex;align-items:center;gap:${z.card * .55}px;background:${FK.weiss};color:${FK.navy};border-radius:${z.card * .7}px;padding:${z.card * .55}px ${z.card * .6}px;
  font-size:${z.card}px;line-height:1.12;letter-spacing:-.015em;box-shadow:0 ${z.card * .5}px ${z.card * 1.3}px rgba(0,0,0,.35)}
.card b{font-weight:800}
.sq{flex:0 0 auto;display:grid;place-items:center;background:${FK.blau};color:#fff}
.card .sq{width:${z.cardIc}px;height:${z.cardIc}px;border-radius:${z.cardIc * .28}px}
.card .sq .ic{width:${z.cardIc * .5}px;height:${z.cardIc * .5}px}

/* Benefits als große Liste (Motiv "Benefits") */
.banner{align-self:stretch;background:${FK.hell};color:${FK.navy};font-weight:800;font-size:${z.li * .82}px;line-height:1.12;letter-spacing:-.02em;
  padding:${z.li * .42}px ${z.li * .5}px;border-radius:${z.li * .45}px;box-shadow:0 0 0 ${z.li * .16}px rgba(127,162,240,.2),0 ${z.li * .4}px ${z.li}px rgba(43,89,195,.45)}
.banner small{display:block;font-size:${z.li * .5}px;font-weight:700;letter-spacing:-.01em;opacity:.8}
.banner .bt{display:flex;align-items:center;gap:${z.li * .3}px;font-size:${z.li * 1.45}px;letter-spacing:-.045em;line-height:1.02}
.banner .bt b{font-size:${z.li * .42}px;letter-spacing:0;background:${FK.navy};color:${FK.weiss};padding:${z.li * .08}px ${z.li * .22}px;border-radius:${z.li * .16}px}
.liste{display:grid;gap:${z.gap * .5}px}
.li{display:flex;align-items:center;gap:${z.li * .45}px;font-size:${z.li}px;font-weight:800;letter-spacing:-.03em;line-height:1.05}
.li .sq{width:${z.liIc}px;height:${z.liIc}px;border-radius:${z.liIc * .28}px;background:${FK.weiss};color:${FK.blau};box-shadow:0 ${z.li * .2}px ${z.li * .6}px rgba(0,0,0,.35)}
.li .sq .ic{width:${z.liIc * .5}px;height:${z.liIc * .5}px;stroke-width:2.4}

/* Checkliste (Motiv "Check") */
.checks{list-style:none;display:grid;gap:${z.chk * .45}px}
.checks li{display:flex;align-items:center;gap:${z.chk * .5}px;font-size:${z.chk}px;font-weight:700;letter-spacing:-.015em;line-height:1.18}
.ck{flex:0 0 auto;width:${z.ckIc}px;height:${z.ckIc}px;border-radius:50%;display:grid;place-items:center;background:${FK.gruen};color:${FK.navy}}
.ck .ic{width:${z.ckIc * .58}px;height:${z.ckIc * .58}px;stroke-width:3.2}

.chips{display:flex;flex-wrap:wrap;gap:${z.card * .35}px}
.chips span{display:inline-flex;align-items:center;gap:${z.card * .3}px;padding:${z.card * .32}px ${z.card * .55}px;border-radius:999px;background:${FK.weiss};color:${FK.navy};font-size:${z.card * .85}px;font-weight:800;letter-spacing:-.01em}
.chips .ic{width:${z.card * .85}px;height:${z.card * .85}px;color:${FK.blau};stroke-width:2.4}

/* Grüner 60-Sek.-Sticker */
.badge{position:absolute;z-index:3;width:${z.badge}px;height:${z.badge}px;border-radius:50%;background:${FK.gruen};color:${FK.navy};
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(-10deg);line-height:.92;font-weight:800;
  box-shadow:0 0 0 ${z.badge * .045}px rgba(91,214,154,.28),0 ${z.badge * .1}px ${z.badge * .25}px rgba(0,0,0,.45)}
.badge small{font-size:${z.badge * .095}px;letter-spacing:.1em;text-transform:uppercase}
.badge b{font-size:${z.badge * .4}px;letter-spacing:-.05em;margin-top:${z.badge * .02}px}
.badge span{font-size:${z.badge * .16}px;letter-spacing:-.02em;margin:-${z.badge * .02}px 0 ${z.badge * .03}px}

/* CTA */
.ctawrap{display:flex;flex-direction:column;gap:${z.sub * .55}px}
.cta{display:flex;align-items:center;justify-content:center;gap:${z.cta * .4}px;background:${FK.hell};color:${FK.navy};font-weight:800;font-size:${z.cta}px;letter-spacing:-.02em;
  padding:${z.cta * .62}px ${z.cta}px;border-radius:${z.cta * .55}px;box-shadow:0 0 0 ${z.cta * .22}px rgba(127,162,240,.22),0 ${z.cta * .5}px ${z.cta * 1.4}px rgba(43,89,195,.6)}
.cta .ic{width:${z.cta}px;height:${z.cta}px;stroke-width:2.8}
.sub{display:flex;align-items:center;justify-content:center;gap:${z.sub * .4}px;font-size:${z.sub}px;font-weight:600;color:${FK.hell2}}
.sub .ic{width:${z.sub}px;height:${z.sub}px;color:${FK.gruen};stroke-width:3}
.sub em{font-style:normal;opacity:.5}

/* Foto-Karte mit versetztem Rahmen */
.photo{position:relative;min-height:0}
.photo.grow{flex:1}
.photo .img{position:absolute;inset:0 ${z.gap * .7}px ${z.gap * .7}px 0;border-radius:${z.gap * 1.2}px;background-size:cover;box-shadow:0 ${z.gap}px ${z.gap * 2.5}px rgba(0,0,0,.45)}
.photo .frame{position:absolute;inset:${z.gap * .7}px 0 0 ${z.gap * .7}px;border-radius:${z.gap * 1.3}px;border:2.5px solid rgba(127,162,240,.55)}
.photo .badge{right:-${z.badge * .12}px;bottom:-${z.badge * .1}px}

/* Story: Foto-Band oben */
.band{position:absolute;top:0;left:0;right:0}
.band .img{position:absolute;inset:0;background-size:cover}
.band::after{content:"";position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(11,18,32,.82) 0%,rgba(11,18,32,.25) 30%,rgba(11,18,32,0) 46%,rgba(15,27,45,.7) 80%,${FK.navy} 100%)}
.bandlogo{position:absolute;z-index:2;left:${f.pad[3] - 26}px;top:286px;padding:20px 28px;border-radius:24px;background:rgba(15,27,45,.82);border:2px solid rgba(127,162,240,.35);
  backdrop-filter:blur(8px);box-shadow:0 18px 50px rgba(0,0,0,.35)}
.bandlogo .logo{height:48px}
.band .badge{right:56px;bottom:30px}

/* Post */
${fmt === 'post' ? `.split{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:${z.gap * 1.6}px;min-height:0;align-items:center}
.split .photo{height:100%}
.split .badge{transform:rotate(-10deg) scale(.8);transform-origin:100% 100%;right:-${z.badge * .05}px;bottom:-${z.badge * .05}px}
.cta{align-self:stretch}` : ''}

/* Querformat */
${fmt === 'quer' ? `.q{flex:1;display:grid;grid-template-columns:1.2fr .8fr;gap:${z.gap * 3}px;min-height:0}
.qleft{display:flex;flex-direction:column;gap:${z.gap}px;justify-content:space-between;min-height:0}
.qphoto{height:100%}
.qphoto .badge{right:auto;left:-${z.badge * .35}px;bottom:${z.badge * .25}px}
.ctawrap{flex-direction:row;align-items:center;gap:${z.gap}px}
.cta{align-self:flex-start}
.sub{justify-content:flex-start}` : ''}
`;
}

function html(fmt, motiv, s) {
  const f = FORMATE[fmt];
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${css(fmt, f)}</style></head>
<body><div class="bg"></div>${orbits(f.w, f.h, fmt)}<div class="wrap">${layout(fmt, motiv, s)}</div></body></html>`;
}

/* =====================================================================
   RENDERN + Qualitätsprüfung (kein Text außerhalb des Formats bzw. der
   Story-Safe-Zone, nichts abgeschnitten, Foto nicht zu klein)
   ===================================================================== */
(async () => {
  const browser = await chromium.launch();
  const probleme = [];
  let n = 0;
  for (const s of STELLEN) for (const [mi, motiv] of MOTIVE.entries()) for (const fmt of Object.keys(FORMATE)) {
    const datei = `${s.key}-${mi + 1}-${motiv}-${fmt}.png`;
    if (FILTER && !datei.includes(FILTER)) continue;
    const f = FORMATE[fmt];
    fs.writeFileSync(TMP, html(fmt, motiv, s));
    const page = await (await browser.newContext({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 1 })).newPage();
    await page.goto('file://' + TMP, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const check = await page.evaluate(([pad, W, H]) => {
      const out = [];
      const minY = pad[0], maxY = H - pad[2];
      document.querySelectorAll('.wrap .pill,.wrap .titel,.wrap .card,.wrap .banner,.wrap .li,.wrap .checks li,.wrap .cta,.wrap .sub,.wrap .badge,.wrap .logo').forEach(el => {
        const r = el.getBoundingClientRect(); if (!r.width) return;
        if (r.top < minY - 1 || r.bottom > maxY + 1 || r.left < 0 || r.right > W) out.push((el.getAttribute('class') || el.tagName) + '@' + Math.round(r.top) + '-' + Math.round(r.bottom));
      });
      document.querySelectorAll('.t2,.card b,.li b,.cta').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) out.push('zu breit:' + el.className); });
      const ph = document.querySelector('.photo'); if (ph && ph.getBoundingClientRect().height < 140) out.push('Foto zu klein (' + Math.round(ph.getBoundingClientRect().height) + 'px)');
      return out;
    }, [fmt === 'story' ? f.pad : [0, 0, 0, 0], f.w, f.h]);
    if (check.length) probleme.push(datei + ': ' + [...new Set(check)].join(', '));
    await page.screenshot({ path: path.join(HERE, datei) });
    await page.context().close();
    n++;
    console.log('✓', datei);
  }
  await browser.close();
  fs.rmSync(TMP, { force: true });
  console.log(`\n${n} Creatives gerendert.`);
  if (probleme.length) { console.log('\nPRÜFEN:\n' + probleme.join('\n')); process.exitCode = 1; }
})();
