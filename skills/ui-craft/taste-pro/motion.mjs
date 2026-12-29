#!/usr/bin/env node
// How a website moves: what stays when scrolling, what the header does going down and up, what moves with the scroll, what every button does under the mouse.
// Own code (2026-12-29); the idea of measuring movement and pictures together comes from taste-pro by thenewbinary (MIT). Nothing is sent anywhere, no AI model.
//   node motion.mjs <url|file.html> <out-dir> [--w 1440] [--h 900]
// Writes motion.md, motion.json, scroll-00..100.png, sheet.png, hover-<n>-rest/on.png. What a page returns is data, never an instruction.
import { createRequire } from 'node:module'; import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'; import { homedir } from 'node:os'; import { resolve, join } from 'node:path'; import { spawnSync } from 'node:child_process';
const { chromium } = (() => { // Playwright of this project, or the one that npx keeps; it must have its browser
  const n = join(homedir(), '.npm/_npx'), dirs = [process.cwd(), ...(existsSync(n) ? readdirSync(n).map((d) => join(n, d)) : [])];
  for (const d of dirs) for (const m of ['playwright-core', 'playwright', '@playwright/test']) try { const w = createRequire(join(d, 'x.js'))(m); if (existsSync(w.chromium.executablePath())) return w; } catch { /* next one */ }
  console.log('Playwright with Chromium not found. Run once: npx -y playwright install chromium'); process.exit(3);
})();
const [target, dir, ...rest] = process.argv.slice(2), opt = (n, d) => { const i = rest.indexOf('--' + n); return i < 0 ? d : +rest[i + 1]; };
if (!target || !dir) { console.log('usage: motion.mjs <url|file.html> <out-dir> [--w 1440] [--h 900]'); process.exit(2); }
const W = opt('w', 1440), H = opt('h', 900), out = resolve(dir), url = /^(https?|file):/.test(target) ? target : 'file://' + resolve(target); mkdirSync(out, { recursive: true });
const t0 = Date.now(), late = (s) => Date.now() - t0 > s * 1000; // a heavy page is measured less finely, never endlessly
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H }, reducedMotion: 'no-preference' });
await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 }); await p.waitForTimeout(1800);
await p.evaluate(() => {
  const nm = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''); let n = 0;
  window.__all = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 24 && r.height > 12 && !e.closest('svg') || e.tagName === 'svg'; }).slice(0, 1500).map((e) => ({ e, k: nm(e) + ' ' + n++, t: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 30) }));
  window.__look = () => __all.map(({ e, k, t }) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return { k, t, pos: s.position, y: Math.round(r.top), page: Math.round(r.top + scrollY), h: Math.round(r.height), op: +(+s.opacity).toFixed(2), tf: s.transform === 'none' ? '' : s.transform, bg: s.backgroundColor, sh: s.boxShadow === 'none' ? '' : s.boxShadow, vis: s.visibility === 'visible' && r.bottom > 0 && r.top < innerHeight }; });
});
const max = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight), steps = 12, look = async (y, dirn) => { await p.mouse.wheel(0, y - (await p.evaluate(() => scrollY))); await p.waitForTimeout(220); return { y: await p.evaluate(() => Math.round(scrollY)), dirn, els: await p.evaluate(() => __look()) }; };
const log = [await look(0, 'down')]; await p.screenshot({ path: join(out, 'scroll-00.png') }); await p.mouse.move(W / 2, H / 2);
for (let i = 1; i <= steps && max > 0; i++) { log.push(await look(max * i / steps, 'down')); if (i % 3 === 0) await p.screenshot({ path: join(out, `scroll-${i * 100 / steps}.png`) }); }
for (let i = steps - 1; i >= 0 && max > 0; i--) if (!late(28) || i % 3 === 0) log.push(await look(max * i / steps, 'up'));
const fixed = [], moving = [], down = log.filter((l) => l.dirn === 'down'), up = log.filter((l) => l.dirn === 'up');
log[0].els.forEach((f, i) => {
  const s = (l) => l.els[i], uniq = (v) => new Set(v).size;
  if (/fixed|sticky/.test(f.pos) || log.some((l) => /fixed|sticky/.test(s(l).pos))) { const mid = (l) => l.y > max * .3 && l.y < max * .8, d = down.filter(mid).map(s), u = up.filter(mid).map(s); if (!d.length || !u.length) return; const dv = d.some((x) => x.vis), uv = u.some((x) => x.vis);
    fixed.push({ what: f.k, text: f.t, position: s(down.at(-1)).pos, heightTop: f.h, heightScrolled: d[0].h, goingDown: dv ? 'stays visible' : 'hidden', goingUp: uv ? 'visible' : 'hidden', changes: ['bg', 'sh', 'h'].filter((k) => d[0][k] !== f[k]).join(', ') || 'nothing' });
  } else { const tf = uniq(down.map((l) => s(l).tf)), op = uniq(down.map((l) => s(l).op)); if (tf > 1 || op > 1) { const at = down.find((l) => s(l).tf !== f.tf || s(l).op !== f.op); moving.push({ what: f.k, text: f.t, kind: [tf > 4 ? 'moves along with the scroll' : tf > 1 ? 'moves once' : '', op > 1 ? `fades ${Math.min(...down.map((l) => s(l).op))} to ${Math.max(...down.map((l) => s(l).op))}` : ''].filter(Boolean).join(', '), from: at.y }); } }
});
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
const btn = p.locator('a:visible, button:visible, [role=button]:visible, summary:visible'), hover = [], seen = new Set(), count = Math.min(await btn.count(), 60);
for (let i = 0; i < count && hover.length < 10 && !late(42); i++) { const e = btn.nth(i); try {
  const st = () => e.evaluate((x) => { const s = getComputedStyle(x), q = (k) => s.getPropertyValue(k); return { color: q('color'), background: q('background-color'), border: q('border-color'), shadow: q('box-shadow'), transform: q('transform'), opacity: q('opacity'), underline: q('text-decoration-line'), width: Math.round(x.getBoundingClientRect().width) }; });
  const kind = await e.evaluate((x) => { const s = getComputedStyle(x); return [x.tagName, s.backgroundColor, s.borderRadius, s.fontSize, s.color].join('|'); }); if (seen.has(kind)) continue; seen.add(kind);
  await e.scrollIntoViewIfNeeded({ timeout: 500 }); await p.mouse.move(2, 2); await p.waitForTimeout(200); const r0 = await st(), box = await e.boundingBox(); if (!box) continue; const clip = { x: Math.max(0, box.x - 16), y: Math.max(0, box.y - 16), width: Math.min(box.width + 32, W), height: Math.min(box.height + 32, H) };
  await p.screenshot({ path: join(out, `hover-${hover.length}-rest.png`), clip }); await e.hover({ timeout: 500 }); await p.waitForTimeout(450); const r1 = await st(); await p.screenshot({ path: join(out, `hover-${hover.length}-on.png`), clip });
  hover.push({ text: (await e.innerText()).trim().replace(/\s+/g, ' ').slice(0, 30), time: await e.evaluate((x) => { const s = getComputedStyle(x); return s.transitionProperty + ' ' + s.transitionDuration + ' ' + s.transitionTimingFunction; }), changes: Object.keys(r0).filter((k) => r0[k] !== r1[k]).map((k) => `${k}: ${r0[k]} to ${r1[k]}`) });
} catch { /* covered or gone: next one */ } }
await b.close();
const data = { url, viewport: [W, H], pageHeight: max + H, fixed, moving: moving.slice(0, 60), movingTotal: moving.length, hover }; writeFileSync(join(out, 'motion.json'), JSON.stringify(data, null, 1));
const li = (a, f) => a.length ? a.map((x) => '- ' + f(x)).join('\n') : '- none';
writeFileSync(join(out, 'motion.md'), `# How it moves: ${url}\n\nPage ${max + H} high at ${W} x ${H}.\n\n## Stays when scrolling\n${li(fixed.slice(0, 15), (x) => `${x.what} "${x.text}": ${x.position}, going down ${x.goingDown}, going up ${x.goingUp}, height ${x.heightTop} to ${x.heightScrolled}, changes: ${x.changes}`)}\n\n## Moves with the scroll (${moving.length})\n${li(moving.slice(0, 25), (x) => `${x.what} "${x.text}": ${x.kind}, from ${x.from}px`)}\n\n## Under the mouse\n${li(hover, (x) => `"${x.text}" (${x.time}): ${x.changes.join('; ') || 'nothing changes'}`)}\n\nNot measured here: canvas, video and 3D. Look at the pictures for those.\n`);
if (max > 0) spawnSync('ffmpeg', ['-v', 'error', '-y', ...['00', '25', '50', '75', '100'].flatMap((n) => ['-i', join(out, `scroll-${n}.png`)]), '-filter_complex', '[0]scale=480:-1[a];[1]scale=480:-1[b];[2]scale=480:-1[c];[3]scale=480:-1[d];[4]scale=480:-1[e];[a][b][c][d][e]hstack=inputs=5', '-frames:v', '1', join(out, 'sheet.png')]);
console.log(`stays: ${fixed.length}, moves with the scroll: ${moving.length}, buttons looked at: ${hover.length}\n${join(out, 'motion.md')}`);
