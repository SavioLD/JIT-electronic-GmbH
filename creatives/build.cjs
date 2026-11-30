/* =====================================================================
   CREATIVE-GENERATOR · Meta Ads im Namen von Fachkräfte Kompass
   ---------------------------------------------------------------------
   Stellen der JIT electronic GmbH, gestaltet im Auftritt von
   Fachkräfte Kompass (der-fachkraefte-kompass.com):
   - Logo:   creatives/marke/fk-logo.svg (Original-SVG der FK-Website,
             Pfade unverändert; einfarbig über currentColor wie auf der Seite)
   - Schrift: Plus Jakarta Sans (identische Datei wie auf der FK-Website)
   - Farben: FK-Palette (Navy #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0 …)
   - Fotos:  ausschließlich JIT-Fotos aus bilder/website/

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
  navy:  '#0F1B2D',   // --band / --text
  navy2: '#0B1220',   // Dark-Mode-Hintergrund
  panel: '#15233A',
  blau:  '#2B59C3',   // --akzent
  blau2: '#5A85E6',   // Logo-Ring
  hell:  '#7FA2F0',   // --akzent (dark) · Buttons, Hervorhebung
  hell2: '#C9D8FA',
  gruen: '#5BD69A',   // "Neuer Treffer"-Punkt
  grau:  '#A3AEBF',
  weiss: '#FFFFFF'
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

/* ---------- Icons (Lucide, Strichstärke einheitlich) ---------- */
const I = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  pin:   '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  team:  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  zap:   '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/>'
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* =====================================================================
   INHALTE – nur belegte Fakten (Karriereseite / Briefing)
   ===================================================================== */
const BENEFITS = [
  { i:'clock',  t:'Gleitzeit' },
  { i:'shield', t:'Betriebliche Altersvorsorge' },
  { i:'team',   t:'Tolles Team' },
  { i:'heart',  t:'Gute Gemeinschaft' }
];
const ORT = 'Bergkirchen-Feldgeding bei Dachau';

const STELLEN = [
  {
    key:'kabelkonfektion', kurz:'Kabelkonfektion',
    titel:'Fertigungsmitarbeiter/in Kabelkonfektion (m/w/d)',
    taetigkeit:'Crimpen · Löten · Stecker­montage · Endprüfung',
    checks:['Praxis in der Kabelkonfektion','Gießharze & Silikone verarbeitet','Technische Zeichnungen lesen','Gutes Deutsch im Arbeitsalltag'],
    motive:{
      job:     { foto:'Kabelkonfektion_DSC1816.jpg', pos:'38% 50%',
                 h:['Kabel&shy;konfektion', 'mit Gleitzeit.'] },
      check:   { foto:'64A2586.jpg', pos:'55% 45%',
                 h:['Crimpen, löten, Zeichnung lesen?', 'Dann bist du gemeint.'] },
      wechsel: { foto:'C2A0227.jpg', pos:'60% 50%',
                 h:['Dein Job passt nicht mehr?', 'Hier ist dein nächster.'] }
    }
  },
  {
    key:'vergusstechnik', kurz:'Vergusstechnik',
    titel:'Fertigungsmitarbeiter/in Vergusstechnik (m/w/d)',
    taetigkeit:'2K-PU-Verguss · Abdichtung · Qualitäts­kontrolle',
    checks:['Erfahrung mit 2K-Verguss & 2K-Silikon','Qualität vergossener Teile beurteilen','Technische Zeichnungen lesen','Gutes Deutsch im Arbeitsalltag'],
    motive:{
      job:     { foto:'64A2461.jpg', pos:'55% 50%',
                 h:['Verguss&shy;technik', 'mit Gleitzeit.'] },
      check:   { foto:'VERGUSS_2.jpg', pos:'50% 50%',
                 h:['2K-Verguss? Saubere Qualität?', 'Dann bist du gemeint.'] },
      wechsel: { foto:'Verguss_64A2465.jpg', pos:'50% 45%',
                 h:['Dein Job passt nicht mehr?', 'Hier ist dein nächster.'] }
    }
  }
];
const MOTIV_NR = { job:1, check:2, wechsel:3 };

/* =====================================================================
   FORMATE
   Story: Meta-Safe-Zones – oben 14 % (270 px) und unten 20 % (384 px)
   frei von Text/Logo; dort liegen Profilzeile bzw. CTA-Overlay.
   ===================================================================== */
