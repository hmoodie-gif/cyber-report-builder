// npm test: start the app in self-test mode with a scratch store, print the results. Nothing is written to the
// research folders. Set RB_TEST_CLAUDE=1 to include one short Claude answer (uses the Claude Code login).
'use strict';
const {spawnSync} = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const out = fs.mkdtempSync(path.join(os.tmpdir(), 'rb-test-'));
const electron = require('electron'); // the path to the Electron binary
const r = spawnSync(electron, [path.join(__dirname, '..')], {env: {...process.env, RB_TEST: out, RB_STORE_ROOT: path.join(out, 'stores')}, stdio: 'inherit', timeout: 240000});
let text = ''; try { text = fs.readFileSync(path.join(out, 'results.txt'), 'utf8'); } catch (e) { text = 'no results (the app did not finish)'; }
console.log(text + '\nscreenshots: ' + out);
process.exit(r.status === 0 && /all ok/.test(text) ? 0 : 1);
