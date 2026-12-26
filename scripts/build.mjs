// Erzeugt alle festen SVGs des Profil-READMEs in assets/ (hell und dunkel in einer Datei).
// Die Statistik entsteht getrennt in stats.mjs, weil sie Daten von der GitHub-API braucht.
//
//   node scripts/build.mjs

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { t, text, wrap, measure, panel, icon, dataUri, rng, doc, r } from './lib/svg.mjs';

const OUT = fileURLToPath(new URL('../assets/', import.meta.url));
const media = (f) => dataUri(fileURLToPath(new URL(`./media/${f}`, import.meta.url)));
mkdirSync(OUT, { recursive: true });

const write = (name, svg) => writeFileSync(`${OUT}${name}.svg`, svg);

/* ======================================================================
   Banner: Wortmarke wie im OG-Bild, Signaturbild als Panel, schwebende Partikel
   ====================================================================== */

function banner() {
  const W = 1200, H = 420, X = 2, Y = 2, PW = 1188, PH = 408, S = 8;
  const rand = rng(174);

  let particles = '';
  for (let i = 0; i < 70; i++) {
    const x = X + 16 + rand() * (PW - 32);
    const y = Y + 60 + rand() * (PH - 40);
    const behindText = x < 760;
    const o = (behindText ? 0.12 + rand() * 0.22 : 0.35 + rand() * 0.5).toFixed(2);
    const rad = (1.2 + rand() * 2.6).toFixed(1);
    const fill = t.particles[Math.floor(rand() * t.particles.length)];
    const dx = Math.round((rand() - 0.5) * 70);
    const dy = -Math.round(60 + rand() * 140);
    const d = (9 + rand() * 12).toFixed(1);
    const delay = (-rand() * d).toFixed(1);
    particles += `<circle class="p" cx="${r(x)}" cy="${r(y)}" r="${rad}" fill="${fill}" style="--o:${o};--dx:${dx}px;--dy:${dy}px;--d:${d}s;--delay:${delay}s"/>`;
  }

  // Textblock links, senkrecht mittig
  const tx = 72;
  const h1 = 82;
  const lead = wrap('Websites, my own software projects and game modes – interactive whenever possible, so you can try them right away.', 640, { size: 26 });
  const blockH = 30 + 96 + 24 + lead.length * 36 + 42;
  const top = Y + (PH - blockH) / 2;
  const eyebrowY = top + 18;
  const h1Y = eyebrowY + 96;
  const leadY = h1Y + 58;
  const urlY = leadY + (lead.length - 1) * 36 + 56;
  const preW = measure('Hi, I’m ', { weight: 700, size: h1 });
  const awaW = measure('Awa.', { weight: 700, size: h1 });

  // Signaturbild rechts
  const ps = 300;
  const px = X + PW - ps - 70;
  const py = Y + (PH - ps) / 2 - 2;

  const style = `
.p{opacity:0;animation:float var(--d) linear var(--delay) infinite}
@keyframes float{0%{transform:translate(0,0);opacity:0}15%{opacity:var(--o)}80%{opacity:var(--o)}100%{transform:translate(var(--dx),var(--dy));opacity:0}}
.glow{transform-origin:${px + ps / 2}px ${py + ps / 2}px;animation:breathe 8s ease-in-out infinite alternate}
@keyframes breathe{from{opacity:.5;transform:scale(1)}to{opacity:.85;transform:scale(1.08)}}
@media (prefers-reduced-motion:reduce){.p{animation-duration:calc(var(--d) * 2.5)}.glow{animation-duration:16s}}`;

  const defs = `
<clipPath id="frame"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="24"/></clipPath>
<clipPath id="portrait"><rect x="${px}" y="${py}" width="${ps}" height="${ps}" rx="20"/></clipPath>
<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1.4" fill="${t.dots}"/></pattern>
<linearGradient id="fadeIn" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="fade"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="url(#fadeIn)"/></mask>
<radialGradient id="glow"><stop offset="0" stop-color="${t.hl}" stop-opacity=".9"/><stop offset="1" stop-color="${t.hl}" stop-opacity="0"/></radialGradient>`;

  const body = `
<rect x="${X + S}" y="${Y + S}" width="${PW}" height="${PH}" rx="24" fill="${t.frame}"/>
<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="24" fill="${t.bg}"/>
<g clip-path="url(#frame)">
  <rect x="${X}" y="${Y}" width="${PW}" height="${PH}" fill="url(#dots)" mask="url(#fade)"/>
  <ellipse class="glow" cx="${px + ps / 2}" cy="${py + ps / 2}" rx="340" ry="230" fill="url(#glow)"/>
  ${particles}
</g>
${text(tx, eyebrowY, 'Web development · Simulations · Modding', { font: 'mono', size: 19, fill: t.label })}
<rect x="${r(tx + preW - 6)}" y="${r(h1Y - h1 * 0.4)}" width="${r(awaW + 12)}" height="${r(h1 * 0.5)}" fill="${t.mark}"/>
${text(tx, h1Y, 'Hi, I’m', { weight: 700, size: h1, fill: t.text })}
${text(tx + preW, h1Y, 'Awa.', { weight: 700, size: h1, fill: t.text })}
${lead.map((line, i) => text(tx, leadY + i * 36, line, { size: 26, fill: t.soft })).join('\n')}
${text(tx, urlY, 'awa0174.github.io ↗', { font: 'mono', size: 19, fill: t.accent })}
<rect x="${px + S}" y="${py + S}" width="${ps}" height="${ps}" rx="20" fill="${t.frame}"/>
<image href="${media('awa-480.webp')}" x="${px}" y="${py}" width="${ps}" height="${ps}" preserveAspectRatio="xMidYMid slice" clip-path="url(#portrait)"/>
<rect x="${px}" y="${py}" width="${ps}" height="${ps}" rx="20" fill="none" stroke="${t.frame}" stroke-width="2"/>
<rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="24" fill="none" stroke="${t.frame}" stroke-width="2"/>`;

  return doc(W, H, {
    title: 'Hi, I’m Awa.',
    desc: 'Web development, simulations and modding. Websites, my own software projects and game modes – interactive whenever possible. awa0174.github.io',
    style, defs,
  }, body);
}

