// README animations: records the How to use tab's diagrams (HX_ANIM in chapters.js) as animated GIFs for the
// repository README, from the AI Attack Framework report. Run by hand after a diagram changes:
//   python -I build.py artex && node engine/howto/readme_gifs.js [chapter,chapter,...]
// Needs Playwright (require('playwright')) and Python 3 with Pillow (pip install pillow).
// Writes docs/media/howto/<chapter>.gif. Each GIF plays the diagram's steps once, holds the end, then loops.
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), {spawnSync} = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const HTML = path.join(ROOT, 'packs', 'artex', 'dist', 'report-builder.html');
const OUT = path.join(ROOT, 'docs', 'media', 'howto');
const CHAPTERS = ['what', 'install', 'make', 'evidence', 'sections', 'write', 'finish'];
const FPS = 10, MOVE = 9, HOLD = 1500, END = 3500; // frames per step change, ms held on each step, ms held at the end

(async () => {
  const want = process.argv[2] ? process.argv[2].split(',') : CHAPTERS;
  fs.mkdirSync(OUT, {recursive: true});
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 1200, height: 900}, deviceScaleFactor: 1});
  await p.goto('file://' + HTML); await p.waitForTimeout(1500);
  await p.evaluate(() => { if (typeof hxTick === 'function') hxTick = () => {}; Object.values(hx.timers).forEach(clearTimeout); });
  for (const id of want){
    const fig = p.locator('#hxa-' + id + ' svg.hx-svg');
    if (!(await fig.count())){ console.log(id + ': no diagram'); continue; }
    await fig.scrollIntoViewIfNeeded();
    const n = Number(await p.locator('#hxa-' + id).getAttribute('data-steps'));
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rbgif-')), frames = [];
    const shot = async ms => { const f = path.join(dir, String(frames.length).padStart(4, '0') + '.png'); await fig.screenshot({path: f}); frames.push([f, ms]); };
    for (let at = 0; at <= n; at++){
      await fig.evaluate((s, at) => s.setAttribute('data-at', String(at)), at);
      if (at > 0) for (let i = 0; i < MOVE; i++){ await p.waitForTimeout(1000 / FPS); await shot(1000 / FPS); }
      await p.waitForTimeout(150); await shot(at === n ? END : at === 0 ? 600 : HOLD);
    }
    const list = path.join(dir, 'frames.json'); fs.writeFileSync(list, JSON.stringify(frames));
    const py = `import json,sys
from PIL import Image
fr=json.load(open(sys.argv[1]))
ims=[Image.open(f).convert('RGB') for f,_ in fr]
w=880; ims=[i.resize((w,round(i.height*w/i.width)),Image.LANCZOS) for i in ims]
pal=ims[-1].quantize(colors=64,method=Image.Quantize.MEDIANCUT)
q=[i.quantize(palette=pal,dither=Image.Dither.NONE) for i in ims]
q[0].save(sys.argv[2],save_all=True,append_images=q[1:],duration=[int(d) for _,d in fr],loop=0,optimize=True,disposal=1)`;
    const r = spawnSync('python3', ['-I', '-c', py, list, path.join(OUT, id + '.gif')], {stdio: 'inherit'});
    if (r.status) process.exit(r.status);
    fs.rmSync(dir, {recursive: true, force: true});
    console.log(id + ': ' + frames.length + ' frames, ' + Math.round(fs.statSync(path.join(OUT, id + '.gif')).size / 1024) + ' KB');
  }
  await b.close();
})();
