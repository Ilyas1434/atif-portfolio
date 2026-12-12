// One-time asset pipeline: raw scraped media -> responsive AVIF + WebP.
// Usage: RAW=/path/to/raw node src/assets.mjs
// Writes site/assets/img/<slug>-<width>.{avif,webp} and src/media.json (intrinsic sizes).
import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const require = createRequire(process.env.SHARP_FROM || import.meta.url);
const sharp = require('sharp');

const here = path.dirname(fileURLToPath(import.meta.url));
const RAW = process.env.RAW;
if (!RAW) throw new Error('Set RAW to the folder holding the scraped originals');
const OUT = path.join(here, '..', 'site', 'assets', 'img');
const WIDTHS = [480, 960, 1600];

const img = (n) => `img/${n}`;
const nasa = (n) => `pptx_nasa/ppt/media/${n}`;
const seq = (prefix, page, count) =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return [`${prefix}-${n}`, img(`${page}__${n}`)];
  });

/** [slug, source, rotateDegrees?] */
const catalog = [
  ['headshot', img('about-me__01')],
  ['me-hike', nasa('image8.jpg')],
  ['me-rocket', nasa('image22.jpg')],
  ['me-drill', nasa('image64.jpg'), 90],

  // NASA Langley: lunar TriTruss shelter
  ['nasa-cad-iso', nasa('image23.png')],
  ['nasa-tritruss', nasa('image17.png')],
  ['nasa-floor-interface', nasa('image19.png')],
  ['nasa-multinut', nasa('image12.png')],
  ['nasa-cad-side', nasa('image16.png')],
  ['nasa-cad-top', nasa('image21.png')],
  ['nasa-cad-link', nasa('image30.png')],
  ['nasa-cad-front', nasa('image26.png')],
  ['nasa-cad-iso2', nasa('image29.png')],
  ['nasa-cad-multinut-detail', nasa('image28.png')],
  ['nasa-cad-floor-detail', nasa('image32.png')],
  ['nasa-prints-drillmount', nasa('image42.jpg')],
  ['nasa-prints-floor', nasa('image31.jpg')],
  ['nasa-prints-multinut', nasa('image33.jpg'), 90],
  ['nasa-prints-arch', nasa('image40.jpg'), 90],
  ['nasa-assembly-lunar', nasa('image36.jpg')],
  ['nasa-assembly-joint', nasa('image35.jpg')],
  ['nasa-assembly-base', nasa('image38.jpg')],
  ['nasa-assembly-wide', nasa('image27.jpg')],
  ['nasa-assembly-floor', nasa('image39.jpg')],
  ['nasa-ee-taper', nasa('image34.png')],
  ['nasa-ee-node-bottom', nasa('image41.png')],
  ['nasa-ee-node-top', nasa('image37.png')],
  ['nasa-ee-original', nasa('image45.png')],
  ['nasa-ee-original-detail', nasa('image44.png')],
  ['nasa-ee-new', nasa('image46.png')],
  ['nasa-ee-on-truss', nasa('image49.png')],
  ['nasa-ee-mount', nasa('image48.png')],
  ['nasa-ee-build-1', nasa('image50.jpg'), 90],
  ['nasa-ee-build-2', nasa('image52.jpg')],
  ['nasa-ee-on-arm', nasa('image53.jpg'), 90],
  ['nasa-conops-1', nasa('image47.png')],
  ['nasa-conops-2', nasa('image51.png')],
  ['nasa-conops-3', nasa('image55.png')],
  ['nasa-conops-4', nasa('image54.png')],
  ['nasa-conops-5', nasa('image62.png')],
  ['nasa-conops-6', nasa('image58.png')],
  ['nasa-poc-pickup', nasa('image59.jpg'), 90],
  ['nasa-poc-carry', nasa('image56.jpg'), 90],
  ['nasa-poc-attach', nasa('image57.jpg'), 90],
  ['nasa-future', nasa('image60.jpg'), 90],
  // NASA Langley: power-beaming turntable
  ['nasa-pb-turntable', nasa('image13.jpg')],
  ['nasa-pb-frame', nasa('image11.jpg'), 90],
  ['nasa-pb-chamber', nasa('image10.jpg')],
  ['nasa-pb-tower', nasa('image14.jpg'), 90],
  ['nasa-pb-motor', nasa('image25.jpg')],
  ['nasa-pb-arduino', nasa('image20.jpg')],
  ['nasa-pb-demo', nasa('image24.jpg')],

  ...seq('lassi', 'technical-experience_laboratory-for-advanced-space-systems-at-illinois', 11),
  ...seq('spaceshot', 'technical-experience_spaceshot-high-powered-rocketry-team', 17),
  ...seq('lspace', 'technical-experience_nasa-lspace-mission-concept-academy', 7),
  ...seq('l1', 'projects_l1-high-powered-rocket', 13),
  ...seq('cnc', 'projects_cnc-hand-actuated-flywheel-mechanism', 12),
  ['sim-visualizer', img('projects__01')],
  ...seq('sim', 'projects_custom-6dof-rocket-flight-simulatorvisualizer', 5).slice(1),
  ...seq('mq9', 'projects_general-atomics-mq-9-reaper-cad-model', 2),
  ['mq9-nx', 'pptx_ae140/ppt/media/image9.png'],
  ...seq('class', 'projects_class-group-projects', 6),
  ...Array.from({ length: 10 }, (_, i) => [
    `f1-${String(i + 1).padStart(2, '0')}`,
    `bg/projects_high-school-projects__bg${i + 2}`,
  ]),
  ['model-rocket', img('projects_high-school-projects__01')],

  // Document first pages and video posters (prepared by the scrape step)
  ...['resume', 'debrisat', 'titan', 'glider', 'trades', 'pdr'].map((d) => [`doc-${d}`, `../pdfthumb/${d}.png`]),
  ...[
    'sim-l1-visualizer', 'sim-cassie-visualizer', 'mq9-sequence', 'hs-rover-1', 'hs-rover-2',
    'hs-model-rocket-launch', 'l1-launch', 'nasa-truss', 'nasa-powerbeam-tower', 'spaceshot-ejection',
    'spaceshot-launch', 'spaceshot-gopro', 'spaceshot-cassie-onboard',
  ].map((v) => [`poster-${v}`, `../frames/${v}.png`]),
];

