// The report plan from the chat (ticket #145, spec #141): what the framework, coach-section and title-ideas skills need
// when the assistant works through this server instead of a Claude artifact's database.
//   read_plan     the Framework tab's plan (meta/plan), else the framework Markdown it starts from. Read-only.
//   suggest_plan  one change to the plan as a suggestion (suggestions/<id>, target "plan", DATA-MODEL.md "Plan
//                 suggestions"), shown on the Framework tab with Accept and Dismiss. Never writes meta/plan.
import crypto from 'node:crypto';
import {z} from 'zod';
import {bakedData, clip, ToolError, FORMATS} from './evidence.js';
import {UNTRUSTED, SUGGEST_MAX} from './draft-tools.js';

const TEXT_MAX = 4000, REASON_MAX = 300;
const reportArg = z.string().max(40).describe('The report id (list_drafts gives them).');

export function readPlan(reports, r){
  const store = reports.store(r.id);
  const plan = store.get('meta/plan');
  if (plan.exists && plan.data && typeof plan.data === 'object') return {source: 'plan', plan: plan.data};
  const fw = store.get('meta/framework');
  if (fw.exists && fw.data && typeof fw.data.md === 'string') return {source: 'framework', framework: clip(fw.data.md, 200000)};
  if (r.built) try { const d = bakedData(r.page); if (typeof d.framework === 'string' && d.framework) return {source: 'framework', framework: clip(d.framework, 200000)}; } catch (e) {}
  return {source: 'none'};
}

export function registerPlanTools(server, {reports, asData, assistant = 'Claude'}){
  const fail = e => ({isError: true, content: [{type: 'text', text: `${e && e.message || e} (${(e && e.code) || 'error'})`}]});
  const text = (label, value, after = '') => ({content: [{type: 'text', text: `${UNTRUSTED}\n${asData(label, value)}${after ? '\n' + after : ''}`}]});

  server.registerTool('read_plan', {
    title: 'Read the report plan',
    description: 'Reads a report\'s plan, the Framework tab: the working hypothesis, key judgement and confidence, audience, intention, reader actions, questions to answer, and the section plans (heading, purpose, judgements, the evidence cards each wants). A draft section follows a section plan through its framework_entry (read_draft). When no plan is saved yet, gives the framework Markdown the plan starts from. Read-only.',
    inputSchema: z.object({report: reportArg}),
    annotations: {readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false}
  }, async ({report}) => {
    try {
      const r = reports.get(report), p = readPlan(reports, r);
      if (p.source === 'none') return {content: [{type: 'text', text: `Report ${r.id} has no plan yet. The analyst starts one on the Framework tab, or you can offer one with suggest_plan.`}]};
      return text(p.source === 'plan' ? `The plan of report ${r.id}` : `The framework of report ${r.id} (no plan saved yet; the Framework tab starts from this)`, p);
    } catch (e) { return fail(e); }
  });

  server.registerTool('suggest_plan', {
    title: 'Suggest a change to the report plan',
    description: 'Offers the analyst one change to the report plan, shown on the Framework tab with Accept and Dismiss. The plan changes only if they accept. `change`: plan_hypothesis (a narrower working hypothesis, `text`), plan_question (a question to answer, `text`, optionally pinned to a section plan id `sec`), plan_section (a new section plan: `heading`, `purpose`, up to 6 `judgements`) or plan_kj (a draft key judgement, `text`, with `conf` High, Moderate or Low, only once the evidence supports one). Give the reason: the cards or the gap behind it. Use only the evidence in the report.',
    inputSchema: z.object({
      report: reportArg,
      change: z.enum(['plan_hypothesis', 'plan_question', 'plan_section', 'plan_kj']),
      text: z.string().max(TEXT_MAX).optional().describe('plan_hypothesis, plan_question, plan_kj: the wording.'),
      sec: z.string().max(64).optional().describe('plan_question: the section plan id it belongs to.'),
      heading: z.string().max(400).optional().describe('plan_section: the heading.'),
      purpose: z.string().max(TEXT_MAX).optional().describe('plan_section: one line on what the section is for.'),
      judgements: z.array(z.string().max(TEXT_MAX)).max(6).optional().describe('plan_section: judgements to test.'),
      conf: z.enum(['High', 'Moderate', 'Low']).optional().describe('plan_kj: the confidence.'),
      reason: z.string().max(REASON_MAX).describe('Why, in one sentence: the cards or the gap behind it.')
    }),
    annotations: {readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false}
  }, async a => {
    try {
      const r = reports.get(a.report), store = reports.store(r.id);
      const reason = String(a.reason || '').trim();
      if (!reason) throw new ToolError('invalid_reason', 'give the reason for the suggestion');
      const doc = {v: FORMATS.current('suggestions/*'), target: 'plan', change: a.change, reason: reason.slice(0, REASON_MAX), by: assistant, createdAt: new Date().toISOString()};
      if (a.change === 'plan_section'){
        const h = String(a.heading || '').trim(); if (!h) throw new ToolError('invalid_heading', 'give the section plan\'s heading');
        doc.heading = h; doc.purpose = String(a.purpose || '').trim(); doc.judgements = (a.judgements || []).map(j => String(j).trim()).filter(Boolean);
      } else {
        const t = String(a.text || '').trim(); if (!t) throw new ToolError('invalid_text', 'give the wording');
        doc.text = t;
        if (a.change === 'plan_question' && a.sec) doc.sec = String(a.sec);
        if (a.change === 'plan_kj' && a.conf) doc.conf = a.conf;
      }
      const pending = store.list('suggestions', 1000);
      if (pending.length >= SUGGEST_MAX) throw new ToolError('too_many', `${pending.length} suggestions already wait for the analyst; ask them to accept or dismiss some first`);
      const same = pending.find(p => p.data && p.data.target === 'plan' && p.data.change === doc.change && p.data.text === doc.text && p.data.heading === doc.heading);
      if (same) return text('Plan suggestion', {id: same.id, already_pending: true}, 'The same suggestion already waits for the analyst.');
      const id = 'sg-' + crypto.randomBytes(5).toString('hex');
      store.set('suggestions/' + id, doc);
      return text('Plan suggestion', {id, change: doc.change}, 'Shown to the analyst on the Framework tab with Accept and Dismiss. The plan is unchanged until they accept.');
    } catch (e) { return fail(e); }
  });
}
