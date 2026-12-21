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
  assert.doesNotMatch(body, /(?:C:\\Users|app-checkpoint|localhost:\d+|127\.0\.0\.1:\d+|COLLABPLAN-|ghp_\w{20}|Bearer [\w-]{24,}|npm (?:i|install).*@commentary-dev\/agent-sdk|reviews plan map)/i, file);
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
function example(id, input) {
  const op = catalog.operations.find(o => o.operationId === id);
  assert.equal(api.paths[op.path][op.method.toLowerCase()].operationId, id);
  const tool = mcp.split('## `' + op.family + '`')[1].split('\n## ')[0];
  assert(tool.includes('"' + op.action + '"'), id);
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
for (const body of blocks('build/review-conversations','json')) {
  const value = JSON.parse(body);
  example('writeReviewRoom', value.input ?? value);
}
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
const help = files('inputs/help').map(json);
const commands = blocks('reference/cli/planning','sh').join('\n').split('\n');
for (const file of ['publication','verification']) {
  commands.push(...read(skill+'references/'+file+'.md').split('\n').filter(l=>l.startsWith('commentary '))
    .map(l=>l.replace('commentary ','node dist/index.js ').replace(' REVIEW ',' r ')));
}
for (const line of commands) {
  const args = line.replace(/^node dist\/index.js /,'').replace(/--json ?/g,'').trim();
  const entry = help.find(h => h.command.split(' [options]')[0] === 'commentary ' + args.split(' --')[0].replace(/ r$/, ''));
  assert(entry?.ok, line);
  for (const flag of args.match(/--[a-z-]+/g) ?? []) assert(entry.options.some(o => o.flags.includes(flag)), line);
  for (const option of entry.options.filter(o => o.required)) assert(args.includes(option.flags.split(' ')[0]),line);
}
if (process.argv.includes('--sources')) {
  const git = (repo, ...args) => execFileSync('git',['-C','../../../commentary'+repo,...args],{maxBuffer:32e6});
  assert.equal(git('', 'rev-parse', lock.app.scratchCommit+'^{tree}').toString().trim(),lock.app.tree);
  for (const [file,hash] of Object.entries(lock.sha256)) {
    if (file.startsWith('inputs/help/') || file.startsWith('docs/assets/')) continue;
    const [,source] = file.split('/');
    const [repo,ref] = source === 'cli' ? ['-cli',lock.cli.commit] :
      source === 'skills' ? ['-skills',lock.skills.commit] : ['',lock.app.tree];
    assert.equal(sha256(git(repo,'show',ref+':'+file.replace(/^inputs\/[^/]+\//,''))),hash,file);
  }
  for (const [name,path] of Object.entries(json('screenshots.json'))) {
    assert.equal(sha256(fs.readFileSync('../../../commentary/tmp/milestone-2-fast-checkpoints/browser-evidence/'+path)),
      lock.sha256['docs/assets/planning/'+name+'.png']);
  }
  const binary = '../../../commentary-cli/dist/index.js';
  assert.equal(sha256(fs.readFileSync(binary)),lock.cli.binarySha256);
  for (const h of help) {
    const args = h.command.split(' [options]')[0].split(' ').slice(1);
    assert.deepEqual(JSON.parse(execFileSync(process.execPath,[binary,'--json',...args,'--help'])),h);
  }
}
console.log(articles.length, 'articles,', count, 'schema examples,', commands.length, 'CLI commands verified');