/* ======================================================================
   Tippzeile: SMIL statt CSS, damit sie auch in Safari läuft
   ====================================================================== */

const phrases = [
  'builds an aim trainer in Rust',
  'teaches a voice assistant to run offline',
  'builds a particle engine for the browser',
  'writes Lua game modes for nanos world',
  'makes addons for Garry’s Mod',
  'builds a Tokyo Ghoul server for nanos world',
  'tests trading ideas on a demo account',
  'turns medical tech into hands-on labs',
  'builds websites without a framework',
];

function typing() {
  const W = 1200, H = 64, size = 28, y = 41;
  const typeStep = 0.06, delStep = 0.025, hold = 2.6, gap = 0.4;
  const slots = phrases.map((p) => [...p].length * (typeStep + delStep) + hold + gap);
  const T = slots.reduce((a, b) => a + b, 0);
  const k = (s) => (s / T).toFixed(5);

  let defs = '';
  let body = '';
  let t0 = 0;
  phrases.forEach((p, i) => {
    const n = [...p].length;
    const w = measure(p, { font: 'mono', size });
    const x0 = (W - w) / 2;
    const cw = w / n;
    const times = ['0'], widths = ['0'];
    for (let c = 1; c <= n; c++) { times.push(k(t0 + c * typeStep)); widths.push(r(c * cw)); }
    const holdEnd = t0 + n * typeStep + hold;
    for (let c = n - 1; c >= 0; c--) { times.push(k(holdEnd + (n - c) * delStep)); widths.push(r(c * cw)); }
    const end = holdEnd + n * delStep;
    const vis = i === 0 ? { times: `0;${k(end)}`, values: '1;0' } : { times: `0;${k(t0)};${k(end)}`, values: '0;1;0' };
    const anim = (attr, values) => `<animate attributeName="${attr}" values="${values}" keyTimes="${times.join(';')}" dur="${r(T)}s" repeatCount="indefinite" calcMode="discrete"/>`;

    defs += `<clipPath id="c${i}"><rect x="${r(x0)}" y="0" width="0" height="${H}">${anim('width', widths.join(';'))}</rect></clipPath>`;
    body += `<g clip-path="url(#c${i})">${text(x0, y, p, { font: 'mono', size, fill: t.accent })}</g>`;
    body += `<g opacity="0"><animate attributeName="opacity" values="${vis.values}" keyTimes="${vis.times}" dur="${r(T)}s" repeatCount="indefinite" calcMode="discrete"/>`
      + `<rect class="cursor" x="${r(x0)}" y="${y - size * 0.78}" width="3" height="${size * 0.95}" fill="${t.accent}">${anim('x', widths.map((v) => r(x0 + Number(v) + 2)).join(';'))}</rect></g>`;
    t0 += slots[i];
  });

  const style = '.cursor{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}';
  return doc(W, H, { title: 'Awa …', desc: phrases.join(' · '), style, defs }, body);
}

/* ======================================================================
   Schaltflächen wie auf der Website (Pille mit hartem Schatten)
   ====================================================================== */

const buttons = {
  portfolio: { label: 'View portfolio', arrow: true, primary: true },
  demo: { label: 'Launch live demo', arrow: true },
  discord: { label: 'Discord', icon: 'discord' },
  steam: { label: 'Steam', icon: 'steam' },
  github: { label: 'Code', icon: 'github' },
  feedback: { label: 'Give feedback', arrow: true },
};

function button({ label, icon: ic, arrow, primary }) {
  const size = 17, weight = 600, h = 44, padX = 22, icSize = 18, gap = 10, S = 3;
  const str = arrow ? `${label} ↗` : label;
  const tw = measure(str, { size, weight });
  const w = padX * 2 + tw + (ic ? icSize + gap : 0);
  const fill = primary ? t.accent : t.card;
  const color = primary ? t.onAccent : t.text;
  const shadow = primary ? t.btnShadow : t.frame;
  const x = 1.5, y = 1.5;
  const body = `
<rect x="${x + S}" y="${y + S}" width="${r(w)}" height="${h}" rx="${h / 2}" fill="${shadow}"/>
<rect x="${x}" y="${y}" width="${r(w)}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${primary ? t.accent : t.frame}" stroke-width="1.5"/>
${ic ? icon(ic, x + padX, y + (h - icSize) / 2, icSize, color) : ''}
${text(x + padX + (ic ? icSize + gap : 0), y + h / 2 + 6, str, { size, weight, fill: color })}`;
  return doc(Math.ceil(w + S + 4), h + S + 4, { title: str }, body);
}

/* ======================================================================
   Projektkarten (Manga-Panels mit Screenshot oder Beispiel)
   ====================================================================== */

