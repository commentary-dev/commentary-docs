import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { root, readJson, parseDocument, sha256 } from '../site-lib.mjs';

test('planning sources stay outside the released articles and packaged files', async () => {
  const dir = path.join(root, 'candidates/milestone-2');
  const candidate = await readJson(path.join(dir, 'candidate.json'));
  const articles = await readJson(path.join(root, '.generated/articles.json'));
  const manifest = await readJson(path.join(root, '.generated/manifest.json'));
  const inventory = await readJson(path.join(root, 'release-content.json'));
  const routes = new Set(manifest.files.map(f => f.publicPath));
  assert.equal(candidate.candidateOnly, true);
  assert.equal(candidate.app.approvedReleaseCommit, null);
  assert.equal(candidate.app.qualification, 'pending');
  assert.equal(manifest.appBaselineSha, inventory.baselineSha);
  assert.notEqual(manifest.appBaselineSha, candidate.app.tree);
  assert.notEqual(manifest.appBaselineSha, candidate.app.baseCommit);
  const contract = await readJson(path.join(dir, 'inputs/app/contracts/projects-agent-v1.json'));
  assert.equal(contract.operations.length, 240);
  assert.equal(contract.digest, candidate.app.contractDigest);
  for (const repo of ['cli', 'skills']) {
    assert.equal(candidate.sha256['inputs/' + repo + '/contracts/projects-agent-v1.json'],
      candidate.sha256['inputs/app/contracts/projects-agent-v1.json']);
  }
  assert(!articles.some(a => a.source?.includes('candidates/')));
  assert(!manifest.files.some(f => /milestone-2|assets\/planning\//.test(f.publicPath)));
  for (const [file, hash] of Object.entries(candidate.sha256)) {
    assert.equal(sha256(await fs.readFile(path.join(dir, file))), hash, file);
    assert(!manifest.files.some(f => f.sha256 === hash), file);
  }
  for (const file of candidate.overlay.filter(f => f.endsWith('.md') && !f.startsWith('docs/api/'))) {
    const {data} = parseDocument(await fs.readFile(path.join(dir, file), 'utf8'));
    assert.equal(data.published, false);
    const prior = inventory.entries.find(e => e.path === file);
    if (prior) assert.equal(data.slug, prior.slug);
    else assert(!routes.has('/docs/' + data.slug), data.slug);
  }
});
