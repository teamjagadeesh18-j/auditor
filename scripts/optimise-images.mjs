import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ORIGINALS_DIR = path.join(ROOT, '_originals');

const TARGET_DIRS = [
  { dir: 'src/assets/images', kind: 'photo', maxSide: 1600, quality: 78, make640: true },
  { dir: 'src/assets/illustrations', kind: 'illustration', maxSide: 1200, quality: 85, make640: false },
];

const RASTER_EXTS = new Set(['.jpg', '.jpeg', '.png']);

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function moveOriginal(absFile, relFromRoot) {
  const dest = path.join(ORIGINALS_DIR, relFromRoot);
  await ensureDir(path.dirname(dest));
  await fs.rename(absFile, dest);
  return dest;
}

async function processFolder({ dir, kind, maxSide, quality, make640 }) {
  const absDir = path.join(ROOT, dir);
  let entries = [];
  try {
    entries = await fs.readdir(absDir, { withFileTypes: true });
  } catch {
    return [];
  }

  const results = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!RASTER_EXTS.has(ext)) continue;

    const baseName = path.basename(entry.name, ext);
    const absInput = path.join(absDir, entry.name);
    const relInput = path.join(dir, entry.name);
    const isHero = baseName.startsWith('hero-portrait') || baseName === 'hero-practice';
    const limit = isHero && kind === 'photo' ? 1920 : maxSide;

    const inputStat = await fs.stat(absInput);
    const inputBuffer = await fs.readFile(absInput);

    const outMain = path.join(absDir, `${baseName}.webp`);
    const pipeline = sharp(inputBuffer)
      .rotate()
      .resize({
        width: limit,
        height: limit,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 5 });

    const mainInfo = await pipeline.toFile(outMain);

    let variant640Info = null;
    if (make640 && !baseName.endsWith('-640')) {
      const out640 = path.join(absDir, `${baseName}-640.webp`);
      variant640Info = await sharp(inputBuffer)
        .rotate()
        .resize({
          width: 640,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality, effort: 5 })
        .toFile(out640);
    }

    await moveOriginal(absInput, relInput);

    results.push({
      file: relInput.replace(/\\/g, '/'),
      beforeKB: Number((inputStat.size / 1024).toFixed(1)),
      afterWebp: `${dir}/${baseName}.webp`,
      afterKB: Number((mainInfo.size / 1024).toFixed(1)),
      dimensions: `${mainInfo.width}x${mainInfo.height}`,
      variant640KB: variant640Info ? Number((variant640Info.size / 1024).toFixed(1)) : null,
      variant640Dim: variant640Info ? `${variant640Info.width}x${variant640Info.height}` : null,
    });
  }

  return results;
}

async function main() {
  const all = [];
  for (const target of TARGET_DIRS) {
    const res = await processFolder(target);
    all.push(...res);
  }

  if (all.length === 0) {
    console.log('No .jpg, .jpeg, or .png files found to optimise.');
    return;
  }

  console.table(all);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
