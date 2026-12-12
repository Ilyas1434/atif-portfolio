// Static site generator. No dependencies.
//   node src/build.mjs                                -> writes site/
//   SITE_URL=https://example.com node src/build.mjs   -> also canonical URLs, sitemap, absolute social image
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { person, honors, pages, archive, resume, recent, story, journey, eggs } from './content.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.join(here, '..', 'site');
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');
const media = JSON.parse(await fs.readFile(path.join(here, 'media.json'), 'utf8'));
const css = (await fs.readFile(path.join(here, 'styles.css'), 'utf8')).replace(/\s*\n\s*/g, '').replace(/\/\*.*?\*\//g, '');
const js = (await fs.readFile(path.join(here, 'app.js'), 'utf8')).replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*/g, '\n').trim();

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const up = (slug) => (slug ? '../'.repeat(slug.split('/').length) : '');
// Plain keyboard punctuation in the output.
const straight = (html) => html.replace(/[‘’]/g, "'").replace(/[“”]/g, '&quot;');

const CAD = /^(lassi-|lspace-|nasa-cad|nasa-tritruss|nasa-floor-interface|nasa-multinut|nasa-ee-(taper|node|original|new|on-truss|mount)|nasa-conops|sim-0|class-|cnc-(01|10|11|12)|spaceshot-(07|08|09|10)|l1-0[45]|mq9-nx|doc-)/;

