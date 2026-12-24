import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const contract = JSON.parse(read("projects-agent-v1.json"));
const openapi = JSON.parse(read("openapi.json"));
const schema = contract.schemas.$defs.ReviewComponentPlacement;
assert.deepEqual(schema.required, ["id", "title", "publicationId", "digest", "packageId", "packageRevisionId", "anchorId", "fallback", "operations"]);
assert.deepEqual(schema.properties.operations.items.enum, ["readContext", "addContext", "openResource"]);
assert.ok(openapi.components.schemas.ProjectAgentReviewComponentPlacement);
assert.ok(read("agent-sdk-projects.d.ts").includes("AgentReviewComponentPlacement"));
assert.ok(read("component-sdk.d.ts").includes("connectReviewComponent"));
assert.ok(read("mcp-tools.md").includes("commentary_reviews"));
for (const id of ["preparePackageUpload", "transferPackageChunk", "finalizePackageUpload", "listPackageRenderers", "managePackageRendererPublication", "reviseReview"]) {
  assert.ok(contract.operations.some(operation => operation.operationId === id && operation.status === "implemented"), id);
}
const example = JSON.parse(/```commentary-component\n([\s\S]*?)\n```/u.exec(read("review-components.md"))[1]);
assert.deepEqual(Object.keys(example).sort(), schema.required.slice().sort());
assert.match(example.digest, /^[a-f0-9]{64}$/u);
assert.ok(example.fallback.trim());
assert.ok(example.operations.every(operation => schema.properties.operations.items.enum.includes(operation)));
console.log(`Proposal-first Review documentation matches the staged ${contract.operations.length}-operation contract (${contract.digest}).`);