const cards = {
  particle: {
    status: ['live', 'Live demo'], meta: 'Web app · v1.0', title: 'Particle Playground',
    lead: 'A browser editor for building particle effects like galaxies, fireworks or northern lights, animating them and exporting them as video – on desktop and on mobile.',
    tags: ['TypeScript', 'WebGL2', 'React', 'GLSL'], img: 'particle-northern-1200.webp',
    alt: 'Editor showing green northern lights made of particles',
    cta: 'Open live demo ↗',
  },
  ayame: {
    status: ['live', 'Live demo'], meta: 'Web · 3D animation', title: 'Ayame',
    lead: 'A procedurally modelled iris made of light that blooms to a song. The lyrics circle the flower, particles react to the bass, and you can rotate, zoom and send a pulse through it.',
    tags: ['TypeScript', 'Three.js', 'WebGL2', 'GLSL'], img: 'ayame-iris-1200.webp',
    alt: 'A glowing violet iris on black, surrounded by thin streams of light particles',
    cta: 'Open live demo ↗',
  },
  medlab: {
    status: ['wip', 'In progress'], meta: 'Learning platform · 3 labs', title: 'MedLab Studio',
    lead: 'Medical technology you can play with: add noise to a synthetic ECG and filter it clean again, measure your reaction time or compare two device interfaces.',
    tags: ['TypeScript', 'Python', 'FastAPI'], img: 'medlab-ecg-640.webp', cta: 'View code →',
  },
  jack: {
    status: ['jam', '1st place'], meta: 'Halloween Game Jam 2026 · nanos world', title: 'Jack’s Last Show',
    lead: 'Our winning entry for the nanos world Halloween Game Jam 2026: a party game mode for up to 12 players in a circus tent around Jack in the Box. Events and cards decide who’s left standing.',
    tags: ['Lua', 'nanos world', 'WebUI'], img: 'jacks-last-show-640.webp', cta: 'View code →',
  },
  timetales: {
    status: ['private', 'Private'], meta: 'Garry’s Mod · 3 Addons', title: 'TimeTales',
    lead: 'I built three addons for TimeTales, a Harry Potter roleplay server. One example: the head student election starts on its own every month.',
    tags: ['Lua', 'Garry’s Mod', 'MySQL'], cta: 'Details on my website ↗',
    example: {
      kicker: 'Example: my addon', code: 'tt_schuelersprecher', title: 'Head student election',
      steps: [
        ['−14 days', 'Candidacy and campaign open'],
        ['−3 days', 'Nominations close, postal vote opens'],
        ['Election', 'Ceremony in the Great Hall'],
        ['Ceremony', 'Count, run-off if needed, appointment'],
      ],
    },
  },
  wardzero: {
    status: ['private', 'Private'], meta: 'nanos world · early prototype', title: 'Ward Zero',
    lead: 'An open-world RPG and roleplay server inspired by Tokyo Ghoul. I’m building the server code, a generator for the Kurogane district, combat prototypes and the whole character pipeline.',
    tags: ['Lua', 'nanos world', 'Unreal Engine', 'Blender'], cta: 'Private repo · ask me on Discord',
    example: {
      kicker: 'Inside the project', code: 'ward-zero', title: 'What I’m building',
      steps: [
        ['Server', 'Lua packages for characters and weapons'],
        ['Map', 'Generator for the Kurogane district'],
        ['Combat', 'Quinque weapons and kagune prototypes'],
        ['Pipeline', 'Blender → Unreal → nanos world'],
      ],
    },
  },
  jutsu: {
    status: ['private', 'Private'], meta: 'Blender add-on · v1.3', title: 'Jutsu Animation Pipeline',
    lead: 'A Blender add-on for posing hand signs and weapon grips, plus scripts that carry an animation from Blender through Unreal into a running nanos world server. First test: a fire-style jutsu.',
    tags: ['Python', 'Blender', 'Unreal Engine', 'Lua'], cta: 'Private repo · ask me on Discord',
    example: {
      kicker: 'Example: my pipeline', code: 'katon_test', title: 'From Blender to the server',
      steps: [
        ['Pose', 'Hand signs with my add-on'],
        ['Export', 'FBX straight from Blender'],
        ['Import', 'Animation montage in Unreal'],
        ['Play', 'Test package on the game server'],
      ],
    },
  },
  kronosis: {
    status: ['private', 'Private'], meta: 'Trading AI · demo account only', title: 'Kronosis',
    lead: 'A learning and research platform for rule-based gold trading. Every signal passes validation and a risk layer before an order reaches a MetaTrader 5 demo account. Real-money accounts are refused by design.',
    tags: ['Python', 'FastAPI', 'React', 'MetaTrader 5'], cta: 'Private repo · ask me on Discord',
    example: {
      kicker: 'Example: one trade', code: 'kronosis run', title: 'Every signal gets checked',
      steps: [
        ['Signal', 'Rule-based setup for gold'],
        ['Check', 'Validated on held-out data'],
        ['Risk', 'Position size, news pause, kill switch'],
        ['Demo', 'Staggered limit orders on MT5 demo'],
      ],
    },
  },
  yosamu: {
    status: ['private', 'Private'], meta: 'Desktop app · v1.2', title: 'YOSAMU',
    lead: 'An aim trainer for tactical shooters with a coach that runs fully offline: a skill radar from eight standardized tests, a 30-day plan, and an error analysis that replays the moment you missed in slow motion.',
    tags: ['Rust', 'Bevy', 'SQLite'], img: 'yosamu-1200.webp',
    cta: 'Private repo · ask me on Discord',
  },
  kira: {
    status: ['private', 'Private'], meta: 'Voice assistant · Windows', title: 'Kira',
    lead: 'My German voice assistant that runs entirely on my own PC: a local language model, local speech recognition and her own voice. Say “Kira” and she listens, answers and opens programs and games. The successor to my Jarvis fork.',
    tags: ['Rust', 'Tauri', 'Ollama', 'whisper.cpp'], img: 'kira-kern-1200.webp',
    cta: 'Private repo · ask me on Discord',
  },
  kiraos: {
    status: ['wip', 'Planned'], meta: 'Operating system · early stage', title: 'Kira OS',
    lead: 'An operating system with Kira built in. Instead of an app on top of Windows, she becomes part of the system itself, and the goal is to give her full access to it: files, programs and settings, all controlled by voice.',
    tags: ['Kira', 'Local AI', 'Voice control'], cta: 'Private repo · ask me on Discord',
    example: {
      kicker: 'The plan', code: 'kira-os', title: 'Kira as part of the system',
      steps: [
        ['Today', 'Kira runs as an app on Windows'],
        ['Next', 'Kira starts together with the system'],
        ['Goal', 'Full access to files, programs, settings'],
        ['Always', 'Everything stays on my own machine'],
      ],
    },
  },
  valorant: {
    status: ['wip', 'In progress'], meta: 'Desktop tool · first version', title: 'Valorant Coach',
    lead: 'Records a VALORANT replay through OBS, finds my kills and deaths by reading the markers on the replay timeline and cuts a clip for each one, with an AI comment per scene. It never clicks inside the game.',
    tags: ['Python', 'OpenCV', 'OBS', 'FFmpeg'], cta: 'View code →',
    example: {
      kicker: 'How it works', code: 'coach', title: 'From replay to report',
      steps: [
        ['Record', 'OBS captures the replay'],
        ['Read', 'Kill and death markers on the timeline'],
        ['Cut', 'One clip per moment with FFmpeg'],
        ['Report', 'Scenes and comments in the browser'],
      ],
    },
  },
  fisch: {
    status: ['private', 'Private'], meta: 'Website · local prototype', title: 'Website for a fish deli',
    lead: 'A website for a fish deli that sells at weekly markets: market dates with cancellations, the product range, and daily prices the owner publishes for every stall at once. Built on a real MySQL database with roles, so the owner only sees prices.',
    tags: ['Next.js', 'TypeScript', 'MySQL', 'Tailwind'], img: 'fisch-admin-800.webp',
    cta: 'Private repo · ask me on Discord',
  },
  bfc: {
    status: ['private', 'Private'], meta: 'Discord bot · v0.1', title: 'Beyond Frame Control',
    lead: 'The control center for Ward Zero: a Python Discord bot plus a Lua bridge, so the team can handle permissions, moderation and the game server straight from Discord, with an audit log for every action.',
    tags: ['Python', 'Lua', 'Discord', 'SQLite'], cta: 'Private repo · ask me on Discord',
    example: {
      kicker: 'How it connects', code: 'bfc', title: 'From game server to Discord',
      steps: [
        ['Server', 'Lua bridge on nanos world'],
        ['API', 'Password-protected HTTP'],
        ['Core', 'Permissions, audit log, game status'],
        ['Discord', 'One module per feature'],
      ],
    },
  },
};