function srcset(root, slug, ext) {
  const m = media[slug];
  if (!m) throw new Error(`Unknown image: ${slug}`);
  return m.widths.map((w) => `${root}assets/img/${slug}-${w}.${ext} ${w}w`).join(', ');
}
function pic(root, slug, { alt = '', sizes = '100vw', eager = false, cls = '' } = {}) {
  const m = media[slug];
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  const load = eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<picture><source type="image/avif" srcset="${srcset(root, slug, 'avif')}" sizes="${sizes}"><img${cls ? ` class="${cls}"` : ''} src="${root}assets/img/${slug}-${mid}.webp" srcset="${srcset(root, slug, 'webp')}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}" ${load}></picture>`;
}
const GAL_SIZES = '(min-width:1160px) 340px, (min-width:900px) 31vw, (min-width:561px) 46vw, 48vw';
const portraitish = (slug) => media[slug].h > media[slug].w * 0.95;

function figure(root, item, { sizes = GAL_SIZES, cover = false, eager = false } = {}) {
  if (item.video) {
    const p = media[`poster-${item.video}`];
    const pw = p.widths[Math.min(1, p.widths.length - 1)];
    const tall = p.h > p.w * 1.15 ? ' tall' : '';
    return `<figure class="fig vid${tall}"><video controls preload="none" playsinline poster="${root}assets/img/poster-${item.video}-${pw}.webp" width="${p.w}" height="${p.h}" aria-label="${esc(item.cap)}"><source src="${root}assets/video/${item.video}.mp4" type="video/mp4"></video><figcaption>${esc(item.cap)} (video)</figcaption></figure>`;
  }
  const m = media[item.slug];
  const cad = CAD.test(item.slug);
  const cls = ['fig', cover ? 'cover' : '', cover && portraitish(item.slug) ? 'port' : '', cad ? 'cad' : '', !cover && !cad && m.h > m.w * 1.2 ? 'tall' : ''].filter(Boolean).join(' ');
  const big = `${root}assets/img/${item.slug}-${m.widths.at(-1)}.webp`;
  return `<figure class="${cls}"><a href="${big}" data-lb="${esc(item.cap)}">${pic(root, item.slug, { alt: item.alt, sizes, eager })}</a><figcaption>${esc(item.cap)}</figcaption></figure>`;
}
const gallery = (root, figs) => (figs?.length ? `<div class="gal${figs.length < 3 ? ' few' : ''}">${figs.map((x) => figure(root, x)).join('')}</div>` : '');
function docs(root, list) {
  if (!list?.length) return '';
  return `<div class="docs">${list
    .map((x) => {
      const ext = x.file.split('.').pop().toUpperCase();
      const thumb = x.thumb ? pic(root, x.thumb, { alt: '', sizes: '56px' }) : `<span class="ico">${ext}</span>`;
      return `<a class="doc" href="${root}assets/docs/${x.file}" ${ext === 'PDF' ? 'target="_blank" rel="noopener"' : 'download'}>${thumb}<span><b>${esc(x.title)}</b><span>${esc(x.meta)}</span></span></a>`;
    })
    .join('')}</div>`;
}

const mailto = (p) => `mailto:${p.email}?subject=Summer%202027%20internship`;

function contactBlock(root) {
  const p = person;
  return `<aside class="contact" id="contact" aria-labelledby="contact-h"><div class="wrap">
${pic(root, 'headshot', { alt: 'Atif Mohamed Vavanan', sizes: '168px', cls: 'face rv' })}
<div class="rv">
<h2 id="contact-h">I'm looking for a Summer 2027 internship.</h2>
<p class="lede">I'm interested in structures, mechanical design, and integration and test roles. I'm a U.S. citizen. Email is the best way to reach me.</p>
<div class="btns"><a class="btn red big" href="${mailto(p)}">Email me <i>→</i></a><a class="btn big" href="${root}${p.resume}" target="_blank" rel="noopener">Download resume</a><a class="btn big" href="${p.linkedin}" rel="me noopener" target="_blank">LinkedIn</a></div>
<address class="ways"><a href="mailto:${p.email}">${p.email}</a><a href="mailto:${p.emailSchool}">${p.emailSchool}</a><a href="tel:${p.phoneHref}">${p.phone}</a><a href="${p.github}" rel="me noopener" target="_blank">GitHub</a></address>
</div>
</div></aside>`;
}

function layout({ slug = '', title, desc, body, ld = [], current = '' }) {
  const root = up(slug);
  const home = root || './';
  const url = SITE_URL ? `${SITE_URL}/${slug ? slug + '/' : ''}` : '';
  const nav = [
    [`${home}#experience`, 'Experience', 'work'], [`${home}#projects`, 'Projects', 'project'], [`${home}#story`, 'About', 'about'], [`${root}resume/`, 'Resume', 'resume'],
  ].map(([h, l, k]) => `<a href="${h}"${k === 'about' ? ' class="opt"' : ''}${current === k ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  return straight(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${esc(person.name)}">
<meta name="theme-color" content="#05070d">
${url ? `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">` : ''}
<meta property="og:type" content="${slug ? 'article' : 'profile'}">
<meta property="og:site_name" content="${esc(person.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE_URL || '.'}/assets/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script>
<style>${css.replaceAll('FONTS/', `${root}assets/fonts/`)}</style>
${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x)}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="brand" href="${home}"><span class="full">Atif Mohamed Vavanan</span><span class="short">Atif M.V.</span></a>
<nav class="nav" aria-label="Primary">${nav}</nav>
<a class="btn red sm" href="#contact">Contact</a>
</div></header>
<main id="main">
${body}
</main>
${contactBlock(root)}
<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${esc(person.name)}</span><span><a href="${home}">Home</a> · <a href="${root}archive/">Coursework</a> · <a href="${root}resume/">Resume</a> · <a href="${person.linkedin}" rel="me noopener">LinkedIn</a></span></div></footer>
<div class="dock"><a class="btn red" href="${mailto(person)}">Email me</a><a class="btn" href="${root}${person.resume}" target="_blank" rel="noopener">Resume</a></div>
<script>${js}</script>
</body>
</html>
`);
}

function card(root, p, i) {
  return `<a class="card" href="${root}${p.slug}/"><div class="ph">${pic(root, p.cover.slug, { alt: p.cover.alt, sizes: '(min-width:700px) 520px, 100vw', cls: portraitish(p.cover.slug) ? 'p' : '' })}</div><div class="bd"><span class="when mono">${esc(p.dates)}</span><h3>${esc(p.title)}</h3><p>${esc(p.card)}</p></div></a>`;
}

const rocketSvg = `<svg viewBox="0 0 60 170" aria-hidden="true">
<g class="flame"><path d="M21 118c0 22 5 36 9 50 4-14 9-28 9-50Z" fill="#ffb347"/><path d="M25 118c0 14 3 24 5 33 2-9 5-19 5-33Z" fill="#fff3c4"/></g>
<path d="M13 92 1 120v10l14-9ZM47 92l12 28v10l-14-9Z" fill="#ff6b3d"/>
<path d="M30 0c11 14 17 32 17 54v66H13V54C13 32 19 14 30 0Z" fill="#f4f6fa"/>
<path d="M30 0c6 8 10 17 13 27H17C20 17 24 8 30 0Z" fill="#ff6b3d"/>
<path d="M38 27c6 9 9 18 9 27v66H38Z" fill="#d5dbe6"/>
<circle cx="30" cy="54" r="8" fill="#1c3f7a" stroke="#aab6c8" stroke-width="2.500"/>
<rect x="20" y="118" width="20" height="6" rx="1.500" fill="#8791a3"/>
</svg>`;

const eggArt = {
  l1: `<svg viewBox="0 0 34 120" aria-hidden="true"><path d="M17 86c-5 10-3 22 0 34 3-12 5-24 0-34Z" fill="#ffb347"/><path d="M17 0c6 10 8 20 8 30v52H9V30C9 20 11 10 17 0Z" fill="#2f7d46"/><path d="M9 62 0 84v6l9-6ZM25 62l9 22v6l-9-6Z" fill="#1f5c33"/><circle cx="14" cy="40" r="1.500" fill="#ff8a3d"/><circle cx="20" cy="56" r="1.500" fill="#ff8a3d"/><circle cx="13" cy="70" r="1.500" fill="#ff8a3d"/></svg>`,
  mq9: `<svg viewBox="0 0 150 46" aria-hidden="true"><path d="M4 26c2-8 12-12 22-10h84c8 0 14 3 20 8l-6 4H22c-8 0-14 0-18-2Z" fill="#aeb6c2"/><path d="M52 24h40l34 18h-14L52 30Z" fill="#8d96a4"/><path d="M118 18 134 0h6l-10 20ZM120 26l16 14h6l-12-16Z" fill="#8d96a4"/><path d="M4 26c1-5 6-9 13-10l-2 9Z" fill="#7a8492"/><rect x="143" y="10" width="3" height="28" rx="1.500" fill="#59616e"/></svg>`,
  cassie: `<svg viewBox="0 0 30 150" aria-hidden="true"><path d="M15 96c-6 16-5 34 0 54 5-20 6-38 0-54Z" fill="#fff" opacity=".7"/><path d="M15 0c4 8 6 18 6 28v66H9V28C9 18 11 8 15 0Z" fill="#f4f6fa"/><path d="M15 0c3 6 5 12 5.500 18h-11C10 12 12 6 15 0Z" fill="#ff6b3d"/><path d="M9 74 1 96v4l8-5ZM21 74l8 22v4l-8-5Z" fill="#1c3f7a"/><rect x="9" y="50" width="12" height="5" fill="#1c3f7a"/></svg>`,
  cubesat: `<svg viewBox="0 0 120 70" aria-hidden="true"><path d="M2 22h36v26H2ZM82 22h36v26H82Z" fill="#17263f" stroke="#c9a54a" stroke-width="2"/><path d="M14 22v26M26 22v26M94 22v26M106 22v26M2 35h36M82 35h36" stroke="#c9a54a" stroke-width="1"/><rect x="42" y="14" width="36" height="42" rx="2" fill="#c3cad6"/><rect x="48" y="20" width="24" height="14" fill="#17263f"/><circle cx="60" cy="45" r="5" fill="#59616e"/><path d="M60 14V2M70 56l10 12" stroke="#c3cad6" stroke-width="2"/></svg>`,
  debris: `<svg viewBox="0 0 96 80" aria-hidden="true"><path d="M8 20l14-8 6 12-12 6ZM60 6l12 4-4 10-10-4ZM70 52l16 2-4 14-12-4ZM20 56l10-4 4 10-10 6Z" fill="#8d96a4"/><path d="M40 34h16v14H40Z" fill="#c3cad6"/><path d="M30 36h10v10H30ZM56 36h10v10H56Z" fill="#17263f" stroke="#c9a54a" stroke-width="1.500"/><circle cx="46" cy="20" r="2" fill="#aeb6c2"/><circle cx="84" cy="30" r="2.500" fill="#aeb6c2"/></svg>`,
  moon: `<svg viewBox="0 0 132 140" aria-hidden="true"><circle cx="66" cy="74" r="64" fill="#b9bec8"/><circle cx="44" cy="62" r="13" fill="#9ea4b0"/><circle cx="88" cy="96" r="18" fill="#9ea4b0"/><circle cx="92" cy="50" r="7" fill="#a7adb8"/><circle cx="48" cy="108" r="8" fill="#a7adb8"/><path d="M50 14l10-12 10 12M60 2v12M50 14h20M56 14l4-12 4 12M70 14l10-10 8 12M80 4l-4 12" fill="none" stroke="#20242c" stroke-width="2" stroke-linejoin="round"/></svg>`,
  mars: `<svg viewBox="0 0 104 110" aria-hidden="true"><circle cx="52" cy="58" r="50" fill="#c8623a"/><path d="M18 46c10-8 26-6 34 2s20 4 30-2c-4 12-16 18-30 16S24 56 18 46ZM30 84c10-4 22-2 30 4-10 6-22 6-30-4Z" fill="#a44a28"/><circle cx="74" cy="80" r="6" fill="#b3542f"/><path d="M40 7h18v6H40Z" fill="#e9edf3"/><path d="M52 7V0h6" fill="none" stroke="#e9edf3" stroke-width="2"/><circle cx="43" cy="14" r="2.500" fill="#20242c"/><circle cx="49" cy="14" r="2.500" fill="#20242c"/><circle cx="55" cy="14" r="2.500" fill="#20242c"/></svg>`,
  saturn: `<svg viewBox="0 0 140 90" aria-hidden="true"><ellipse cx="62" cy="48" rx="60" ry="15" fill="none" stroke="#d8c08a" stroke-width="5" transform="rotate(-14 62 48)"/><circle cx="62" cy="48" r="30" fill="#e3c98f"/><path d="M33 40c18 6 40 6 58 0M34 56c18 5 38 5 56 0" stroke="#cdb074" stroke-width="3" fill="none"/><path d="M4 62A60 15 -14 0 0 120 34" fill="none" stroke="#d8c08a" stroke-width="5"/><circle cx="126" cy="14" r="8" fill="#d98a3a"/></svg>`,
};

/* ---------------- Home ---------------- */
function home() {
  const root = '';
  const p = person;
  const proj = pages.filter((x) => x.kind === 'project');
  const leg = (x) => `<li class="leg"><article class="xcard">${x.img ? `<a class="ph" href="${x.href}" tabindex="-1" aria-hidden="true">${pic(root, x.img, { alt: '', sizes: '(min-width:900px) 620px, 90vw' })}</a>` : ''}<div class="bd"><span class="when mono">${esc(x.when)}</span><h3>${esc(x.org)}</h3><p class="role">${esc(x.role)}</p><ul>${x.ul.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${x.href ? `<a class="more" href="${x.href}">Photos and details <i>→</i></a>` : ''}</div></article></li>`;
  const body = `
<section class="hero"><div class="stars"></div><div class="wrap">
<div class="hero-grid">
<div>
<p class="kick in1">Aerospace Engineering, University of Illinois Urbana-Champaign</p>
<h1 class="in2">Atif Mohamed Vavanan</h1>
<p class="lede in3">I study aerospace engineering at Illinois, and this fall I was a structures intern at NASA Langley. I have wanted to build spacecraft since I watched Perseverance land on Mars. I do the CAD and the analysis, but my favorite part is getting my hands on the hardware.</p>
<div class="in4">
<p class="avail">${esc(p.availability)}.</p>
<div class="btns"><a class="btn red" href="${mailto(p)}">Email me <i>→</i></a><a class="btn" href="${p.resume}" target="_blank" rel="noopener">Resume</a><a class="btn" href="${p.linkedin}" target="_blank" rel="me noopener">LinkedIn</a></div>
<p class="facts">U.S. citizen · GPA 3.85 · Graduating December 2028</p>
</div>
</div>
<figure class="portrait">${pic(root, 'headshot', { alt: 'Portrait of Atif Mohamed Vavanan in front of the U.S. and NASA flags', sizes: '(min-width:860px) 340px, 132px', eager: true })}</figure>
</div>
<div class="recent in5">
${recent.map((r) => `<a href="${r.href}"><b>${esc(r.where)}</b><span>${esc(r.text)}</span><i>→</i></a>`).join('\n')}
</div>
</div></section>

<section aria-labelledby="story"><div class="wrap">
<h2 id="story" class="rv">My story</h2>
<div class="story">
<div class="rv">${story.map((t, i) => `<p${i === 0 ? ' class="lede"' : ''}>${esc(t)}</p>`).join('')}</div>
<div class="trio">
${figure(root, { slug: 'me-rocket', cap: 'With a Spaceshot rocket', alt: 'Atif standing next to a rocket taller than he is' }, { sizes: '(min-width:860px) 150px, 31vw' })}
${figure(root, { slug: 'me-drill', cap: 'At NASA Langley', alt: 'Atif using a power drill on truss hardware' }, { sizes: '(min-width:860px) 150px, 31vw' })}
${figure(root, { slug: 'me-hike', cap: 'Hiking', alt: 'Atif with a backpack looking out over a mountain valley' }, { sizes: '(min-width:860px) 150px, 31vw' })}
</div>
</div>
</div></section>

<section class="flight" id="experience" data-view="flight" aria-labelledby="xp-h">
<div class="wrap">
<div class="xp-head rv"><h2 id="xp-h">Experience</h2>
<div class="seg" role="group" aria-label="Experience view"><button type="button" data-v="flight" aria-pressed="true">Flight</button><button type="button" data-v="list" aria-pressed="false">List</button></div></div>
<p class="hint">Scroll to follow the flight from 2024 to now. The things you pass are clickable. Switch to List to see everything at once.</p>
</div>
<div class="stage">
<div class="sky">
<div class="day"></div>
<div class="clouds"><b style="left:8%;top:-30vh"></b><b style="left:52%;top:-62vh"></b><b style="left:22%;top:-98vh"></b><b style="left:60%;top:-135vh"></b></div>
<div class="space"></div>
<div class="earth"></div>
<div class="ground"></div>
<div class="fadein"></div>
${eggs.map((e) => `<div class="egg${e.id === 'cubesat' || e.id === 'debris' ? ' spin' : ''}" style="--at:${e.at};--x:${e.x};--xm:${e.xm};--w:${e.w}px"><button type="button" aria-expanded="false" aria-label="${esc(e.label)}" data-text="${esc(e.text)}" data-href="${e.href}" data-link="${esc(e.link)}">${eggArt[e.id]}</button></div>`).join('\n')}
<div class="booster" aria-hidden="true"><svg viewBox="0 0 34 60"><path d="M7 0h20v46H7Z" fill="#c9d0dc"/><path d="M7 30 0 52v8l7-6ZM27 30l7 22v8l-7-6Z" fill="#ff6b3d"/><rect x="11" y="46" width="12" height="6" fill="#6f7888"/></svg></div>
<div class="rocket" aria-hidden="true"><div class="trail"></div>${rocketSvg}</div>
</div>
<ol class="legs wrap">
${journey.map(leg).join('\n')}
</ol>
<div class="endnote wrap"><p>Next: a Summer 2027 internship.</p><a class="btn red big" href="${mailto(p)}">Email me <i>→</i></a></div>
</div>
<div class="thought" role="status" hidden></div>
</section>

<section aria-labelledby="projects"><div class="wrap">
<h2 id="projects" class="rv">Projects</h2>
<div class="cards">
${proj.map((x, i) => card(root, x, i)).join('\n')}
</div>
<p class="after rv"><a class="btn" href="archive/">Coursework and high school projects <i>→</i></a></p>
</div></section>

<section aria-labelledby="skills"><div class="wrap">
<div class="two rv">
<div><h2 id="skills">Skills</h2><dl class="spec">${resume.skills.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div>
<div><h2 id="awards">Awards</h2><ul class="plain">${honors.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>
</div>
</div></section>`;
  const ld = [{
    '@context': 'https://schema.org', '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person', name: p.name, givenName: 'Atif', familyName: 'Mohamed Vavanan', email: `mailto:${p.email}`,
      jobTitle: 'Aerospace Engineering Student and NASA Langley Intern',
      description: 'Aerospace engineering student at the University of Illinois Urbana-Champaign focused on spacecraft structures, systems integration and space mission design.',
      ...(SITE_URL ? { url: SITE_URL + '/', image: SITE_URL + '/assets/img/headshot-960.webp' } : {}),
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Illinois Urbana-Champaign' },
      affiliation: [{ '@type': 'Organization', name: 'NASA Langley Research Center' }, { '@type': 'Organization', name: 'Laboratory for Advanced Space Systems at Illinois' }, { '@type': 'Organization', name: 'Illinois Space Society' }],
      homeLocation: { '@type': 'Place', name: 'Naperville, Illinois' },
      knowsAbout: ['Spacecraft structures', 'Finite element analysis', 'Siemens NX', 'Creo', 'Simcenter NASTRAN', 'ANSYS Mechanical', 'High-power rocketry', 'CubeSats', 'CNC machining', 'Python'],
      knowsLanguage: ['English', 'Tamil', 'Spanish'],
      sameAs: [p.linkedin, p.github],
    },
  }];
  return layout({
    title: 'Atif Mohamed Vavanan | Aerospace Engineering Student, NASA Langley Intern',
    desc: 'Portfolio of Atif Mohamed Vavanan, an aerospace engineering student at UIUC and NASA Langley intern. Spacecraft structures, CubeSat FEA, high-power rocketry and a 6DOF flight simulator.',
    body, ld,
  });
}

/* ---------------- Case pages ---------------- */
function casePage(p, i) {
  const root = up(p.slug);
  const prev = pages[i - 1];
  const next = pages[i + 1];
  const backTo = p.kind === 'work' ? ['experience', 'Experience'] : ['projects', 'Projects'];
  const sections = p.sections
    .map((s, n) => {
      const text = [
        ...(s.p || []).map((t) => `<p>${t}</p>`),
        s.ul ? `<ul>${s.ul.map((t) => `<li>${t}</li>`).join('')}</ul>` : '',
        s.dl ? `<dl class="spec">${s.dl.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : '',
      ].join('');
      return `<section class="block rv" style="padding-top:clamp(40px,6vw,68px)" aria-labelledby="s${n}"><h2 id="s${n}">${esc(s.h)}</h2>${text ? `<div class="tx">${text}</div>` : ''}${gallery(root, s.figs)}</section>`;
    })
    .join('\n');
  const body = `
<article><div class="wrap">
<header class="case-head">
<a class="back" href="${root}#${backTo[0]}">← ${backTo[1]}</a>
<h1>${esc(p.h1)}</h1>
<p class="who"><b>${esc(p.org)}</b> · ${esc(p.role)} · ${esc(p.dates)}${p.place ? ` · ${esc(p.place)}` : ''}</p>
<p class="lede">${esc(p.lede)}</p>
<ul class="points">${p.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
${p.links ? `<div class="btns" style="margin-top:18px">${p.links.map((l) => `<a class="btn" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} <i>→</i></a>`).join('')}</div>` : ''}
<p class="tools">Tools: ${p.tools.map(esc).join(', ')}</p>
${figure(root, p.cover, { cover: true, eager: true, sizes: '(min-width:1160px) 1080px, 92vw' })}
</header>
${sections}
${p.docs ? `<section class="block" style="padding-top:clamp(40px,6vw,68px)" aria-labelledby="docs"><h2 id="docs">Documents</h2>${docs(root, p.docs)}</section>` : ''}
<nav class="pn" aria-label="More work">
${prev ? `<a href="${root}${prev.slug}/"><span class="muted">← Previous</span><b>${esc(prev.title)}</b></a>` : `<a href="${root}"><span class="muted">← Back</span><b>Home</b></a>`}
${next ? `<a href="${root}${next.slug}/"><span class="muted">Next →</span><b>${esc(next.title)}</b></a>` : `<a href="${root}archive/"><span class="muted">Next →</span><b>Coursework and early projects</b></a>`}
</nav>
</div></article>`;
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'CreativeWork', headline: p.h1, name: p.title, description: p.seo,
      author: { '@type': 'Person', name: person.name }, about: p.tools,
      ...(SITE_URL ? { url: `${SITE_URL}/${p.slug}/`, image: `${SITE_URL}/assets/img/${p.cover.slug}-${media[p.cover.slug].widths.at(-1)}.webp` } : {}),
    },
    ...(SITE_URL ? [{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' }, { '@type': 'ListItem', position: 2, name: p.title, item: `${SITE_URL}/${p.slug}/` }],
    }] : []),
  ];
  return layout({ slug: p.slug, title: `${p.title} | ${person.name}`, desc: p.seo, body, ld, current: p.kind });
}

