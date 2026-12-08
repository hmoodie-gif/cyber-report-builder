// A scratch Research folder, reports folder and builder folder for the tests. Nothing real is read or written.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function makeFixture({demoPage, basePage} = {}){
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rb-mcp-test '));  // a space in the path, as on Windows profiles
  const research = path.join(root, 'Research');
  const builder = path.join(research, 'tools', 'report-builder');
  fs.mkdirSync(path.join(research, 'working-drafts', 'demo-item'), {recursive: true});
  // private packs and the workspace list live in the Research folder's builder-packs/ (#74); the builder keeps base
  const packs = path.join(research, 'builder-packs');
  const demoDir = path.join(packs, 'demo');
  fs.mkdirSync(path.join(demoDir, 'dist'), {recursive: true});
  fs.mkdirSync(path.join(builder, 'packs', 'base', 'dist'), {recursive: true});
  fs.writeFileSync(path.join(demoDir, 'pack.json'), '{}');
  fs.writeFileSync(path.join(packs, 'workspaces.json'), JSON.stringify({workspaces: [
    {id: 'demo', title: 'Demo report', folder: 'working-drafts/demo-item', kind: 'builder', pack: 'demo', blurb: 'A test workspace.'},
    {id: 'unbuilt', title: 'Not built', folder: 'working-drafts/unbuilt', kind: 'builder', pack: 'nopack'},
    {id: 'a-page', title: 'A plain page', folder: 'working-drafts/demo-item', kind: 'page', page: 'x.html'},
    {id: '../evil', title: 'Bad id', folder: '..', kind: 'builder', pack: 'demo'}
  ]}));
  // a page over three chunks, so page.read is tested across chunk boundaries (and a multi-byte character on one)
  const big = demoPage || `<!doctype html><html><head><meta charset="utf-8"><title>demo</title></head><body><p id="d">demo page</p><!--${'é—x'.repeat(400000)}--></body></html>`;
  fs.writeFileSync(path.join(demoDir, 'dist', 'stable.html'), big);
  fs.writeFileSync(path.join(builder, 'packs', 'base', 'dist', 'report-builder.html'), basePage || '<!doctype html><title>base</title><p>base page</p>');
  const reports = path.join(root, 'TIA reports');
  fs.mkdirSync(path.join(reports, 'my-report'), {recursive: true});
  fs.mkdirSync(path.join(reports, 'demo'), {recursive: true}); // clashes with the workspace id: left out
  fs.mkdirSync(path.join(reports, 'Not An Id'), {recursive: true});
  return {root, research, builder, packs, demoDir, reports, demoPage: big, cleanup: () => fs.rmSync(root, {recursive: true, force: true})};
}
