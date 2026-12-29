/**
 * After the build, make smaller webp copies of every photo and point each
 * <img> at them with srcset, so a visitor downloads the size their screen
 * needs. The largest copy is 1920px, so a big upload never reaches visitors.
 * Every <img> also gets width/height, so pages do not jump while loading.
 *
 * Runs only on the built output (dist/): nothing in public/ or src/ changes.
 * If sharp cannot load, the build still succeeds and pages keep the originals.
 */
import type { AstroIntegration } from 'astro';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const WIDTHS = [480, 800, 1080, 1600];
const MAX_WIDTH = 1920;
/** Large copies are shown on sharp screens, where stronger compression is not visible. */
const quality = (w: number) => (w > 800 ? 60 : 70);
/** Photos handled at the same time. */
const BATCH = 4;
const PHOTO = /\.(webp|jpe?g|png)$/i;
const SKIP = /^images\/(logos|og)\//;

function walk(dir: string, match: (f: string) => boolean, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, match, out);
    else if (match(p)) out.push(p);
  }
  return out;
}

export default function responsiveImages(): AstroIntegration {
  return {
    name: 'maruthi-responsive-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const imagesDir = join(root, 'images');
        if (!existsSync(imagesDir)) return;

        let sharp: typeof import('sharp').default;
        try {
          // Load through Node, not Vite: the config's module runner is closed by now.
          sharp = createRequire(join(process.cwd(), 'package.json'))('sharp');
        } catch (e) {
          logger.warn(`sharp not available (${(e as Error).message}) — keeping original images`);
          return;
        }

        // 1. Resized copies: dist/images/_w/<width>/<same path>.webp
        const srcsets = new Map<string, string>();
        const dimensions = new Map<string, { width: number; height: number }>();
        const resize = async (file: string) => {
          const rel = relative(root, file).replace(/\\/g, '/');
          try {
            const meta = await sharp(file).metadata();
            // Phone photos can be stored sideways with a rotation flag (5–8).
            const sideways = (meta.orientation ?? 1) >= 5;
            const width = (sideways ? meta.height : meta.width) ?? 0;
            const height = (sideways ? meta.width : meta.height) ?? 0;
            if (!width || !height) return;
            dimensions.set(`/${rel}`, { width, height });
            if (SKIP.test(rel)) return;
            const top = Math.min(width, MAX_WIDTH);
            const sizes = [...WIDTHS.filter((w) => w < top * 0.95), top];
            const parts: string[] = [];
            for (const w of sizes) {
              const outRel = `images/_w/${w}/${rel.slice('images/'.length).replace(PHOTO, '.webp')}`;
              const out = join(root, outRel);
              mkdirSync(dirname(out), { recursive: true });
              const { size } = await sharp(file).rotate().resize({ width: w }).webp({ quality: quality(w), effort: 5 }).toFile(out);
              // Keep the original where it is already the lighter full-size file.
              if (w === width && meta.format === 'webp' && size > statSync(file).size * 0.9) {
                rmSync(out);
                parts.push(`/${rel} ${w}w`);
                continue;
              }
              parts.push(`/${outRel} ${w}w`);
            }
            srcsets.set(`/${rel}`, parts.join(', '));
          } catch (e) {
            logger.warn(`skipped ${rel}: ${(e as Error).message}`);
          }
        };
        const files = walk(imagesDir, (f) => PHOTO.test(f) && !f.includes(`${join('images', '_w')}`));
        await Promise.all(
          Array.from({ length: BATCH }, async () => {
            for (let file = files.pop(); file; file = files.pop()) await resize(file);
          }),
        );

        // 2. Add srcset, sizes and width/height to the <img> tags. Lazy photos use
        //    sizes="auto" (the real width on the page); others can set their own.
        let pages = 0;
        for (const html of walk(root, (f) => f.endsWith('.html'))) {
          const before = readFileSync(html, 'utf8');
          const after = before.replace(/<img\b([^>]*?)\ssrc="([^"]+)"([^>]*)>/g, (tag, pre: string, src: string, post: string) => {
            let added = '';
            const set = srcsets.get(src);
            if (set && !/\ssrcset=/.test(tag)) {
              added += ` srcset="${set}"`;
              if (!/\ssizes=/.test(tag)) added += /\sloading="lazy"/.test(tag) ? ' sizes="auto, 100vw"' : ' sizes="100vw"';
            }
            const size = dimensions.get(src);
            if (size && !/\s(width|height)=/.test(tag)) added += ` width="${size.width}" height="${size.height}"`;
            return `<img${pre} src="${src}"${added}${post}>`;
          });
          if (after !== before) {
            writeFileSync(html, after);
            pages++;
          }
        }
        logger.info(`responsive images: ${srcsets.size} photos resized, ${pages} pages updated`);
      },
    },
  };
}