/** Status-Pille: die Arten unterscheiden sich in der Form, nicht nur in der Farbe. */
function status(kind, label, x, y) {
  const size = 14, h = 26, padL = 10, dot = 9, gap = 8, padR = 12;
  const w = padL + dot + gap + measure(label, { font: 'mono', size }) + padR;
  let fill = t.card, color = t.text, dash = '', dotFill = 'none', dotStroke = t.text;
  if (kind === 'live') {
    fill = t.liveFill; color = t.liveText; dotFill = dotStroke = t.liveDot;
  } else if (kind === 'jam') {
    fill = t.frame; color = t.card; dotFill = dotStroke = t.jamDot;
  } else if (kind === 'fork') {
    dash = ' stroke-dasharray="5 3"';
  } else if (kind === 'private') {
    dash = ' stroke-dasharray="0.1 4" stroke-linecap="round"';
  }
  const cx = x + padL + dot / 2, cy = y + h / 2;
  let dotSvg = `<circle cx="${r(cx)}" cy="${r(cy)}" r="${dot / 2 - 0.75}" fill="${dotFill}" stroke="${dotStroke}" stroke-width="1.5"/>`;
  if (kind === 'wip') {
    const rr = dot / 2 - 0.75;
    dotSvg += `<path d="M${r(cx)} ${r(cy - rr)} A${rr} ${rr} 0 0 0 ${r(cx)} ${r(cy + rr)} Z" fill="${dotStroke}"/>`;
  }
  return {
    w,
    svg: `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${t.frame}" stroke-width="1.5"${dash}/>${dotSvg}`
      + text(x + padL + dot + gap, y + h / 2 + 5, label, { font: 'mono', size, fill: color }),
  };
}

function tagRow(list, x, y) {
  const size = 14, h = 28, pad = 10, gap = 8;
  let cx = x, svg = '';
  for (const tag of list) {
    const w = measure(tag, { font: 'mono', size }) + pad * 2;
    svg += `<rect x="${r(cx)}" y="${r(y)}" width="${r(w)}" height="${h}" rx="6" fill="${t.card2}" stroke="${t.line}"/>`
      + text(cx + pad, y + h / 2 + 5, tag, { font: 'mono', size, fill: t.text });
    cx += w + gap;
  }
  return svg;
}

/** Text des Kartenkörpers; gibt SVG und benötigte Höhe zurück. */
function cardBody(c, x, y, width, { titleSize = 34, leadSize = 21 } = {}) {
  let svg = '';
  const st = status(c.status[0], c.status[1], x, y);
  svg += st.svg + text(x + st.w + 12, y + 19, c.meta, { size: 16, fill: t.muted });
  let size = titleSize;
  while (measure(c.title, { weight: 700, size }) > width) size -= 1;
  const titleY = y + 26 + 20 + size * 0.9;
  svg += text(x, titleY, c.title, { weight: 700, size, fill: t.text });
  const lh = Math.round(leadSize * 1.45);
  const lines = wrap(c.lead, width, { size: leadSize });
  const leadY = titleY + 16 + leadSize * 1.1;
  svg += lines.map((l, i) => text(x, leadY + i * lh, l, { size: leadSize, fill: t.soft })).join('');
  const tagsY = leadY + (lines.length - 1) * lh + 22;
  svg += tagRow(c.tags, x, tagsY);
  const ctaY = tagsY + 28 + 40;
  svg += text(x, ctaY, c.cta, { weight: 600, size: 18, fill: t.accent });
  return { svg, height: ctaY - y + 6 };
}