const FORMATE = {
  story: { w:1080, h:1920, pad:[270, 70, 384, 70] },
  post:  { w:1080, h:1350, pad:[64, 64, 64, 64] },
  quer:  { w:1200, h:628,  pad:[44, 52, 44, 52] }
};

/* ---------- Bausteine ---------- */
const pill = (t) => `<div class="pill"><span class="dot"></span>${t}</div>`;
const headline = (h) => `<h1>${h[0]}<br><em>${h[1]}</em></h1>`;
const cta = (t) => `<div class="cta">${t}${ic('arrow')}</div>`;
const reassure = () => `<div class="reassure"><span>${ic('check')}Ohne Lebenslauf</span><span>${ic('check')}Ohne Anschreiben</span><span>${ic('check')}In 60 Sekunden</span></div>`;
const floatJob = (s) => `<div class="float float-dark"><span class="live"></span><div><small>Neuer Job · ${s.kurz}</small><b>${ORT.replace(' bei Dachau','')}</b></div></div>`;
const floatApply = () => `<div class="float float-white"><span class="sq">${ic('zap')}</span><div><b>In 60 Sek. beworben.</b><small>Ohne Lebenslauf – wir melden uns persönlich.</small></div></div>`;
const floatTitel = (s) => `<div class="float float-white float-titel"><span class="sq">${ic('pin')}</span><div><b>${s.titel}</b><small>${ORT}</small></div></div>`;
const photo = (m, floats = '', cls = '') => `<div class="photo ${cls}"><div class="frame"></div><div class="img" style="background-image:url('${foto(m.foto)}');background-position:${m.pos}"></div>${floats}</div>`;
const checklist = (items) => `<ul class="checks">${items.map(t => `<li><span class="ck">${ic('check')}</span>${t}</li>`).join('')}</ul>`;
const tiles = () => `<div class="tiles">${BENEFITS.map(b => `<div class="tile"><span class="sq sq-dark">${ic(b.i)}</span>${b.t}</div>`).join('')}</div>`;
const chips = () => `<div class="chips">${BENEFITS.slice(0,3).map(b => `<span>${ic(b.i)}${b.t}</span>`).join('')}</div>`;
const jobline = (s) => `<div class="jobline"><b>${s.titel}</b><span>${ic('pin')}${ORT}</span></div>`;

/* ---------- Layouts je Format und Motiv ---------- */
function layout(fmtKey, motiv, s) {
  const m = s.motive[motiv];
  const top = `<div class="top">${LOGO}</div>`;
  if (fmtKey === 'story') {
    /* Foto randlos oben (Bildfläche darf in die Safe Zone), Text erst darunter */
    const PH = { job:780, check:520, wechsel:560 }[motiv];
    const band = (floats) => `<div class="sphoto" style="height:${PH}px"><div class="img" style="background-image:url('${foto(m.foto)}');background-position:${m.pos}"></div>${floats}</div><div style="height:${PH - 270 - 40}px;flex:0 0 auto"></div>`;
    if (motiv === 'job') return `${band(floatJob(s) + floatApply())}${top}${headline(m.h)}${jobline(s)}${chips()}<div class="fill"></div>${cta('Jetzt in 60 Sek. bewerben')}`;
    if (motiv === 'check') return `${band(floatTitel(s))}${top}${headline(m.h)}${checklist(s.checks)}<div class="fill"></div>${cta('Alles erfüllt? Jetzt bewerben')}`;
    return `${band(floatTitel(s))}${top}${headline(m.h)}${tiles()}<div class="fill"></div>${cta('Jetzt in 60 Sek. bewerben')}`;
  }
  if (fmtKey === 'post') {
    if (motiv === 'job') return `${top}${pill('Wir stellen ein · Bergkirchen')}${headline(m.h)}${jobline(s)}
      ${photo(m, floatJob(s) + floatApply(), 'grow')}<div class="row">${cta('Jetzt bewerben')}${reassure()}</div>`;
    if (motiv === 'check') return `${top}${pill('Passt das zu dir?')}${headline(m.h)}
      <div class="split">${photo(m, '', 'grow')}<div class="col">${checklist(s.checks)}<p class="note">${s.titel}<br><span>${ORT}</span></p></div></div>
      <div class="row">${cta('Alles erfüllt? Jetzt bewerben')}</div>`;
    return `${top}${pill('Neuer Job · ' + s.kurz)}${headline(m.h)}
      ${photo(m, floatTitel(s), 'grow')}${tiles()}<div class="row">${cta('Jetzt bewerben')}${reassure()}</div>`;
  }
  /* quer */
  const left = (inner) => `<div class="qleft">${top}${inner}</div>`;
  if (motiv === 'job') return `<div class="q">${left(`${pill('Wir stellen ein')}${headline(m.h)}${jobline(s)}${cta('Jetzt in 60 Sek. bewerben')}`)}
      ${photo(m, floatJob(s) + floatApply(), 'qphoto')}</div>`;
  if (motiv === 'check') return `<div class="q">${left(`${pill('Passt das zu dir?')}${headline(m.h)}${checklist(s.checks)}${cta('Jetzt bewerben')}`)}
      ${photo(m, floatTitel(s), 'qphoto')}</div>`;
  return `<div class="q">${left(`${pill('Neuer Job · ' + s.kurz)}${headline(m.h)}${tiles()}${cta('Jetzt bewerben')}`)}
      ${photo(m, floatTitel(s), 'qphoto')}</div>`;
}