async function one([slug, src, rot]) {
  const input = path.join(RAW, src);
  let base = sharp(input, { failOn: 'none' }).rotate(); // honour EXIF
  if (rot) base = sharp(await base.toBuffer()).rotate(rot);
  const buf = await base.toBuffer();
  const meta = await sharp(buf).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width);
  if (!widths.length || meta.width - widths.at(-1) > 120) widths.push(Math.min(meta.width, 2000));
  const flat = meta.hasAlpha ? { background: '#ffffff' } : null;
  for (const w of widths) {
    let p = sharp(buf).resize({ width: w, withoutEnlargement: true });
    if (flat) p = p.flatten(flat);
    await p.clone().avif({ quality: 52, effort: 4 }).toFile(path.join(OUT, `${slug}-${w}.avif`));
    await p.clone().webp({ quality: 76, effort: 5 }).toFile(path.join(OUT, `${slug}-${w}.webp`));
  }
  return [slug, { w: meta.width, h: meta.height, widths }];
}

await fs.mkdir(OUT, { recursive: true });
const media = {};
const queue = [...catalog];
const workers = Array.from({ length: Math.max(2, os.cpus().length - 2) }, async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    try {
      const [slug, info] = await one(job);
      media[slug] = info;
    } catch (err) {
      console.error('FAILED', job[0], err.message);
    }
  }
});
await Promise.all(workers);
const sorted = Object.fromEntries(Object.entries(media).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(path.join(here, 'media.json'), JSON.stringify(sorted, null, 1));
console.log(`processed ${Object.keys(media).length}/${catalog.length} images`);
