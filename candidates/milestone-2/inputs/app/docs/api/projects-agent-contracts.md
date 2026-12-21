# Projects agent contracts v1

This catalog freezes Projects interfaces. CP-005 implements five private upload
HTTP operations under `/api/v1/review-packages/uploads`; see the
[upload contract](../engineering/package-uploads.md). CP-007 implements durable
Projects lifecycle/associations and browser/public HTTP foundations; see
[Project domain](../engineering/project-domain.md) for Agent versus human manager
authority, strong parent ETags, persistent retry and independent linked-source
access. CP-009/010 implement Tracker records/schema/query/view HTTP services.
CP-014 implements immutable Draft-backed package publication, revision and private
file download HTTP services; see [package publication](../engineering/review-packages.md).
CP-033 activates six consolidated MCP tools and typed Agent SDK 0.2.0 methods
for the implemented Session/source/evidence and other domain services. Check
deployed discovery before use. See the [exact operation inventory](agent-capability-matrix.md)
and [adapter/compatibility guide](../engineering/project-agent-parity.md).

The [OpenAPI contract](openapi.json) publishes the schema catalog under
`x-commentary-reserved-project-contract`, separately from implemented `paths`
and MCP tool discovery. The catalog includes version `1`, a SHA-256 digest,
strict input/output schemas, operation IDs, action families, required scopes,
conditional headers, license keys and implementation owners. Unknown transport
fields are rejected; domain services also enforce semantic validation and current
authorization. Changes require a new reviewed digest and compatible fixtures.

## Frozen transport matrix

| Domain / MCP family | HTTP path family | CLI family | Browser | Renderer SDK |
|---|---|---|---|---|
| `commentary_projects` | `/api/v1/projects` | `project` | Lifecycle and associations | Granted context/navigation |
| `commentary_trackers` | `/api/v1/trackers` | `tracker` | Schemas, records, eight native views, portability | Granted record/view operations |
| `review_package` | `/api/v1/review-packages` | `package` | Upload/publication and rendered review | Safe resource navigation |
| `project_review_session` | `/api/v1/project-review-sessions` | `review-session` | Exact manifests and rendered review | Safe review navigation |
| `codebase_review` | `/api/v1/source-snapshots` | `source-snapshot` | Exact source exploration | Granted navigation |
| `project_evidence` | `/api/v1/project-evidence` | `evidence` | Claims and independent receipts | Authorized summaries |

All catalog operations now have canonical HTTP and MCP/SDK adapters. Core durable
workflows are verified through all transports; native UI and renderer deployment
retain their domain and final-convergence lanes. Existing review,
comment and Interaction tooling remains authoritative. Only eligible humans
create Decisions through the existing browser UI; agents request and read them.

## Consent and effective permission

New explicit scopes are `commentary.projects.read/write`,
`commentary.trackers.read/write/writeback`, `commentary.review_packages.read/write`,
`commentary.project_reviews.read/write`, `commentary.source_snapshots.read/write`
and `commentary.evidence.read/write/verify`. Each slash denotes separate scopes.
Defaults, legacy token grants and the existing standard API/MCP preset retain
their original permissions. New writes, writeback and verification are sensitive
selections. No human Decision-write scope exists.

Effective permission intersects scope, fixed workspace binding, current
membership/agent grant, restricted participation, original Resource rights,
current source access and entitlement. Project links confer no access. Discovery
must filter unimplemented and denied operations without resource metadata.
Consent, source authorization and Pro-preview notices are separate checks.
Core agent access is Free (`projects.agent_api`, `trackers.agent_api`,
`review_packages.agent_api`, `project_reviews.agent_api`). Advanced renderer,
writeback and evidence features preserve no-billing preview usability and notices.
GitHub writeback needs both tracker write and writeback plus current provider
write authority. Azure write attempts return `unsupported_provider_write`.

## Conditional writes and errors

HTTP responses reuse the v1 `{ "data": ... }` envelope, `X-Correlation-Id`,
strong `ETag` (`"resource-id:v1"`) and `Idempotency-Replayed`. Existing CLI JSON
adds `ok`, `etag`, `correlationId` and `idempotencyReplayed`; errors retain
`{ "ok": false, "error": { "code", "message", "exitCode", ... } }`.
MCP maps logical input fields to action arguments and returns its normal
structured-result wrapper. Large CLI payloads use files/stdin, with explicit
ETag, idempotency and correlation options.

Mutation schemas declare required `If-Match` and `Idempotency-Key`. Missing
preconditions fail `428`; weak/wildcard/multiple/stale ETags fail `412`.
Retrying the same scoped intent must replay the durable original result;
reusing a key for a different payload/version conflicts. Domain services must
persist the intent/result and Activity fact transactionally; contract hashing
alone supplies no durable idempotency.

Errors use `{ "error": { "version": "1", "code", "message",
"correlationId", "retryable", "details"? } }`. Only validation/schema failures
carry field diagnostics. Authorization errors reveal no hidden resources.
The catalog fixes invalid payload, authorization, not found, conflict/stale,
source unavailable, unsupported provider, limit and retryable categories.
Preserve CLI exits: auth/permission `3`, network `4`, generic API `5`, stale
`7`, validation/not-found/conflict `8`, server `9`, negative terminal `10`,
timeout `124`, interruption `130`. Existing API error codes are unchanged.

## Uploads, versions and asynchronous clients

HTTP/MCP reserve upload handles, status and bounded base64 chunk transfer for
clients without filesystem access (4 MiB decoded chunk ceiling). Only CLI owns
directory collection, local hashes, packaging and watch. MCP cannot read local
files or start a persistent agent. Server transfer handlers additionally validate
actual bytes/checksums, actor/resource bindings and expiry before publication.

Clients negotiate supported contract versions; no common version returns
`contract_version_unsupported`, never a silent downgrade. Renderer protocol
`commentary-tracker-v1` uses an authorized host broker with no app credentials,
human Decision or direct provider-write operations. Existing durable Interactions
remain usable between calls. Cursor polling, bounded waits and webhook
reconnection are supplied by the later event task, not by persistent MCP calls.