function exampleBox(ex, x, y, w, h) {
  const bw = Math.min(440, w - 64);
  const bh = 236;
  const bx = x + (w - bw) / 2, by = y + (h - bh) / 2 - 2;
  let svg = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${t.card2}"/>`;
  svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#dots)"/>`;
  svg += panel(bx, by, bw, bh, { radius: 12, shadow: 4 });
  const kx = bx + 18;
  const kickW = measure(`${ex.kicker} `, { size: 13 });
  svg += text(kx, by + 28, ex.kicker, { size: 13, fill: t.muted });
  const codeW = measure(ex.code, { font: 'mono', size: 12 }) + 12;
  svg += `<rect x="${r(kx + kickW)}" y="${by + 14}" width="${r(codeW)}" height="20" rx="5" fill="${t.card2}" stroke="${t.line}"/>`
    + text(kx + kickW + 6, by + 28, ex.code, { font: 'mono', size: 12, fill: t.text });
  svg += text(kx, by + 58, ex.title, { weight: 700, size: 20, fill: t.text });
  ex.steps.forEach(([when, what], i) => {
    const sy = by + 78 + i * 38;
    svg += `<line x1="${kx}" x2="${bx + bw - 18}" y1="${sy}" y2="${sy}" stroke="${t.line}"/>`;
    const cw = measure(when, { font: 'mono', size: 12 }) + 14;
    svg += `<rect x="${kx}" y="${sy + 9}" width="${r(cw)}" height="20" rx="10" fill="${i === 3 ? t.hl : t.card}" stroke="${t.frame}"/>`
      + text(kx + 7, sy + 23, when, { font: 'mono', size: 12, fill: i === 3 ? t.onHl : t.text });
    svg += text(kx + 100, sy + 24, what, { size: 15, fill: t.soft });
  });
  return svg;
}

const dotsPattern = `<pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.2" fill="${t.dots}"/></pattern>`;

/** Kleine Karte für das 2er-Raster; height = gemeinsame Höhe der Reihe. */
function smallCard(c, height) {
  const W = 600, X = 2, Y = 2, CW = 588, S = 6, MH = 294, pad = 30;
  const b = cardBody(c, X + pad, Y + MH + 28, CW - pad * 2);
  const CH = height ?? MH + 28 + b.height + 26;
  const mediaSvg = c.img
    ? `<image href="${media(c.img)}" x="${X}" y="${Y}" width="${CW}" height="${MH}" preserveAspectRatio="xMidYMid slice"/>`
    : exampleBox(c.example, X, Y, CW, MH);
  const body = `
<rect x="${X + S}" y="${Y + S}" width="${CW}" height="${CH}" rx="16" fill="${t.frame}"/>
<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="16" fill="${t.card}"/>
<g clip-path="url(#card)">${mediaSvg}</g>
<line x1="${X}" x2="${X + CW}" y1="${Y + MH}" y2="${Y + MH}" stroke="${t.frame}" stroke-width="1.5"/>
${b.svg}
<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="16" fill="none" stroke="${t.frame}" stroke-width="1.5"/>`;
  const defs = `<clipPath id="card"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="16"/></clipPath>${dotsPattern}`;
  return { height: CH, svg: doc(W, CH + S + 4, { title: c.title, desc: `${c.status[1]} · ${c.meta}. ${c.lead}`, defs }, body) };
}

function featuredCard(c) {
  const W = 1200, X = 2, Y = 2, CW = 1188, S = 8, MW = 640, CH = 400;
  const bx = X + MW + 46, bw = CW - MW - 46 * 2;
  // Körper zuerst messen, dann senkrecht mittig setzen
  const probe = cardBody(c, bx, 0, bw, { titleSize: 44, leadSize: 21 });
  const by = Y + (CH - probe.height) / 2;
  const b = cardBody(c, bx, by, bw, { titleSize: 44, leadSize: 21 });
  const body = `
<rect x="${X + S}" y="${Y + S}" width="${CW}" height="${CH}" rx="18" fill="${t.frame}"/>
<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="18" fill="${t.card}"/>
<g clip-path="url(#card)"><image href="${media(c.img)}" x="${X}" y="${Y}" width="${MW}" height="${CH}" preserveAspectRatio="xMidYMid slice"/></g>
<line x1="${X + MW}" x2="${X + MW}" y1="${Y}" y2="${Y + CH}" stroke="${t.frame}" stroke-width="1.5"/>
${b.svg}
<rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="18" fill="none" stroke="${t.frame}" stroke-width="2"/>`;
  const defs = `<clipPath id="card"><rect x="${X}" y="${Y}" width="${CW}" height="${CH}" rx="18"/></clipPath>`;
  return doc(W, CH + S + 4, { title: c.title, desc: `${c.status[1]} · ${c.meta}. ${c.lead}`, defs }, body);
}

/* ======================================================================
   Argos: ausführliche Projektkarte mit Erfolgen, Baustellen und Fehlschlägen
   ====================================================================== */

const argos = {
  status: ['wip', 'Learning project'], meta: 'Trading AI · demo account only · 61 tests', title: 'Argos',
  lead: 'My step-by-step trading AI: a first backtest, then a risk layer that checks every order, a validation suite that tries to prove a strategy was just luck, and paper trading on a MetaTrader 5 demo account. Real-money accounts are refused.',
  tags: ['Python', 'pandas', 'NumPy', 'MetaTrader 5', 'unittest'],
  columns: [
    {
      kind: 'ok', heading: 'What worked',
      items: [
        ['Risk layer before every order', '10 safeguards: 1 % risk per trade, daily loss lock, drawdown guard, news pause and a kill switch.'],
        ['Validation that catches luck', 'Walk-forward, Monte Carlo, Deflated Sharpe and a random-timing test. On random prices the strategy fails 6 of 7 checks – as it should.'],
        ['61 tests, all green', 'They run offline, with a mocked MetaTrader 5 that proves a real-money account gets refused.'],
      ],
    },
    {
      kind: 'wip', heading: 'Still building',
      items: [
        ['Gold signals into paper trading', '7 gold signals already run through validation, but not yet through the risk layer and onto the demo account.'],
        ['First run on a real MT5 terminal', 'So far paper trading is only tested against a mock. The first real run starts as a dry run.'],
        ['Decay check', 'Needs 60 days of demo account history before it can tell whether an edge is fading.'],
        ['Asian vs European session', 'Needs hourly data from MT5. With daily data it can only split night and US hours.'],
      ],
    },
    {
      kind: 'no', heading: 'What didn’t work',
      items: [
        ['Order flow', 'Needs paid CME tick data, so I dropped it for now.'],
        ['Spot-futures basis', 'Free data closes at different times, so the measurement error is bigger than the basis itself.'],
        ['True VWAP', 'Needs minute data. A 20-day VWAP from daily bars stands in for it.'],
        ['Spread lock in backtests', 'Daily data has no real spreads, so this safeguard never fires in a backtest.'],
      ],
    },
  ],
  cta: 'View code on GitHub →',
};

