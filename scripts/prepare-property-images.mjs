// Prepares the photography for every property (resort) from the raw library in ./Images (gitignored).
// Each property keeps its own web-ready photos next to its content, in src/properties/<slug>/images,
// described by a manifest.json there:  { "library": "<folder in the raw library>", "images": { "<name>": "<path inside that folder>" } }
// Run: npm run images:properties            (all properties; photos already made are skipped)
//      npm run images:properties blanket-days   (just one)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_ROOT = [path.resolve(process.cwd(), 'Images'), path.resolve(process.cwd(), '..', 'Images')].find((d) => fs.existsSync(d));
const PROPERTIES_DIR = path.resolve(process.cwd(), 'src', 'properties');
const MAX_EDGE = 2560;
const GALLERY_EDGE = 1600; // gallery-only photos are shown small or in the viewer, so they are made smaller
const only = process.argv[2];

if (!SOURCE_ROOT) {
  console.error('No ./Images folder found, so there is nothing to prepare.');
  process.exit(1);
}

// The library arrives in several download batches, each with the same folder layout inside "Motherwebsite".
function findSource(library, rel) {
  for (const batch of fs.readdirSync(SOURCE_ROOT)) {
    const candidate = path.join(SOURCE_ROOT, batch, 'Motherwebsite', library, rel);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

const slugs = fs.readdirSync(PROPERTIES_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_') && (!only || d.name === only))
  .map((d) => d.name);

for (const slug of slugs) {
  const dir = path.join(PROPERTIES_DIR, slug, 'images');
  const manifestPath = path.join(dir, 'manifest.json');
  if (!fs.existsSync(manifestPath)) continue;
  const { library, images, gallery = {} } = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  console.log(`\n${slug}`);
  for (const [name, rel] of Object.entries(images)) {
    const out = path.join(dir, `${name}.jpg`);
    if (fs.existsSync(out)) continue;
    const src = findSource(library, rel);
    if (!src) { console.warn('  MISSING', rel); continue; }
    const info = await sharp(fs.readFileSync(src), { failOn: 'none', limitInputPixels: false })
      .rotate()
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true, progressive: true })
      .toFile(out);
    console.log('  wrote', name, `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(0)}KB`);
  }
  // Gallery-only photos go in images/gallery/.
  fs.mkdirSync(path.join(dir, 'gallery'), { recursive: true });
  for (const [name, rel] of Object.entries(gallery)) {
    const out = path.join(dir, 'gallery', `${name}.jpg`);
    if (fs.existsSync(out)) continue;
    const src = findSource(library, rel);
    if (!src) { console.warn('  MISSING', rel); continue; }
    const info = await sharp(fs.readFileSync(src), { failOn: 'none', limitInputPixels: false })
      .rotate()
      .resize({ width: GALLERY_EDGE, height: GALLERY_EDGE, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
      .toFile(out);
    console.log('  wrote gallery/' + name, `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(0)}KB`);
  }
}
