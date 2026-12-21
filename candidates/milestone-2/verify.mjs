import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import YAML from 'yaml';
import { root, parseDocument, sha256 } from '../../scripts/site-lib.mjs';

process.chdir(import.meta.dirname);
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r', '');
const json = file => JSON.parse(read(file));
const lock = json('candidate.json');
assert.equal(lock.candidateOnly, true);
assert.equal(lock.app.approvedReleaseCommit, null);
const files = folder => fs.globSync(folder + '/**/*').filter(f => fs.statSync(f).isFile())
  .map(f => f.replaceAll('\\', '/')).sort();
assert.deepEqual(files('docs'), lock.overlay);
assert.deepEqual([...files('inputs'), ...lock.overlay.filter(f => /^docs\/(api|assets)\//.test(f))].sort(),
  Object.keys(lock.sha256).sort());
for (const [file, hash] of Object.entries(lock.sha256)) assert.equal(sha256(fs.readFileSync(file)), hash, file);

const inventory = json('../../release-content.json').entries;
const slugs = new Set();
const articles = lock.overlay.filter(f => f.endsWith('.md') && !f.startsWith('docs/api/'));
for (const file of articles) {
  const {data, body} = parseDocument(read(file));
  assert.equal(data.published, false, file);
  assert.equal(data.appBaselineSha, undefined);
  const previous = inventory.find(e => e.path === file);
  if (previous) assert.equal(data.slug, previous.slug);
  else assert(!inventory.some(e => e.slug === data.slug));
  assert(!slugs.has(data.slug));
  slugs.add(data.slug);
  assert.doesNotMatch(body, /(?:C:\\Users|app-checkpoint|localhost:\d+|127\.0\.0\.1:\d+|COLLABPLAN-|ghp_\w{20}|Bearer [\w-]{24,}|npm (?:i|install).*@commentary-dev\/agent-sdk|Share this connection with named agents|Only the human Review owner starts formal work)/i, file);
  for (const [,link] of body.matchAll(/\]\((\.\.?\/[^)#]+)\)/g)) {
    assert([file, '../../'+file].some(path => fs.existsSync(new URL(link, new URL(path, import.meta.url)))), link);
  }
}
for (const name of Object.keys(json('screenshots.json'))) {
  const path = 'assets/planning/' + name + '.png';
  assert(articles.some(f => read(f).includes(path)), path);
}
const catalog = json('inputs/app/contracts/projects-agent-v1.json');
assert.deepEqual(json('inputs/cli/contracts/projects-agent-v1.json'), catalog);
assert.deepEqual(json('inputs/cli/src/projects-contract.json'), catalog);
assert.deepEqual(json('inputs/skills/contracts/projects-agent-v1.json'), catalog);
assert.equal(catalog.digest, lock.app.contractDigest);
assert.equal(catalog.operations.length, lock.app.operationCount);
assert.equal(lock.app.qualification, 'pending');
assert(json('inputs/skills/evals/forward-tests.json').cases.some(c => c.id === 'workspace-continuous-consent-agent-selection'));
const api = json('docs/api/openapi.json');
const mcp = read('docs/api/mcp-tools.md');
const Ajv = createRequire(root + '/../commentary-cli/package.json')('ajv/dist/2020');
const ajv = new Ajv({ strict: false, validateFormats: false });
ajv.addSchema(catalog.schemas, 'catalog');
let count = 0;
function validate(schema, input) {
  const check = ajv.getSchema('catalog#/$defs/' + schema);
  assert(check, schema);
  assert(check(input), schema + ' ' + ajv.errorsText(check.errors));
  count++;
}
const { PROJECT_OPERATIONS } = await import('./inputs/app/packages/agent-sdk/src/project-operations.js');
assert.equal(PROJECT_OPERATIONS.length, catalog.operations.length);
for (const op of catalog.operations) {
  const sdk = PROJECT_OPERATIONS.find(item => item.operationId === op.operationId);
  for (const key of ['method','path','inputSchema','outputSchema','ifMatch','idempotencyKey'])
    assert.equal(sdk[key], op[key], op.operationId + ' ' + key);
  assert.equal(api.paths[op.path][op.method.toLowerCase()].operationId, op.operationId);
  assert(mcp.split('## `' + op.family + '`')[1].split('\n## ')[0].includes(JSON.stringify(op.action)), op.operationId);
}
function example(id, input) {
  const op = catalog.operations.find(o => o.operationId === id);
  assert(op, id);
  validate(op.inputSchema, input);
}
function blocks(file, type) {
  return [...read('docs/' + file + '.md').matchAll(new RegExp('^```' + type + '\\n([\\s\\S]*?)\\n```', 'gm'))].map(m => m[1]);
}
const inputs = blocks('build/planning-inputs', 'json');
const operations = ['createReview','reviseReview','previewReviewExpectations','publishReviewComparison',
  'publishReviewComparison','publishReviewComparison','reviseReview','getReview','requestReviewAgentAssessment'];
assert.equal(inputs.length, operations.length);
inputs.forEach((body,i) => example(operations[i], JSON.parse(body)));
for (const {operationId,input} of catalog.fixtures.requests) example(operationId,input);
// Reconstruct route parameters supplied separately by the candidate CLI.
const cliBodies = {
  'expectations create': ['createReviewProfile',{workspaceId:'w'}],
  'reviews expectations preview': ['previewReviewExpectations',{reviewId:'r'}],
  'reviews expectations save': ['saveReviewExpectations',{reviewId:'r'}],
  'reviews publish': ['reviseReview',{reviewId:'r'}],
  'reviews comparison publish': ['publishReviewComparison',{reviewId:'r'}],
  'reviews room request': ['requestReviewPlanningWork',{reviewId:'r'}],
  'reviews room write': ['writeReviewRoom',{reviewId:'r'}],
  'evidence attach': ['attachProjectEvidence',{}],
  'assessments review agent request': ['requestReviewAgentAssessment',{}],
  'assessments review result request': ['completeReviewAssessment',{requestId:'request'}],
};
for (const {command,body} of json('inputs/cli/examples/planning-candidate.json')) {
  if (!body) continue;
  const [id,params] = cliBodies[command.split(' --')[0].replace(/ r$/, '')];
  example(id,{...params,...body});
}
const room = blocks('build/review-conversations','json').map(JSON.parse);
assert.equal(room.length,4);
for (const value of room) example(value.recipientId ? 'requestReviewPlanningWork' : 'writeReviewRoom', value.input ?? value);
for (const reply of room.slice(2)) {
  assert.deepEqual(reply.work.target,room[1].work.target);
  assert.equal(reply.work.kind,room[1].work.kind);
  assert.equal(reply.thread,room[1].thread);
}
assert.equal(room[3].work.outcome,'declined');
const tracking = blocks('build/projects-trackers','json').map(JSON.parse);
assert.deepEqual(tracking.slice(1).map(v=>v.mode),['link','create','remove']);
for (const value of tracking) example(value.mode ? 'saveReviewPlanTracking' : 'getReviewPlanTracking',value);
example('writeReviewRoom', {reviewId:'r', ...JSON.parse(blocks('reference/cli/planning','json')[0])});
assert.equal(blocks('build/guided-reviews','markdown').at(-1), read('inputs/cli/examples/planning-guide.md').trim());
const skill = 'inputs/skills/skills/commentary-collaborative-planning/';
for (const {operation,input} of Object.values(json(skill+'references/notice.json'))) example(operation,input);
validate('ReviewBaseline', json(skill+'references/baseline.json'));
validate('DeliveryCoverage', json(skill+'references/coverage.json'));
for (const [bundle,version] of [['commentary-review','0.7.0'],['commentary-engineering-review','0.4.0']]) {
  const plugin = YAML.parse(read('inputs/skills/catalog/plugins.yaml')).plugins.find(p => p.name === bundle);
  assert.equal(plugin.version, version);
  assert(plugin.skills.includes('commentary-collaborative-planning'));
}
const reviews = JSON.parse(mcp.split('## `commentary_reviews`')[1].split('```json')[1].split('```')[0]);
const checkTool = ajv.compile(reviews);
for (const page of ['build/mcp','build/review-api-workflows','build/review-conversations']) {
  const input = JSON.parse(blocks(page,'json')[0]);
  assert(checkTool(input), page + ' ' + ajv.errorsText(checkTool.errors).slice(0,500));
  count++;
}
validate('ReviewRoomCitation',JSON.parse(read(skill+'references/collaboration.md').split('```json')[1].split('```')[0]));
for (const [action,input] of [['room_request',room[1]], ...tracking.map(v=>[v.mode ? 'plan_tracking_save':'plan_tracking',v])]) {
  const args = {action,input,...(action === 'plan_tracking' ? {} : {idempotencyKey:'example-1'})};
  assert(checkTool(args), action + ' ' + ajv.errorsText(checkTool.errors).slice(-500));
  count++;
}
const help = files('inputs/help').map(json);
const commands = blocks('reference/cli/planning','sh').join('\n').split('\n');
for (const file of ['publication','verification']) {
  commands.push(...read(skill+'references/'+file+'.md').split('\n').filter(l=>l.startsWith('commentary '))
    .map(l=>l.replace('commentary ','node dist/index.js ').replace(' REVIEW ',' r ')));
}
for (const line of commands) {
  const args = line.replace(/^node dist\/index.js /,'').replace(/--json ?/g,'').trim();
  const entry = help.find(h => h.command.split(' [options]')[0] === 'commentary ' + args.split(' --')[0].replace(/ r$| Reviewer$/, ''));
  assert(entry?.ok, line);
  for (const flag of args.match(/--[a-z-]+/g) ?? []) assert([...entry.options,...json('inputs/help/root.json').options]
    .some(o => o.flags.split(/[ ,]+/).includes(flag)), line);
  for (const option of entry.options.filter(o => o.required)) assert(args.includes(option.flags.split(' ')[0]),line);
}
if (process.argv.includes('--sources')) {
  const git = (repo, ...args) => execFileSync('git',['-C',repo ? '../../../commentary'+repo : '../../../../m2-combined',...args],{maxBuffer:32e6});
  assert.equal(git('', 'cat-file','-t',lock.app.tree).toString().trim(),'tree');
  assert.equal(git('', 'rev-parse', 'HEAD').toString().trim(),lock.app.baseCommit);
  git('-cli','merge-base','--is-ancestor',lock.cli.consentCommit,lock.cli.commit);
  for (const [file,hash] of Object.entries(lock.sha256)) {
    if (file.startsWith('inputs/help/') || file.startsWith('docs/assets/')) continue;
    const [,source] = file.split('/');
    const [repo,ref] = source === 'cli' ? ['-cli',lock.cli.commit] :
      source === 'skills' ? ['-skills',lock.skills.commit] : ['',lock.app.tree];
    assert.equal(sha256(git(repo,'show',ref+':'+file.replace(/^inputs\/[^/]+\//,''))),hash,file);
  }
  for (const [name,path] of Object.entries(json('screenshots.json'))) {
    assert.equal(sha256(fs.readFileSync((name === 'actual-profile-ready' ? '../../../../m2-combined/tmp/' :
      '../../../commentary/tmp/milestone-2-fast-checkpoints/browser-evidence/') + path)),
      lock.sha256['docs/assets/planning/'+name+'.png']);
  }
  const binary = process.env.M2_CLI_BINARY || '../../../commentary-cli/dist/index.js';
  assert.equal(sha256(fs.readFileSync(binary)),lock.cli.binarySha256);
  for (const h of help) {
    const args = h.command.split(' [options]')[0].split(' ').slice(1);
    assert.deepEqual(JSON.parse(execFileSync(process.execPath,[binary,'--json',...args,'--help'])),h);
  }
}
console.log(articles.length, 'articles,', count, 'schema examples,', commands.length, 'CLI commands verified');
