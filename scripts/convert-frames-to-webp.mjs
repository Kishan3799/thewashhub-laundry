/**
 * convert-frames-to-webp.mjs
 *
 * Converts all PNG frames in public/frames/ to WebP format.
 * WebP files are ~70-80% smaller than PNG, dramatically improving load times.
 *
 * Usage: node scripts/convert-frames-to-webp.mjs
 */

import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { existsSync, statSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INPUT_DIR = path.join(__dirname, '..', 'public', 'frames');
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'frames-webp');

// WebP quality: 75-80 is a great balance of quality vs size for animation frames
const WEBP_QUALITY = 78;
// How many files to process simultaneously
const CONCURRENCY = 8;

async function convertAll() {
  // Create output directory
  if (!existsSync(OUTPUT_DIR)) {
    await mkdir(OUTPUT_DIR, { recursive: true });
  }

  const files = (await readdir(INPUT_DIR)).filter(f => f.endsWith('.png'));
  console.log(`\nFound ${files.length} PNG frames to convert...\n`);

  let converted = 0;
  let totalInputBytes = 0;
  let totalOutputBytes = 0;

  // Process in batches for controlled concurrency
  for (let i = 0; i < files.length; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);

    await Promise.all(batch.map(async (file) => {
      const inputPath = path.join(INPUT_DIR, file);
      const outputName = file.replace('.png', '.webp');
      const outputPath = path.join(OUTPUT_DIR, outputName);

      const { size: inputSize } = statSync(inputPath);
      
      await sharp(inputPath)
        .webp({ quality: WEBP_QUALITY, effort: 4 })
        .toFile(outputPath);

      const { size: outputSize } = statSync(outputPath);
      totalInputBytes += inputSize;
      totalOutputBytes += outputSize;

      converted++;
      if (converted % 20 === 0 || converted === files.length) {
        const pct = Math.round((converted / files.length) * 100);
        process.stdout.write(`\r  Progress: ${converted}/${files.length} (${pct}%)`);
      }
    }));
  }

  const savedMB = ((totalInputBytes - totalOutputBytes) / 1024 / 1024).toFixed(1);
  const reduction = Math.round((1 - totalOutputBytes / totalInputBytes) * 100);

  console.log(`\n\n✅ Conversion complete!`);
  console.log(`   Input:   ${(totalInputBytes / 1024 / 1024).toFixed(1)} MB`);
  console.log(`   Output:  ${(totalOutputBytes / 1024 / 1024).toFixed(1)} MB`);
  console.log(`   Saved:   ${savedMB} MB (${reduction}% reduction)`);
  console.log(`\n📁 WebP frames saved to: public/frames-webp/`);
  console.log(`\n📝 Next step: Update VideoScrubber props:`);
  console.log(`   frameBasePath="/frames-webp/scene"`);
  console.log(`   frameExtension=".webp"`);
}

convertAll().catch(err => {
  console.error('Conversion failed:', err);
  process.exit(1);
});