/* ---------- Kompass-Orbits im Hintergrund (Motiv aus dem FK-Logo) ---------- */
function orbits(w, h, fmt) {
  const cx = fmt === 'quer' ? w * 0.78 : w * 0.82, cy = fmt === 'story' ? h * 0.52 : fmt === 'post' ? h * 0.58 : h * 0.5;
  const rs = fmt === 'quer' ? [180, 300, 430, 580] : [260, 420, 600, 800, 1020];
  const rings = rs.map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${FK.hell}" stroke-opacity="${0.22 - i * 0.035}" stroke-width="2"/>`).join('');
  const a = -0.9, r = rs[1];
  const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
  return `<svg class="orbits" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${rings}
    <circle cx="${px}" cy="${py}" r="${fmt === 'quer' ? 9 : 14}" fill="${FK.hell}"/><circle cx="${px}" cy="${py}" r="${fmt === 'quer' ? 22 : 34}" fill="${FK.hell}" fill-opacity=".18"/></svg>`;
}

/* =====================================================================
   CSS
   ===================================================================== */
function css(fmtKey, f) {
  const S = { story:1, post:.86, quer:.5 }[fmtKey];            // Grundskala
  const px = (v) => Math.round(v * S) + 'px';
  return `${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px;overflow:hidden}
body{font-family:"PJS",sans-serif;color:${FK.weiss};background:${FK.navy};position:relative;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background:
  radial-gradient(70% 45% at 85% 55%, rgba(43,89,195,.55), transparent 70%),
  radial-gradient(60% 40% at 0% 0%, rgba(90,133,230,.18), transparent 70%),
  linear-gradient(180deg, ${FK.navy} 0%, ${FK.navy2} 100%)}
.orbits{position:absolute;inset:0}
.wrap{position:absolute;inset:0;padding:${f.pad.map(v => v + 'px').join(' ')};display:flex;flex-direction:column;gap:${px(34)}}
.top{display:flex;align-items:center;justify-content:space-between}
.logo{height:${px(fmtKey === 'quer' ? 76 : 58)};width:auto;color:${FK.weiss};display:block}
.pill{align-self:flex-start;display:inline-flex;align-items:center;gap:${px(14)};padding:${px(13)} ${px(26)};border-radius:999px;border:2px solid rgba(127,162,240,.45);background:rgba(43,89,195,.18);
  font-weight:800;font-size:${px(25)};letter-spacing:.14em;text-transform:uppercase;color:${FK.hell2}}
.dot{width:${px(12)};height:${px(12)};border-radius:50%;background:${FK.hell}}
h1{font-weight:800;font-size:${px(fmtKey === 'story' ? 112 : 100)};line-height:.98;letter-spacing:-.04em;color:${FK.weiss}}
h1 em{font-style:normal;color:${FK.hell}}
.jobline{display:flex;flex-direction:column;gap:${px(8)}}
.jobline b{font-size:${px(38)};font-weight:700;letter-spacing:-.01em;line-height:1.2}
.jobline span{display:inline-flex;align-items:center;gap:${px(10)};font-size:${px(30)};font-weight:500;color:${FK.grau}}
.jobline .ic{width:${px(30)};height:${px(30)};color:${FK.hell}}
.photo{position:relative;min-height:0}
.photo.grow{flex:1}
.photo .img{position:absolute;inset:0 ${px(22)} ${px(22)} 0;border-radius:${px(40)};background-size:cover;box-shadow:0 30px 80px rgba(0,0,0,.45)}
.photo .frame{position:absolute;inset:${px(22)} 0 0 ${px(22)};border-radius:${px(44)};border:2.5px solid rgba(127,162,240,.55)}
.float{position:absolute;display:flex;align-items:center;gap:${px(18)};border-radius:${px(26)};padding:${px(20)} ${px(26)};box-shadow:0 24px 60px rgba(0,0,0,.4);max-width:78%}
.float small{display:block;font-size:${px(22)};font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.float b{display:block;font-size:${px(30)};font-weight:700;line-height:1.2;letter-spacing:-.01em}
.float-dark{top:${px(30)};right:0;background:rgba(15,27,45,.94);border:2px solid rgba(127,162,240,.4)}
.float-dark small{color:${FK.hell}}
.live{flex:0 0 auto;width:${px(18)};height:${px(18)};border-radius:50%;background:${FK.gruen};box-shadow:0 0 0 ${px(8)} rgba(91,214,154,.22),0 0 ${px(24)} rgba(91,214,154,.7)}
.float-white{left:-${px(16)};bottom:${px(50)};background:#fff;color:${FK.navy}}
.float-white small{color:#4A5568;text-transform:none;letter-spacing:0;font-weight:500;font-size:${px(23)};margin-top:${px(3)}}
.float-titel{bottom:${px(50)};left:-${px(16)};max-width:88%}
.float-titel b{font-size:${px(29)}}
.sq{flex:0 0 auto;width:${px(64)};height:${px(64)};border-radius:${px(18)};display:grid;place-items:center;background:${FK.blau};color:#fff}
.sq .ic{width:${px(32)};height:${px(32)}}
.sq-dark{background:rgba(127,162,240,.16);color:${FK.hell};border:2px solid rgba(127,162,240,.35)}
.checks{list-style:none;display:grid;gap:${px(16)}}
.checks li{display:flex;align-items:center;gap:${px(18)};font-size:${px(36)};font-weight:700;letter-spacing:-.01em;line-height:1.2}
.ck{flex:0 0 auto;width:${px(52)};height:${px(52)};border-radius:50%;display:grid;place-items:center;background:${FK.hell};color:${FK.navy}}
.ck .ic{width:${px(30)};height:${px(30)};stroke-width:3}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:${px(16)}}
.tile{display:flex;align-items:center;gap:${px(16)};background:rgba(21,35,58,.85);border:2px solid rgba(127,162,240,.25);border-radius:${px(24)};padding:${px(18)} ${px(20)};font-size:${px(30)};font-weight:700;line-height:1.15;letter-spacing:-.01em}
.tile .sq{width:${px(56)};height:${px(56)};border-radius:${px(16)}}
.tile .sq .ic{width:${px(28)};height:${px(28)}}
.cta{align-self:stretch;display:flex;align-items:center;justify-content:center;gap:${px(18)};background:${FK.hell};color:${FK.navy};font-weight:800;font-size:${px(44)};letter-spacing:-.015em;
  padding:${px(34)} ${px(40)};border-radius:${px(28)};box-shadow:0 0 0 ${px(10)} rgba(127,162,240,.18),0 24px 60px rgba(43,89,195,.55)}
.cta .ic{width:${px(44)};height:${px(44)};stroke-width:2.6}
.row{display:flex;align-items:center;gap:${px(30)}}
.row .cta{align-self:auto;flex:0 0 auto}
.reassure{display:flex;flex-direction:column;gap:${px(8)};font-size:${px(26)};font-weight:600;color:${FK.hell2}}
.reassure span{display:inline-flex;align-items:center;gap:${px(10)}}
.reassure .ic{width:${px(26)};height:${px(26)};color:${FK.gruen};stroke-width:3}
.split{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:${px(40)};min-height:0}
.split .col{display:flex;flex-direction:column;justify-content:center;gap:${px(30)}}
.split .checks li{font-size:${px(34)}}
.note{font-size:${px(26)};font-weight:700;line-height:1.3;color:${FK.weiss}}
.note span{color:${FK.grau};font-weight:500}
/* ---------- Story: Foto-Band oben ---------- */
.sphoto{position:absolute;top:0;left:0;right:0}
.sphoto .img{position:absolute;inset:0;background-size:cover}
.sphoto::after{content:"";position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(11,18,32,.55) 0%,rgba(11,18,32,0) 22%,rgba(11,18,32,0) 52%,rgba(15,27,45,.85) 84%,${FK.navy} 100%)}
.sphoto .float{z-index:2}
.sphoto .float-dark{top:310px;right:40px}
.sphoto .float-white{left:40px;bottom:120px;top:auto;max-width:90%}
.fill{flex:1}
.wrap>*:not(.sphoto){position:relative;z-index:1}
.chips{display:flex;flex-wrap:wrap;gap:${px(12)}}
.chips span{display:inline-flex;align-items:center;gap:${px(10)};padding:${px(12)} ${px(20)};border-radius:999px;background:rgba(127,162,240,.14);border:2px solid rgba(127,162,240,.32);font-size:${px(28)};font-weight:700;color:${FK.hell2}}
.chips .ic{width:${px(28)};height:${px(28)};color:${FK.hell}}
${fmtKey === 'story' ? `h1{font-size:${px(118)}} .wrap{gap:${px(30)}} body.lang h1{font-size:${px(100)}}` : ''}
/* ---------- Querformat ---------- */
.q{flex:1;display:grid;grid-template-columns:1.12fr .88fr;gap:${px(70)};min-height:0}
.qleft{display:flex;flex-direction:column;gap:${px(26)};justify-content:space-between;min-height:0}
.q h1{font-size:${px(104)}}
.q .cta{align-self:flex-start;font-size:${px(40)};padding:${px(28)} ${px(40)}}
.q .checks{gap:${px(10)}}
.q .checks li{font-size:${px(30)}}
.q .ck{width:${px(42)};height:${px(42)}}
.q .tiles{gap:${px(12)}}
.q .tile{font-size:${px(26)};padding:${px(12)} ${px(14)}}
.qphoto{height:100%}
.qphoto .float{max-width:96%}
.qphoto .float-white{left:-${px(60)}}
`;
}