/** Kreis-Marker je Spalte; die Arten unterscheiden sich in der Form, nicht nur in der Farbe. */
function marker(kind, cx, cy, rad) {
  let svg = `<circle cx="${r(cx)}" cy="${r(cy)}" r="${rad}" fill="${kind === 'ok' ? t.hl : t.card}" stroke="${t.frame}" stroke-width="1.75"/>`;
  const k = rad * 0.45;
  if (kind === 'ok') {
    svg += `<polyline points="${r(cx - k)},${r(cy)} ${r(cx - k * 0.2)},${r(cy + k * 0.75)} ${r(cx + k)},${r(cy - k * 0.7)}" fill="none" stroke="${t.onHl}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (kind === 'wip') {
    svg += `<path d="M${r(cx)} ${r(cy - rad)} A${rad} ${rad} 0 0 0 ${r(cx)} ${r(cy + rad)} Z" fill="${t.frame}"/>`;
  } else {
    svg += `<path d="M${r(cx - k)} ${r(cy - k)} L${r(cx + k)} ${r(cy + k)} M${r(cx + k)} ${r(cy - k)} L${r(cx - k)} ${r(cy + k)}" stroke="${t.text}" stroke-width="2.25" stroke-linecap="round"/>`;
  }
  return svg;
}

function argosPanel(c) {
  const W = 1200, X = 2, Y = 2, PW = 1188, S = 8, pad = 40;
  const iw = PW - pad * 2;
  let body = '';
  // Kopf: Status, Titel, Text, Tags
  const st = status(c.status[0], c.status[1], X + pad, Y + pad);
  let head = st.svg + text(X + pad + st.w + 12, Y + pad + 19, c.meta, { size: 16, fill: t.muted });
  const titleY = Y + pad + 26 + 20 + 44 * 0.9;
  head += text(X + pad, titleY, c.title, { weight: 700, size: 44, fill: t.text });
  const leadLines = wrap(c.lead, iw, { size: 20 });
  const leadY = titleY + 40;
  head += leadLines.map((l, i) => text(X + pad, leadY + i * 29, l, { size: 20, fill: t.soft })).join('');
  const tagsY = leadY + (leadLines.length - 1) * 29 + 22;
  head += tagRow(c.tags, X + pad, tagsY);

  // Drei Spalten, gemeinsame Höhe
  const colsY = tagsY + 28 + 32, gap = 20, colW = (iw - gap * 2) / 3, cp = 22, tw = colW - cp * 2;
  const laid = c.columns.map((col) => {
    let y = 62, svg = '';
    col.items.forEach(([title, desc], i) => {
      if (i > 0) { svg += `<line x1="0" x2="${r(tw)}" y1="${y - 16}" y2="${y - 16}" stroke="${t.line}"/>`; }
      const tl = wrap(title, tw, { size: 17, weight: 700 });
      tl.forEach((l, j) => { svg += text(0, y + 4 + j * 22, l, { size: 17, weight: 700, fill: t.text }); });
      y += 4 + (tl.length - 1) * 22 + 24;
      const dl = wrap(desc, tw, { size: 15 });
      dl.forEach((l, j) => { svg += text(0, y + j * 21, l, { size: 15, fill: t.soft }); });
      y += (dl.length - 1) * 21 + 40;
    });
    return { svg, h: y - 12 };
  });
  const colH = Math.max(...laid.map((l) => l.h)) + cp + 6;
  let cols = '';
  c.columns.forEach((col, i) => {
    const x = X + pad + i * (colW + gap);
    cols += panel(x, colsY, colW, colH, { radius: 12, shadow: 4, fill: col.kind === 'ok' ? t.card2 : t.card });
    cols += marker(col.kind, x + cp + 12, colsY + 32, 12);
    cols += text(x + cp + 34, colsY + 39, col.heading, { weight: 700, size: 21, fill: t.text });
    cols += `<line x1="${r(x)}" x2="${r(x + colW)}" y1="${colsY + 58}" y2="${colsY + 58}" stroke="${t.frame}" stroke-width="1.5"/>`;
    cols += `<g transform="translate(${r(x + cp)} ${colsY + 34})">${laid[i].svg}</g>`;
  });
  const ctaY = colsY + colH + 44;
  const PH = ctaY - Y + pad - 8;
  body += panel(X, Y, PW, PH, { radius: 18, shadow: S, stroke: 2 });
  body += `<g clip-path="url(#frame)"><rect x="${X}" y="${Y}" width="${PW}" height="${colsY - 24 - Y}" fill="url(#dots)" opacity=".55"/></g>`;
  body += head + cols;
  body += text(X + pad, ctaY, c.cta, { weight: 600, size: 18, fill: t.accent });
  const defs = `<clipPath id="frame"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="18"/></clipPath>${dotsPattern}`;
  const desc = `${c.status[1]} · ${c.meta}. ${c.lead} `
    + c.columns.map((col) => `${col.heading}: ${col.items.map(([a, b]) => `${a} – ${b}`).join(' ')}`).join(' ');
  return doc(W, PH + S + 4, { title: c.title, desc, defs }, body);
}

/* ======================================================================
   Stack: Werkzeug und wo es steckt – statt einer Icon-Wand
   ====================================================================== */

const stack = [
  { icons: ['rust', 'tauri'], name: 'Rust, Bevy & Tauri', use: 'YOSAMU (Bevy) and Kira (Tauri)' },
  { icons: ['typescript', 'react'], name: 'TypeScript & React', use: 'Particle Playground, MedLab Studio, Jarvis' },
  { icons: ['lua'], name: 'Lua', use: 'Jack’s Last Show, TimeTales, Ward Zero' },
  { icons: ['webgl'], name: 'WebGL2 & GLSL', use: 'Particle Playground and the Ayame iris' },
  { icons: ['python', 'fastapi'], name: 'Python & FastAPI', use: 'MedLab Studio, Argos, Kronosis, Valorant Coach' },
  { icons: ['nodedotjs'], name: 'Node.js', use: 'Bridge in Jarvis' },
  { icons: ['vitest', 'pytest'], name: 'Vitest, pytest, Playwright', use: 'Tests in Particle Playground and MedLab Studio' },
  { icons: ['vite', 'tailwindcss'], name: 'Vite & Tailwind CSS', use: 'Vite in both web apps, Tailwind in MedLab Studio' },
  { icons: ['nextdotjs', 'mysql'], name: 'Next.js & MySQL', use: 'Website for a fish deli, with roles and daily prices' },
  { icons: ['html5', 'css'], name: 'HTML & CSS', use: 'my website – no framework' },
  { icons: ['unrealengine'], name: 'Unreal Engine & Blender', use: 'Asset and animation pipeline for Ward Zero' },
  { icons: ['discord', 'sqlite'], name: 'Discord bots & SQLite', use: 'Beyond Frame Control, YOSAMU and Kira’s memory' },
];

function stackPanel() {
  const W = 1200, X = 2, Y = 2, PW = 1188, S = 8, pad = 36, rowH = 86, colGap = 44;
  const rows = Math.ceil(stack.length / 2);
  const PH = pad * 2 + rows * rowH - 14;
  const colW = (PW - pad * 2 - colGap) / 2;
  let body = panel(X, Y, PW, PH, { radius: 18, shadow: S, stroke: 2 });
  stack.forEach((s, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = X + pad + col * (colW + colGap);
    const y = Y + pad + row * rowH;
    if (row > 0) body += `<line x1="${r(x)}" x2="${r(x + colW)}" y1="${y - 16}" y2="${y - 16}" stroke="${t.line}"/>`;
    s.icons.forEach((ic, j) => {
      const cx = x + j * 54;
      body += `<rect x="${r(cx)}" y="${y}" width="46" height="46" rx="10" fill="${t.card2}" stroke="${t.frame}" stroke-width="1.5"/>`
        + icon(ic, cx + 11, y + 11, 24, t.text);
    });
    const tx = x + 2 * 54 + 14;
    const maxW = colW - (tx - x);
    let us = 16;
    while (measure(s.use, { size: us }) > maxW) us -= 0.5;
    body += text(tx, y + 19, s.name, { weight: 700, size: 19, fill: t.text })
      + text(tx, y + 44, s.use, { size: us, fill: t.muted });
  });
  return doc(W, PH + S + 4, {
    title: 'What I work with',
    desc: stack.map((s) => `${s.name}: ${s.use}`).join('. '),
  }, body);
}

/* ======================================================================
   Kontakt: Sprechblase neben dem Signaturbild
   ====================================================================== */

function contact() {
  const W = 1200, S = 6;
  const av = 136, ax = 2, bx = 196, bw = W - bx - 12, pad = 36;
  const lines = wrap('Questions about the code, an idea for a game mode, a round together or want to build something with me – Discord is the fastest way to reach me. Bugs and suggestions for a project can go straight into an issue.', bw - pad * 2, { size: 20 });
  const bh = pad + 26 + 44 + lines.length * 30 + pad - 8;
  const H = bh + S + 6;
  const by = 2;
  const ay = by + (bh - av) / 2;
  const mid = ay + av / 2;
  const tail = (dx, dy) => `${bx + 1 + dx},${mid - 16 + dy} ${bx - 24 + dx},${mid + dy} ${bx + 1 + dx},${mid + 16 + dy}`;
  const body = `
<rect x="${ax + S}" y="${ay + S}" width="${av}" height="${av}" rx="18" fill="${t.frame}"/>
<image href="${media('awa-480.webp')}" x="${ax}" y="${ay}" width="${av}" height="${av}" clip-path="url(#av)" preserveAspectRatio="xMidYMid slice"/>
<rect x="${ax}" y="${ay}" width="${av}" height="${av}" rx="18" fill="none" stroke="${t.frame}" stroke-width="2"/>
<polygon points="${tail(S, S)}" fill="${t.frame}"/>
${panel(bx, by, bw, bh, { radius: 20, shadow: S, stroke: 2 })}
<polygon points="${tail(0, 0)}" fill="${t.card}"/>
<polyline points="${tail(0, 0)}" fill="none" stroke="${t.frame}" stroke-width="2" stroke-linejoin="round"/>
${text(bx + pad, by + pad + 14, 'Discord · Steam · GitHub issues', { font: 'mono', size: 15, fill: t.label })}
${text(bx + pad, by + pad + 60, 'Let’s talk!', { weight: 700, size: 34, fill: t.text })}
${lines.map((l, i) => text(bx + pad, by + pad + 100 + i * 30, l, { size: 20, fill: t.soft })).join('')}`;
  const defs = `<clipPath id="av"><rect x="${ax}" y="${ay}" width="${av}" height="${av}" rx="18"/></clipPath>`;
  return doc(W, H, { title: 'Let’s talk!', desc: lines.join(' '), defs }, body);
}

/* ======================================================================
   Auszeichnung: Game-Jam-Sieg mit Medaille und Wertungen
   ====================================================================== */

const jamAward = {
  kicker: 'nanos world · Halloween Game Jam 2026 · November 4, 2026',
  title: '1st place at the Halloween Game Jam',
  lead: 'With Jack’s Last Show (submitted as “Death in the Box”), our team TimeTales won the public playtest weekend – plus two special awards.',
  scores: [
    { label: 'Overall', value: '1st place', score: '4.69', top: true },
    { label: 'Best Theme Fit', value: 'Special award', score: '4.77' },
    { label: 'Best Creativity', value: 'Special award', score: '4.74' },
  ],
};

/** Medaille mit Band, nur aus Formen (Emojis haben keine festen Breiten). */
function medal(cx, cy, rad, label) {
  const bw = rad * 0.62, bh = rad * 1.25, top = cy - rad - bh + rad * 0.35;
  const band = (dx, skew) => `<polygon points="${r(cx + dx - bw / 2)},${r(top)} ${r(cx + dx + bw / 2)},${r(top)} ${r(cx + dx + bw / 2 + skew)},${r(cy - rad * 0.4)} ${r(cx + dx - bw / 2 + skew)},${r(cy - rad * 0.4)}" fill="${t.card2}" stroke="${t.frame}" stroke-width="2" stroke-linejoin="round"/>`;
  return band(-bw * 0.55, bw * 0.5) + band(bw * 0.55, -bw * 0.5)
    + `<circle cx="${r(cx + 5)}" cy="${r(cy + 5)}" r="${rad}" fill="${t.btnShadow}"/>`
    + `<circle cx="${r(cx)}" cy="${r(cy)}" r="${rad}" fill="${t.hl}" stroke="${t.frame}" stroke-width="2"/>`
    + `<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(rad * 0.74)}" fill="none" stroke="${t.onHl}" stroke-width="1.5" stroke-dasharray="2 4" stroke-linecap="round"/>`
    + text(cx - measure(label, { weight: 700, size: rad * 0.9 }) / 2, cy + rad * 0.32, label, { weight: 700, size: rad * 0.9, fill: t.onHl });
}

