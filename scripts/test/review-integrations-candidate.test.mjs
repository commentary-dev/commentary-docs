import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { root, readJson } from '../site-lib.mjs';

test('guided Review docs use the candidate contracts and stay out of the public site', async () => {
  const candidate = path.join(root, 'candidates/review-integrations');
  const [catalog, openapi, mcp, articles, manifest] = await Promise.all([
    readJson(path.join(candidate, 'api/projects-agent-v1.json')),
    readJson(path.join(candidate, 'api/openapi.json')),
    fs.readFile(path.join(candidate, 'api/mcp-tools.md'), 'utf8'),
    readJson(path.join(root, '.generated/articles.json')),
    readJson(path.join(root, '.generated/manifest.json')),
  ]);
  const room = openapi.paths['/api/v1/reviews/{reviewId}/room'];
  for (const [method, operationId, action] of [
    ['get', 'readReviewRoom', 'room_read'],
    ['post', 'writeReviewRoom', 'room_write'],
  ]) {
    assert.equal(room[method].operationId, operationId);
    assert.ok(catalog.operations.some(operation => operation.operationId === operationId && operation.action === action));
    assert.ok(mcp.includes(`"${action}"`));
  }
  assert.ok(room.get.parameters.some(parameter => parameter.name === 'first'));
  assert.ok(!room.post.parameters?.some(parameter => parameter.name === 'Idempotency-Key'));
  assert.ok(!articles.some(article => String(article.source).includes('candidates/review-integrations')));
  assert.ok(!manifest.files.some(file => file.publicPath.includes('review-integrations')));
});
