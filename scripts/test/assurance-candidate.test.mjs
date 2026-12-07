import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { root, readJson, walk } from '../site-lib.mjs';
// Scenario coverage: ASSURANCE-017, PROJECTSKILL-001, DOCS-001, DOCS-002, DOCS-003.
test('assurance candidate stays outside public pages, exports, sitemap and search', async () => {
 const manifest=await readJson(path.join(root,'.generated/manifest.json'));
 const articles=await readJson(path.join(root,'.generated/articles.json'));
 assert.ok(!articles.some(p=>p.source?.startsWith('candidates/') || p.slug?.includes('assurance')));
 for(const file of manifest.files) assert.ok(!file.publicPath.includes('/candidates/') && !file.publicPath.includes('/assurance'),file.publicPath);
 const marker='Continuous assurance documentation candidate';
 for(const file of await walk(path.join(root,'dist'))) {
  if(!/\.(?:html|xml|json|md|txt|js)$/.test(file))continue;
  assert.ok(!(await fs.readFile(file,'utf8')).includes(marker),file);
 }
 const baseline=await readJson(path.join(root,'release-baseline.json'));
 assert.equal(manifest.packages['commentary-skills'], baseline.packages['commentary-skills']);
 assert.ok(baseline.unpublishedPackages.includes('@commentary-dev/agent-sdk'));
});