function award() {
  const W = 1200, X = 2, Y = 2, PW = 1188, S = 8, pad = 40;
  const side = 200;
  const tx = X + side + pad, tw = PW - (tx - X) - pad;
  const lines = wrap(jamAward.lead, tw, { size: 20 });
  const kickY = Y + pad + 16;
  const titleY = kickY + 48;
  const leadY = titleY + 38;
  const tilesY = leadY + (lines.length - 1) * 30 + 30;
  const tileH = 74, gap = 16, tileW = (tw - gap * 2) / 3;
  const PH = tilesY + tileH - Y + pad;
  let body = panel(X, Y, PW, PH, { radius: 18, shadow: S, stroke: 2 });
  body += `<g clip-path="url(#frame)"><rect x="${X}" y="${Y}" width="${side}" height="${PH}" fill="url(#dots)"/></g>`;
  body += `<line x1="${X + side}" x2="${X + side}" y1="${Y}" y2="${Y + PH}" stroke="${t.frame}" stroke-width="1.5"/>`;
  body += medal(X + side / 2, Y + PH / 2 + 30, 54, '1');
  body += text(tx, kickY, jamAward.kicker, { font: 'mono', size: 15, fill: t.label });
  body += text(tx, titleY, jamAward.title, { weight: 700, size: 36, fill: t.text });
  body += lines.map((l, i) => text(tx, leadY + i * 30, l, { size: 20, fill: t.soft })).join('');
  jamAward.scores.forEach((s, i) => {
    const x = tx + i * (tileW + gap);
    body += panel(x, tilesY, tileW, tileH, { radius: 12, shadow: 4, fill: s.top ? t.hl : t.card2 });
    const ink = s.top ? t.onHl : t.text;
    body += text(x + 18, tilesY + 30, s.label, { weight: 700, size: 18, fill: ink });
    body += text(x + 18, tilesY + 56, s.value, { size: 15, fill: s.top ? t.onHl : t.muted });
    const sw = measure(s.score, { font: 'mono', size: 30 });
    body += text(x + tileW - 18 - sw, tilesY + 48, s.score, { font: 'mono', size: 30, fill: ink });
  });
  const defs = `<clipPath id="frame"><rect x="${X}" y="${Y}" width="${PW}" height="${PH}" rx="18"/></clipPath>${dotsPattern}`;
  return doc(W, PH + S + 4, {
    title: jamAward.title,
    desc: `${jamAward.kicker}. ${jamAward.lead} ${jamAward.scores.map((s) => `${s.label}: ${s.value}, ${s.score}`).join('. ')}.`,
    defs,
  }, body);
}

/* ====================================================================== */

write('banner', banner());
write('typing', typing());
for (const [id, spec] of Object.entries(buttons)) write(`btn-${id}`, button(spec));
write('card-particle', featuredCard(cards.particle));
write('card-ayame', featuredCard(cards.ayame));
write('card-argos', argosPanel(argos));
write('card-yosamu', featuredCard(cards.yosamu));
write('card-kira', featuredCard(cards.kira));
for (const row of [['medlab', 'valorant'], ['jack', 'timetales'], ['fisch', 'kiraos'], ['wardzero', 'jutsu'], ['kronosis', 'bfc']]) {
  const height = Math.max(...row.map((id) => smallCard(cards[id]).height));
  for (const id of row) write(`card-${id}`, smallCard(cards[id], height).svg);
}
write('award', award());
write('stack', stackPanel());
write('contact', contact());
console.log('SVGs written to assets/');
