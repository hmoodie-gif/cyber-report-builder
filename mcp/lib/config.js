// Where the server finds reports. Arguments win over the environment:
//   --research <dir>  RB_RESEARCH  the Research folder (its builder-packs/workspaces.json lists the workspaces; the older
//                                  tools/report-builder/workspaces.json is read when that is missing)
//   --reports <dir>   RB_REPORTS   a folder of standalone reports on the base template (one subfolder per report)
//   --builder <dir>   RB_BUILDER   the report-builder folder whose packs/base/dist holds the base page
//                                  (default: <research>/tools/report-builder when it exists, else the folder this server sits in)
//   --host openai     RB_HOST      the app the server runs in: 'openai' (the ChatGPT desktop app plugin sets it, #143) adds
//                                  the sidebar entrypoint's settings page tools and words tool text for ChatGPT; default 'claude'
//   --reports-default <dir>  RB_REPORTS_DEFAULT  the reports folder to use when none is set (the install bundle sets it
//                                  to Documents/Report Builder); unlike --reports it is only created when a report is made
// A value still holding a ${...} placeholder counts as unset: Claude Desktop leaves ${user_config.x} as it is in the
// extension's env when the user leaves an optional setting empty (@anthropic-ai/mcpb getMcpConfigForManifest).
// With neither --research nor --reports (nor --reports-default), the Research folder is taken from where this server
// sits (<Research>/tools/report-builder/mcp) when that has a workspaces.json.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const MCP_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const BUILDER_DIR = path.dirname(MCP_DIR);

const hasWorkspaces = dir => fs.existsSync(path.join(dir, 'builder-packs', 'workspaces.json')) || fs.existsSync(path.join(dir, 'tools', 'report-builder', 'workspaces.json'));

// an unsubstituted ${...} placeholder or blank is no value
const clean = v => { const t = typeof v === 'string' ? v.trim() : ''; return /\$\{[^}]*\}/.test(t) ? '' : t; };

export function resolveConfig(argv = process.argv.slice(2), env = process.env){
  const arg = name => { const i = argv.indexOf('--' + name); return i > -1 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : null; };
  const pick = (name, envName) => { const v = clean(arg(name)) || clean(env[envName]); return v ? path.resolve(v) : null; };
  let research = pick('research', 'RB_RESEARCH');
  let reports = pick('reports', 'RB_REPORTS');
  const wantsDefault = arg('reports-default') !== null || env.RB_REPORTS_DEFAULT !== undefined;
  const defaultReports = wantsDefault ? (pick('reports-default', 'RB_REPORTS_DEFAULT') || path.join(os.homedir(), 'Documents', 'Report Builder')) : null;
  if (!research && !reports && !wantsDefault){ const guess = path.resolve(BUILDER_DIR, '..', '..'); if (hasWorkspaces(guess)) research = guess; }
  // the report-builder folder given instead of the Research folder that holds it: take its Research folder
  if (research && !hasWorkspaces(research) && (fs.existsSync(path.join(research, 'workspaces.json')) || fs.existsSync(path.join(research, 'packs'))) && hasWorkspaces(path.resolve(research, '..', '..'))) research = path.resolve(research, '..', '..');
  const problems = [];
  if (research && !hasWorkspaces(research)) problems.push(`no builder-packs/workspaces.json under the Research folder ${research}`);
  if (reports && !fs.existsSync(reports)) fs.mkdirSync(reports, {recursive: true});
  if (!reports && defaultReports) reports = defaultReports; // made on the first new report (Reports.create)
  const inResearch = research && path.join(research, 'tools', 'report-builder');
  const builder = pick('builder', 'RB_BUILDER') || (inResearch && hasWorkspaces(research) && fs.existsSync(path.join(inResearch, 'packs')) ? inResearch : BUILDER_DIR);
  const host = (clean(arg('host')) || clean(env.RB_HOST)).toLowerCase() === 'openai' ? 'openai' : 'claude';
  return {research: research && hasWorkspaces(research) ? research : null, reports, builder, problems, host};
}
