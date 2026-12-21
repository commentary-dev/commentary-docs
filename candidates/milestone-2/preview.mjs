// Stage only in a new, ignored directory. No publisher or production receipt is copied.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { root, parseDocument, frontmatter } from '../../scripts/site-lib.mjs';
import assert from 'node:assert/strict';

process.chdir(root);
const lock = JSON.parse(fs.readFileSync(new URL('candidate.json', import.meta.url)));
assert(lock.candidateOnly && !lock.app.approvedReleaseCommit);
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim();
const sha = git('rev-parse','HEAD');
const date = git('show','-s','--format=%cI',sha);
fs.mkdirSync('site',{recursive:true});
const stage = fs.mkdtempSync(path.resolve('site/planning-'));
console.log('Candidate preview:',stage);
const dest = file => path.join(stage,file);
const save = (file,value) => fs.writeFileSync(dest(file),value);
const copy = (file,source=file) => fs.cpSync(source,dest(file),{recursive:true});
for (const file of ['astro.config.mjs','docs','package.json','package-lock.json','migration-ledger.csv','playwright.config.ts','ui-qa',
  ...git('ls-files','src').split('\n'),
  ...['prepare-content','site-lib','reference-content','package-site','check-site','preview-site','build-site'].map(n=>'scripts/'+n+'.mjs')]) copy(file);
for (const file of lock.overlay) {
  assert(/^docs\/[\w./-]+$/.test(file) && !file.includes('..'));
  copy(file,'candidates/milestone-2/'+file);
}
const baseline = {
  candidateOnly:true, appBaselineSha:lock.app.scratchCommit, contracts:lock.sha256,
  packages:{'@commentary-dev/cli':lock.cli.version+'-candidate','commentary-skills':lock.skills.version+'-candidate'}
};
const entries = JSON.parse(fs.readFileSync('release-content.json')).entries.filter(e=>e.published);
for (const file of new Set([...entries.map(e=>e.path), ...lock.overlay.filter(f=>f.endsWith('.md') && !f.startsWith('docs/api/'))])) {
  const {data,body} = parseDocument(fs.readFileSync(dest(file),'utf8'));
  const item = entries.find(e=>e.path===file);
  if (item) assert.equal(item.slug,data.slug);
  Object.assign(data,{published:true,appBaselineSha:baseline.appBaselineSha});
  save(file, frontmatter(data,body));
  if (item) Object.assign(item,data);
  else entries.push({path:file,...data});
}
save('candidate-only.json', JSON.stringify(baseline));
save('candidate-pages.json', JSON.stringify({candidateOnly:true,baselineSha:baseline.appBaselineSha,entries}));
function adapt(file,from,to) {
  const original = fs.readFileSync(dest(file),'utf8');
  assert(original.includes(from),from);
  save(file,original.replaceAll(from,to));
}
adapt('scripts/prepare-content.mjs','release-baseline.json','candidate-only.json');
adapt('scripts/prepare-content.mjs','release-content.json','candidate-pages.json');
adapt('scripts/prepare-content.mjs','baseline.verifiedAt','publishedAt');
adapt('scripts/package-site.mjs','const manifest = {','const manifest = { candidateOnly: true,');
adapt('scripts/build-site.mjs','node_modules/astro','../../node_modules/astro');
adapt('astro.config.mjs','title: "Commentary Docs"','title: "Commentary Docs (candidate only)"');
const pkg = JSON.parse(fs.readFileSync('package.json'));
delete pkg.scripts['publish:site'];
save('package.json', JSON.stringify(pkg));
adapt('playwright.config.ts','4321','4398');
adapt('playwright.config.ts','reuseExistingServer: !process.env.CI','reuseExistingServer: false, env: { PORT: "4398" }');
adapt('ui-qa/docs.spec.ts','release-baseline.json','candidate-only.json');
adapt('ui-qa/docs.spec.ts','const routes = [',`const routes = [
  {path:'/docs/use/collaborative-planning',name:'planning'},
  {path:'/docs/workflows/compare-invitations',name:'comparison'},`);
copy('ui-qa/planning.spec.ts','candidates/milestone-2/planning.spec.ts');
execFileSync(process.execPath,['scripts/build-site.mjs'],{cwd:stage,stdio:'inherit',
  env:{...process.env,DOCS_SOURCE_SHA:sha,DOCS_PUBLISHED_AT:date}});
console.log('Candidate only. Run npm run test:ui in',stage);
