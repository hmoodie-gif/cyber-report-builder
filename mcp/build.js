// Bundles the bridge (bridge/bridge.js + the MCP Apps SDK) into one classic script, dist/bridge.js, that the server
// puts inside its UI resource. Nothing is fetched at run time. Runs on npm install (prepare) and before npm test.
// Also the inline card view (F70, #37): view/card.js bundled the same way and put with the Console tokens and glyphs from
// ../engine/design-console.css into view/card.html, written as dist/card-view.html.
import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

// zod re-exports all ~50 of its message locales as one namespace, which no bundler can trim (about 260 KB).
// The bridge only ever uses English, so the namespace is cut down to `en`.
const zodEnglishOnly = {
  name: 'zod-english-only',
  setup(b){
    b.onResolve({filter: /\/locales\/index\.js$/}, args => /[\\/]zod[\\/]/.test(args.importer) ? {path: path.join(path.dirname(args.importer), '..', 'locales', 'index.js'), namespace: 'zod-en'} : undefined);
    b.onLoad({filter: /.*/, namespace: 'zod-en'}, args => ({contents: `export {default as en} from ${JSON.stringify(path.join(path.dirname(args.path), 'en.js'))};`, resolveDir: path.dirname(args.path), loader: 'js'}));
  }
};

await build({
  entryPoints: [path.join(dir, 'bridge', 'bridge.js')],
  outfile: path.join(dir, 'dist', 'bridge.js'),
  bundle: true, format: 'iife', platform: 'browser', target: ['chrome110', 'firefox115', 'safari16'],
  minify: true, legalComments: 'none', logLevel: 'warning', plugins: [zodEnglishOnly]
});

// the inline card view: one self-contained page
const view = await build({
  entryPoints: [path.join(dir, 'view', 'card.js')], write: false,
  bundle: true, format: 'iife', platform: 'browser', target: ['chrome110', 'firefox115', 'safari16'],
  minify: true, legalComments: 'none', logLevel: 'warning', plugins: [zodEnglishOnly]
});
const css = fs.readFileSync(path.join(dir, '..', 'engine', 'design-console.css'), 'utf8');
// the bundled IBM Plex faces as data URIs (engine/fonts/fonts.json, the same rules build.py writes into every page: #76)
const fontDir = path.join(dir, '..', 'engine', 'fonts');
const fontSpec = JSON.parse(fs.readFileSync(path.join(fontDir, 'fonts.json'), 'utf8'));
const fontFaces = [`/* ${fontSpec.notice} */`, ...fontSpec.faces.map(f => `@font-face{font-family:"${f.family}";font-style:normal;font-weight:${f.weight};font-display:swap;`
  + `src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, f.file)).toString('base64')}) format("woff2")}`)].join('\n');
// the dark and light tokens, the glyph shapes and the default glyph: the html[data-design="console"] blocks that set them
const tokens = [...css.matchAll(/html\[data-design="console"\](?:\[data-rb-theme="light"\])?\{[^}]*\}/g)].map(m => m[0]).filter(b => /--bg:|--g-square:|--tg:/.test(b));
if (tokens.length !== 4) throw new Error(`engine/design-console.css: expected 4 token blocks, found ${tokens.length}`);
const js = view.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const html = fs.readFileSync(path.join(dir, 'view', 'card.html'), 'utf8')
  .replace('/*CONSOLE*/', () => [fontFaces, ...tokens].join('\n')).replace('/*SCRIPT*/', () => js);
fs.writeFileSync(path.join(dir, 'dist', 'card-view.html'), html);
