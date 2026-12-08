// Offline fonts (#76): the built pages load with every network request blocked, make no request to any other host,
// and set their text in the bundled IBM Plex (engine/fonts/, inlined by build.py; the card view by build.js).
// Pages: the base template (what the plugin ships and the MCP App serves), the example pack when it is built, and
// the inline card view. Skipped when Playwright is not installed.
import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium, basePageHtml, MCP} from './host.js';

const BUILDER = path.dirname(MCP);
const SKIP = !chromium && 'Playwright is not installed';
let browser;
before(async () => { if (chromium) browser = await chromium.launch(process.env.RB_CHROME ? {executablePath: process.env.RB_CHROME} : {}); });
after(async () => { if (browser) await browser.close(); });

// opens a file with the network blocked; returns the page and every request that left the machine
async function openOffline(file){
  const page = await browser.newPage();
  const external = [];
  await page.route('**/*', r => {
    const u = r.request().url();
    if (/^(file|data|blob|about):/.test(u)) return r.continue();
    external.push(u);
    return r.abort('internetdisconnected');
  });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate('document.fonts.ready');
  return {page, external};
}

// the faces the page could load for a family at a weight, after asking for them (as rendering text would)
const loaded = (page, family, weight) => page.evaluate(([f, w]) => document.fonts.load(`${w} 14px "${f}"`).then(a => a.length), [family, weight]);

async function checkPage(file, sel = 'body'){
  const {page, external} = await openOffline(file);
  assert.deepEqual(external, [], `${path.basename(file)}: no request leaves the machine`);
  assert.match(await page.evaluate(s => getComputedStyle(document.querySelector(s)).fontFamily, sel), /^"IBM Plex Sans Condensed"/, 'text is set in IBM Plex Sans Condensed');
  for (const w of [400, 500, 600, 700]) assert.equal(await loaded(page, 'IBM Plex Sans Condensed', w), 1, `IBM Plex Sans Condensed ${w} is bundled`);
  for (const w of [400, 500, 600]) assert.equal(await loaded(page, 'IBM Plex Mono', w), 1, `IBM Plex Mono ${w} is bundled`);
  assert.equal(await page.evaluate(`[...document.fonts].filter(f => /IBM Plex/.test(f.family) && f.status !== 'loaded').length`), 0, 'every Plex face loaded from the page itself');
  assert.equal(await page.evaluate(`document.fonts.check('600 14px "IBM Plex Sans Condensed"') && document.fonts.check('400 14px "IBM Plex Mono"')`), true);
  await page.close();
}

test('the base template page loads offline, in IBM Plex', {skip: SKIP}, async () => {
  basePageHtml(); // builds it when missing
  await checkPage(path.join(BUILDER, 'packs', 'base', 'dist', 'report-builder.html'));
});

test('the example pack page loads offline, in IBM Plex', {skip: SKIP || (!fs.existsSync(path.join(BUILDER, 'packs', 'artex', 'dist', 'report-builder.html')) && 'packs/artex is not built')}, async () => {
  await checkPage(path.join(BUILDER, 'packs', 'artex', 'dist', 'report-builder.html'));
});

test('the inline card view loads offline, in IBM Plex', {skip: SKIP}, async () => {
  await checkPage(path.join(MCP, 'dist', 'card-view.html'));
});

test('no page source asks for a font host', () => {
  for (const f of [path.join(BUILDER, 'engine', 'design-console.css'), path.join(BUILDER, 'engine', 'template.html'), path.join(MCP, 'view', 'card.html')])
    assert.doesNotMatch(fs.readFileSync(f, 'utf8'), /fonts\.(googleapis|gstatic)\.com|@import\s+url\(\s*["']?https?:/i, path.basename(f));
});