function html(fmtKey, motiv, s) {
  const f = FORMATE[fmtKey];
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${css(fmtKey, f)}</style></head>
<body class="${motiv === 'job' ? '' : 'lang'}"><div class="bg"></div>${orbits(f.w, f.h, fmtKey)}<div class="wrap">${layout(fmtKey, motiv, s)}</div></body></html>`;
}

/* =====================================================================
   RENDERN + Qualitätsprüfung (nichts darf überlaufen / aus der Safe Zone
   ragen; Texte müssen vollständig sichtbar sein)
   ===================================================================== */
(async () => {
  const browser = await chromium.launch();
  const probleme = [];
  let n = 0;
  for (const s of STELLEN) for (const motiv of Object.keys(s.motive)) for (const fmtKey of Object.keys(FORMATE)) {
    const datei = `${s.key}-${MOTIV_NR[motiv]}-${motiv}-${fmtKey}.png`;
    if (FILTER && !datei.includes(FILTER)) continue;
    const f = FORMATE[fmtKey];
    fs.writeFileSync(TMP, html(fmtKey, motiv, s));
    const page = await (await browser.newContext({ viewport: { width: f.w, height: f.h }, deviceScaleFactor: 1 })).newPage();
    await page.goto('file://' + TMP, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const check = await page.evaluate(([pad, W, H]) => {
      const out = [];
      const minY = pad[0], maxY = H - pad[2], minX = pad[3] - 30, maxX = W - pad[1] + 30;
      document.querySelectorAll('.wrap *').forEach(el => {
        if (el.closest('svg') && el.tagName !== 'svg') return;
        const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
        const isText = el.matches('h1,.pill,.jobline,.checks li,.tile,.cta,.float,.reassure,.note,.logo');
        if (isText && (r.top < minY - 1 || r.bottom > maxY + 1 || r.left < minX || r.right > maxX)) out.push((typeof el.className === 'string' ? el.className : el.className.baseVal) || el.tagName);
        if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') out.push('overflow:' + el.className);
      });
      const ph = document.querySelector('.photo'); if (ph && ph.getBoundingClientRect().height < 120) out.push('photo zu klein (' + Math.round(ph.getBoundingClientRect().height) + 'px)');
      return out;
    }, [f.pad, f.w, f.h]);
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