/* ---------------- Archive ---------------- */
function archivePage() {
  const a = archive;
  const root = up(a.slug);
  const body = `
<article><div class="wrap">
<header class="case-head">
<a class="back" href="${root}#projects">← Projects</a>
<h1>${esc(a.h1)}</h1>
<p class="lede" style="margin-top:1rem">${esc(a.lede)}</p>
</header>
${a.groups.map((g) => `<section aria-labelledby="${g.id}" style="padding-top:clamp(40px,6vw,72px)"><h2 id="${g.id}">${esc(g.h)}</h2>
${g.items.map((it) => `<div class="item"><h3>${esc(it.h)}</h3><span class="m">${esc(it.meta)}</span><p>${esc(it.p)}</p>${it.link ? `<p><a class="btn sm" href="${root}${it.link.href}">${esc(it.link.label)} <i>→</i></a></p>` : ''}${gallery(root, it.figs)}${docs(root, it.docs)}</div>`).join('\n')}
</section>`).join('\n')}
</div></article>`;
  return layout({ slug: a.slug, title: `Coursework and Early Projects | ${person.name}`, desc: a.seo, body });
}

/* ---------------- Resume ---------------- */
function resumePage() {
  const root = '../';
  const r = resume;
  const p = person;
  const body = `
<article class="cv"><div class="wrap" style="max-width:860px">
<header class="case-head">
<h1>Resume</h1>
<p class="who"><b>${esc(p.name)}</b> · U.S. citizen · <a href="mailto:${p.emailSchool}">${p.emailSchool}</a> · <a href="tel:${p.phoneHref}">${p.phone}</a></p>
<div class="btns"><a class="btn red" href="${root}${p.resume}" target="_blank" rel="noopener">Download PDF</a><a class="btn" href="${p.linkedin}" target="_blank" rel="me noopener">LinkedIn</a></div>
</header>
<h2>Education</h2>
<div class="e"><header><h3>${esc(r.education.school)}</h3><span>${esc(r.education.when)}</span></header><i>${esc(r.education.degree)} · ${esc(r.education.gpa)}</i><ul>${r.education.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></div>
${r.blocks.map((b) => `<h2>${esc(b.h)}</h2>${b.items.map((e) => `<div class="e"><header><h3>${e.href ? `<a href="${root}${e.href}">${esc(e.org)}</a>` : esc(e.org)}</h3><span>${esc(e.when)}</span></header><i>${esc(e.role)}</i><ul>${e.ul.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('')}`).join('\n')}
<h2>Skills</h2>
<dl class="spec">${r.skills.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
</div></article>`;
  return layout({ slug: 'resume', title: `Resume | ${person.name}, Aerospace Engineering, UIUC`, desc: `Resume of ${person.name}: NASA Langley intern, CubeSat structures researcher and Spaceshot rocketry engineer studying aerospace engineering at UIUC.`, body, current: 'resume' });
}

/* ---------------- Write ---------------- */
async function write(rel, html) {
  const file = path.join(SITE, rel);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
}
const out = [['', home()], ...pages.map((p, i) => [p.slug, casePage(p, i)]), [archive.slug, archivePage()], ['resume', resumePage()]];
for (const [slug, html] of out) await write(path.join(slug, 'index.html'), html);

const notFound = layout({ title: `Page not found | ${person.name}`, desc: 'This page does not exist.', body: `<div class="wrap case-head" style="min-height:40vh"><h1>Page not found</h1><p class="lede" style="margin:1rem 0 1.5rem">That link does not go anywhere.</p><a class="btn red" href="/">Go to the home page</a></div>` });
await write('404.html', notFound.replaceAll('="./', '="/').replaceAll('="assets/', '="/assets/').replaceAll('url(assets/', 'url(/assets/').replaceAll('href="favicon.svg"', 'href="/favicon.svg"').replaceAll('href="archive/', 'href="/archive/').replaceAll('href="resume/', 'href="/resume/'));
await write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#05070d"/><path d="M16 4c3 3.400 4.200 7.400 4.200 11.600V22l3.300 4.500h-5.200L16 24l-2.300 2.500H8.500l3.300-4.500v-6.400C11.800 11.400 13 7.400 16 4Z" fill="#ff6b3d"/></svg>`);
await write('robots.txt', `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
if (SITE_URL) {
  const today = new Date().toISOString().slice(0, 10);
  await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.map(([s]) => `<url><loc>${SITE_URL}/${s ? s + '/' : ''}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
}
const sizes = await Promise.all(out.map(async ([s]) => [s || 'home', (await fs.stat(path.join(SITE, s, 'index.html'))).size]));
console.log(sizes.map(([s, n]) => `${(n / 1024).toFixed(1).padStart(6)} KB  ${s}`).join('\n'));
console.log(SITE_URL ? `canonical base: ${SITE_URL}` : 'SITE_URL not set: canonical tags and sitemap skipped');
