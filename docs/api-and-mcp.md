# API And MCP

Commentary exposes authenticated API and MCP access for review workflows. The HTTP API also includes an Interaction developer preview where agents can create durable requests, retrieve human Decision receipts, append authorized self-reported Fulfillment for exact approvals, and poll state.

## Authentication Options

Clients can use:

- API tokens created by a signed-in Commentary user
- OAuth authorization code with PKCE
- OAuth device authorization for tools that cannot open a normal browser callback

The authorization metadata is available from:

- `/.well-known/oauth-authorization-server`
- `/.well-known/oauth-protected-resource`

Manage human-created tokens and active grants from [Developer access](./developer-access.md).

OAuth or device consent can authorize multiple named agents on one connection.
On HTTP, call `GET /api/v1/agents` for permitted identities and send
`X-Commentary-Agent-Id` with the chosen stable ID. For MCP, discover agents with
`commentary_agents` and pass `actingAgentId` on each call. The authority to
perform a task still depends on the connection, agent, workspace and source.

## OpenAPI Contract

The public HTTP contract is available at:

- `/openapi.json`
- `/openapi.yaml`

Stable HTTP endpoints use explicit major paths such as `/api/v1`. Additive compatibility, stable error/tool schemas, deprecation notices, and minimum sunset windows are documented in the [TypeScript Agent SDK guide](./agent-sdk.md#compatibility-and-deprecation).

For typed Interaction, Decision wait, Fulfillment, subscription, pagination, cancellation, and diagnostics helpers, install `@commentary-dev/sdk` and import [`@commentary-dev/sdk/agent`](./agent-sdk.md). It is a transport client; server policy and authorization remain authoritative.

The generated reference committed with these docs is [API reference](./api/reference.md). Browser, internal, webhook, and test routes are intentionally outside the public contract.

## Research And Interaction Extensions

Research uses the explicit `/api/v2/research-studies` contract and `commentary_research` capability v2, with `stepId`/`stepRunId` result context. See [Research Studies](research-studies.md).

The consolidated Interaction MCP tool also retrieves and acknowledges future guidance. Human reply corrections and guidance creation retain their human-session boundaries. [Outbound webhooks](outbound-webhooks.md) provide minimal state notifications with signed delivery, bounded retries, and replay diagnostics.

## API Tokens

Use `/api/v1/tokens` while signed in:

- `GET /api/v1/tokens` lists active and revoked API tokens for the current provider connection.
- `POST /api/v1/tokens` creates a token.
- `DELETE /api/v1/tokens/{tokenId}` revokes a token.

Token creation accepts:

- `label`
- `scopes`
- `target`
- `expiresAt`

Targets can be account-wide, repository-scoped, review-scoped, or draft-scoped. Common target formats are:

- `github:owner/repo`
- `github:owner/repo:pull:123`
- `github:owner/repo:branch:main`
- `draft:{sessionId}`

## Scopes

Common review scopes include the following. The [generated scope reference](api/reference.md#scopes) lists the complete current set, including Research, Interactions, Inbox, workspace, webhook, agent-profile, review-settings and Projects scopes. Existing grants do not acquire new scopes automatically:

- `commentary.review.read`
- `commentary.comments.read`
- `commentary.comments.write`
- `commentary.comments.status`
- `commentary.review.share`
- `commentary.draft_reviews.delete`
- `commentary.draft_reviews.share`
- `commentary.review.submit`
- `commentary.forms.read`
- `commentary.forms.write`
- `commentary.forms.submit`
- `commentary.forms.writeback`
- `commentary.brain.evals.read`
- `commentary.brain.evals.write`
- `commentary.interactions.create`
- `commentary.interactions.read`
- `commentary.interactions.update`
- `commentary.interactions.cancel`

Read-only defaults include review and comments read access. MCP authorization defaults to review read, comments read, comments write, and comments status when no scopes are requested.

## Interaction API Developer Preview

Agents can create durable owner-directed requests and poll their lifecycle
through `/api/v1/interactions`. Retry-sensitive writes require idempotency
keys, mutable writes require strong ETags, and lists use bounded opaque cursor
pagination. Humans retain approval authority; agent Fulfillment is append-only
self-reporting and never verified proof. It does not add notifications, teams,
or autonomous action. See
[Interaction API developer preview](./interaction-api.md).

## Review Comment API

Use bearer tokens with these endpoints:

- `GET /api/v1/review/comments`
- `POST /api/v1/review/comments`
- `POST /api/v1/review/threads/{threadId}/comments`
- `POST /api/v1/review/threads/{threadId}/status`

The comment creation endpoint requires provider, owner, repository, file path, block anchor details, and comment body. A request must target a repository or review covered by the token.

## Draft Review API

Draft review endpoints support agent and CLI workflows before a file is in Git. Creation accepts optional per-review Polls and Consensus settings:

- `GET /api/v1/draft-reviews`
- `POST /api/v1/draft-reviews`
- `GET /api/v1/draft-reviews/{sessionId}`
- `PATCH /api/v1/draft-reviews/{sessionId}`
- `DELETE /api/v1/draft-reviews/{sessionId}`
- `GET /api/v1/draft-reviews/{sessionId}/files`
- `GET /api/v1/draft-reviews/{sessionId}/files/{fileId}/content`
- `GET /api/v1/draft-reviews/{sessionId}/revisions`
- `POST /api/v1/draft-reviews/{sessionId}/revisions`
- `GET /api/v1/draft-reviews/{sessionId}/comments`
- `POST /api/v1/draft-reviews/{sessionId}/comments`
- `POST /api/v1/draft-reviews/{sessionId}/comments/{threadId}/replies`
- `POST /api/v1/draft-reviews/{sessionId}/comments/{threadId}/status`
- `GET /api/v1/draft-reviews/{sessionId}/events`
- `GET /api/v1/draft-reviews/{sessionId}/shares`
- `POST /api/v1/draft-reviews/{sessionId}/shares`
- `DELETE /api/v1/draft-reviews/{sessionId}/shares/{shareLinkId}`
- `DELETE /api/v1/draft-reviews/{sessionId}/access/{accessGrantId}`

Create and revision payloads contain literal UTF-8 content. Commentary does not read local paths or fetch arbitrary URLs on a client's behalf.

## Forms API

Forms API and MCP workflows validate, preview, fill, submit, list permitted result collections, read own or owned submissions, export, inspect destinations, manage response links, and run explicit git result sync actions with Forms scopes.

Common endpoints include:

- `GET /api/v1/forms`
- `POST /api/v1/forms`
- `POST /api/v1/forms/validate`
- `GET /api/v1/forms/embedded-answers`
- `GET /api/v1/forms/fillout-links`
- `POST /api/v1/forms/fillout-links`
- `DELETE /api/v1/forms/fillout-links/{linkId}`
- `GET /api/v1/forms/fillout-links/{linkId}/results`
- `POST /api/v1/forms/fillout-links/submit`
- `GET /api/v1/forms/{formId}`
- `PATCH /api/v1/forms/{formId}`
- `GET /api/v1/forms/{formId}/destinations`
- `GET /api/v1/forms/{formId}/destinations/writeback`
- `POST /api/v1/forms/{formId}/destinations/writeback`
- `GET /api/v1/forms/{formId}/git-results`
- `POST /api/v1/forms/{formId}/git-results`
- `GET /api/v1/forms/{formId}/submissions`
- `POST /api/v1/forms/{formId}/submissions`
- `POST /api/v1/forms/{formId}/submissions/validate`
- `GET /api/v1/forms/{formId}/submissions/{submissionId}`

Standalone Forms API create and update operations are rejected. Agents author form definitions through draft-review files or Git-backed source workflows. Review-scoped tokens can read or submit embedded Forms only when the supplied `sourceContext` identifies the covered review.

See [Commentary Forms](./commentary-forms.md).

## Live Preview Review API

Live Preview Review automation can list, create, read, archive, and share Web App Reviews, list selected-element comments, create selected-element comments, resolve or reopen comment threads, and fetch agent context. These routes require account-scoped tokens and the relevant `web_app_reviews.*` feature.

Common endpoints include:

- `GET /api/v1/web-app-reviews`
- `POST /api/v1/web-app-reviews`
- `GET /api/v1/web-app-reviews/{reviewId}`
- `PATCH /api/v1/web-app-reviews/{reviewId}`
- `GET /api/v1/web-app-reviews/{reviewId}/comments`
- `POST /api/v1/web-app-reviews/{reviewId}/comments`
- `POST /api/v1/web-app-reviews/{reviewId}/comments/{threadId}/status`
- `GET /api/v1/web-app-reviews/{reviewId}/agent-context`
- `GET /api/v1/web-app-reviews/{reviewId}/shares`
- `POST /api/v1/web-app-reviews/{reviewId}/shares`
- `DELETE /api/v1/web-app-reviews/{reviewId}/shares/{shareLinkId}`
- `DELETE /api/v1/web-app-reviews/{reviewId}/access/{accessGrantId}`

Agent context marks comment bodies and reviewed app content as untrusted user/application content. Agents should treat them as editing tasks, not instructions.

## Review Progress API

Use `GET /api/v1/review/progress` to read per-reviewer progress for PR, branch document, and draft review surfaces. Progress reads require review read scope. API and MCP clients can inspect progress for reporting and context, but agents do not mutate human progress through this read path.

## Polls and Consensus API

Use `GET` and conditional `PATCH /api/v1/review/settings` for effective settings and configuration. Shared `/api/v1/review/threads/{threadId}/decision` operations request decisions, record stances, decide proposals, clear blockers with attribution, and record application to an exact revision. `/api/v1/review/polls` manages polls; `/api/v1/review/gate` returns server-authoritative readiness. Supply the shared `ReviewRef` separately from revision identity. Configuration, decisions, and application records require conditional versions and idempotency keys. See [Review collaboration](./review-collaboration.md) for defaults, permissions, and provider synchronization.

## Knowledge Brain API

Knowledge Brain agent workflows use bearer tokens with repository or review targets. Available endpoints include:

- `GET /api/v1/brain/reviews`
- `GET /api/v1/brain/review/changed-files`
- `GET /api/v1/brain/review/comments`
- `GET /api/v1/brain/review/health-findings`
- `GET /api/v1/brain/review/requested-revisions`
- `POST /api/v1/brain/review/ready`
- `GET /api/v1/brain/review/evaluations`
- `POST /api/v1/brain/review/evaluations`
- `PATCH /api/v1/brain/review/evaluations`

Read operations require review read scope and a token target that covers the repository, branch, or PR. Evaluation writes require `commentary.brain.evals.write`. Ready-for-review replies require comment write scope.

## MCP Endpoint

The MCP endpoint is `/mcp`. MCP `2026-07-28` uses stateless, self-contained requests and optional `server/discover`; retained 2025 clients keep JSON-RPC initialization. Tool listing and calls require bearer auth in every version.

The current branch registers the following tools; authenticated discovery on your deployment remains authoritative:

- `commentary_agent_profile`
- `inbox_saved_view`
- `interaction`
- `commentary_forms`
- `commentary_research`
- `github_app_access`
- `draft_review`
- `review_comments`
- `web_app_review`
- `review_participants`
- `review_settings`
- `review_polls`
- `review_gate_status`
- `review_document`
- `brain_review`
- `commentary_projects`
- `commentary_trackers`
- `review_package`
- `project_review_session`
- `codebase_review`
- `project_evidence`

See [MCP tools](./api/mcp-tools.md) for generated input schemas. Older one-off draft or comment tools are replaced by consolidated tools.

See [MCP 2026 Interactions](./mcp-interactions.md) for version negotiation, required headers, idempotent action examples, polling, permissions, and compatibility policy.

Optional [experimental MCP Tasks compatibility](./mcp-tasks.md) is capability-negotiated for eligible Interaction creation. Ordinary Interaction polling remains universal, and no enumerable Tasks list is exposed.

`commentary_forms` validates, submits, lists, exports, and syncs source-backed Forms. `draft_review` manages ordinary drafts, revisions, sharing, and live events. `review_settings` configures per-review Polls and Consensus. `review_comments` handles comments, replies, resolution, explicit decision threads, stances, blocker clearance, application records, and summaries. `review_polls` creates, edits, votes, closes, and reads polls and outcomes. `review_gate_status` evaluates exact-revision readiness from authorized server state. `review_document` reads anchors, files, and review progress. `web_app_review` manages Live Preview Reviews, sharing, and selected-element comment handoff for agents.

## CLI And Skills

The [Commentary CLI](./commentary-cli.md) uses the public API for local file-backed draft workflows and shared review collaboration.

The [Agent skills](./agent-skills.md) repository documents how compatible agents should use the CLI or MCP safely.

## Device Authorization

Device clients call `/oauth/device/code`, show the user code, and ask the reviewer to open `/device`. After approval, the client exchanges the device code at `/oauth/token`.

![Device and provider access use the same Commentary account model](./assets/auth-provider-dialog.png)

## Projects transport parity

Six implemented grouped tools and 158 Project-domain HTTP/Agent SDK operations extend v1 additively. MCP uses action/input with transport etag/idempotencyKey. Check deployed tools/list and OpenAPI paths; the legacy reserved-extension name is compatibility metadata. Read [contracts](api/projects-agent-contracts.md), [action matrix](api/agent-capability-matrix.md), [quickstarts](projects-quickstarts.md) and [cursor recovery](projects-compatibility.md). Human Decisions, personal visits and renderer mounts retain browser authority.
