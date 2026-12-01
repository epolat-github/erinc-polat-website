import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Builds a light 1200×630 JPG social card next to each project's first featured image.
// The source of truth is the first `featuredImages` entry in src/data/projects.en.ts.
const data = await readFile(new URL('../src/data/projects.en.ts', import.meta.url), 'utf8');
const pattern = /slug:\s*"([^"]+)"[\s\S]*?featuredImages:\s*\[\s*\{[\s\S]*?url:\s*"([^"]+)"/g;
const publicDir = new URL('../public', import.meta.url).pathname;

let count = 0;
for (const [, slug, url] of data.matchAll(pattern)) {
    const source = path.join(publicDir, url);
    const target = path.join(path.dirname(source), 'share.jpg');
    await sharp(source)
        .resize(1200, 630, { fit: 'cover' })
        .flatten({ background: '#ffffff' })
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(target);
    console.log(`${slug}: ${path.relative(publicDir, target)}`);
    count += 1;
}
if (count === 0) throw new Error('No projects found in projects.en.ts');
console.log(`Generated ${count} share images.`);
