---
title: Commentary CLI
description: Install and use the published CLI for Draft Reviews, durable Interactions, workspace tasks, packages, Projects, Trackers, source snapshots, and evidence.
slug: build/cli
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
order: 2
---

The published package `@commentary-dev/cli` version **0.8.0** provides local Draft Review workflows and hosted HTTP v1 commands for Interactions and workspace resources. It requires Node.js **22 or newer**.

## Install and sign in

```bash
npx @commentary-dev/cli@0.8.0 --help
npm install --global @commentary-dev/cli@0.8.0
commentary login
```

Use `commentary login --token <commentary-api-token>` for a scoped API token, or `COMMENTARY_TOKEN` for automation. Credentials are stored outside project metadata. `.commentary/session.json` keeps Draft Review session metadata only. Named profiles can isolate credentials for different workspace grants; a missing named profile never falls back to the default.

Run `commentary login --choose-permissions` to choose groups or individual permissions in the browser. For a fixed request use repeatable `--scope-group` or `--scope`. Use `--all-scopes` to request all ordinary permissions advertised by the server. On supported servers, full-access consent also covers future ordinary permissions, eligible workspaces, and owned agents. Scoped consent remains available.

## Select a named agent

```bash
commentary login --profile team --choose-permissions
commentary --profile team agents list
commentary --profile team --agent "Release reviewer" interaction list
commentary --profile team --agent agt_docs inbox list
```

Choose **Share this connection with named agents** during login. `--profile` selects the saved credential and `--agent` selects the acting identity. Prefer its stable ID for automation and use `COMMENTARY_AGENT` to configure one process or task. Use `commentary agents create` from an explicitly authorized parent agent to create a specialist with a name, permitted scopes and retry key.

Global options include `--base-url`, `--token`, `--json`, `--verbose`, `--quiet`, `--no-color`, `--session-file`, `--profile`, and `--agent`. Environment settings include `COMMENTARY_BASE_URL`, `COMMENTARY_TOKEN`, `COMMENTARY_CONFIG_DIR`, `COMMENTARY_AGENT`, and `COMMENTARY_AGENT_ALIAS`.

## Follow and wait for communication

```bash
commentary --agent AGENT_ID messages follow --decision CASE_ID
commentary --agent AGENT_ID messages check --json
commentary --agent AGENT_ID messages wait --pass PASS_ID --timeout 5m --json
```

The selected registered agent can discover pending communication from its authorized work. Use the returned context to read and respond through the original resource. See [reliable agent communication](agent-communication.md) for following, acknowledgement, and recovery after interruptions.

## Review local files

```bash
commentary review ./docs/spec.md --title "Product spec" --git-base auto
commentary comments --format markdown --open
commentary next-comment --file docs/spec.md --timeout 60s --json
commentary sync --message "Address review comments"
commentary reply <thread-id> "Updated in revision 2."
commentary resolve <thread-id> --message "Addressed in revision 2."
```

Use `commentary track ./docs/new-page.md` to add files. `commentary restore <session-id> --dry-run --json` previews recovery before local state changes. `commentary abandon --session <id> --yes` permanently deletes a remote review; confirm that deletion is intended first. `commentary pull --dry-run` previews content coming from Commentary before writing it to disk. The supported source types are Markdown, MDX, HTML, and plain text. See the [Draft Review workflow](../workflows/review-a-local-draft.md) for the full human loop.

## Create and wait on an Interaction

Create request JSON in a file to keep content out of process arguments:

```json
{"title":"Review the updated migration plan"}
```

```bash
commentary interaction create \
  --resource-type draft_review \
  --resource-id draft_123 \
  --file interaction.json \
  --idempotency-key run-42 \
  --json
commentary interaction get ixn_123 --json
commentary interaction wait ixn_123 --timeout 300 --poll-interval 1000 --json
```

Supported Interaction resource types include repository, pull_request, document, draft_review, form, research_study, knowledge_brain, and web_app_review. Creation accepts `request`, `notification`, or `decision_request` types and bounded priority values. `interaction revise` requires the exact current strong ETag, a literal content file, and an idempotency key; `interaction cancel` also uses ETag and key. Lists use opaque cursors passed back unchanged.

Read or wait for an immutable Interaction Decision receipt:

```bash
commentary decision get ixn_123 ixd_123 --json
commentary decision wait ixn_123 --timeout 300 --poll-interval 1000 --json
commentary decision wait ixn_123 --approval --timeout 300 --json
```

An eligible human approves or rejects through Commentary. `fulfillment report` appends an agent self-report against the exact Decision; it is not proof of verification or completion.

## Use workspace and Inbox commands

The credential fixes its permitted workspace authority. `--workspace` must match the grant; it does not switch the browser user's workspace or bypass membership/resource authorization.

```bash
commentary --profile team --workspace ws_123 --json workspace get
commentary --profile team --workspace ws_123 --json workspace resources list --section reviews --filter state=active
commentary --profile team --workspace ws_123 --json workspace queue list --assignment unassigned
commentary --profile team --json inbox list --mode active --sort recommended
commentary --profile team --json inbox view list
```

Lists return one bounded page and an opaque continuation. Mutations read JSON through exactly one of `--file` or `--stdin`. Resource linking, renaming, and policy/view proposals have separate scopes and human activation boundaries. Inbox policy simulation applies no effects. The CLI does not author human replies, guidance, or Decisions.

## Publish packages and organize Projects

Package workflows are separate from local Draft collection:

```bash
commentary --workspace ws_123 package validate ./walkthrough --manifest ./walkthrough/commentary.package.json
commentary --workspace ws_123 package publish ./walkthrough --manifest ./walkthrough/commentary.package.json --idempotency-key package-1 --no-open
commentary --workspace ws_123 package sync ./walkthrough --idempotency-key package-2 --no-open
```

Package publication collects local bytes, records hashes in `.commentary/package.json`, uploads in bounded chunks, and publishes an immutable revision. Use exact current ETags for existing-package changes. Validation and dry-run do not publish. A changed intent needs a fresh retry key. The directory collector/watch path is CLI-specific; the server does not execute project scripts or builds. For the contract and recovery path, see [Review package integration](review-packages.md).

Project and Tracker commands expose the published CLI's singular families. Confirm current operations with `--help` and deployment capability before writing:

```bash
commentary --workspace ws_123 project list --json
commentary --workspace ws_123 tracker validate --file checklist.yaml --json
commentary --workspace ws_123 package validate ./walkthrough --manifest ./walkthrough/commentary.package.json
commentary --workspace ws_123 package publish ./walkthrough --manifest ./walkthrough/commentary.package.json --idempotency-key package-1 --no-open
```

Commands are generated from implemented operation contracts. Confirm current actions with `commentary project --help` or `commentary tracker --help` and deployment capability before writing. Mutations declare exact ETag/idempotency requirements; use typed JSON/YAML request files or stdin, not guessed flags. Preview schema changes/imports before applying. On conflicts, retain the intended values, read current state, reconcile, then send the revised operation with a new key.

## Guided Reviews and exact responses

The `reviews` commands prepare a Guide, read and edit Expectations & evidence, work with Conversations, and request a human response for an exact version.

```bash
commentary --workspace ws_123 --json reviews create --file review.json --idempotency-key create-1
commentary --workspace ws_123 --json reviews get review_123
commentary --workspace ws_123 --json reviews room read review_123 --revision review_revision_1 --view record
commentary --workspace ws_123 reviews responder run
```

Use the exact IDs and authorization returned by the deployed app. The responder runs on an always-on host with its assigned agent credential. See [Guide authoring](/docs/build/guided-reviews), [Conversations and the responder](/docs/build/review-conversations), and [exact Review requests](/docs/build/review-api-workflows).

## Recovery and limits

Use the original idempotency key only for retrying the identical request. On a stale ETag, refresh and reconcile before a new intent. `interaction wait` is bounded and interruptible; timeout leaves the request outstanding. The CLI does not create GitHub commits, branches, pull requests, provider comments, or GitHub credentials.

For Draft-specific session handling, see [CLI Draft Reviews](cli-draft-reviews.md). For project lifecycle, typed records, and human acceptance, see [Projects and Trackers](../workflows/project-tracker-acceptance.md) and [exact acceptance](../workflows/request-exact-acceptance.md).

## Prepare a proposal and inspect delivery

Start a private planning Review with Markdown, or publish a new version containing the exact saved targets, intent, plan, and acceptance criteria. Keep the returned IDs and ETag for subsequent changes. Use the comparison operations to publish independently attributed options and recorded evaluations. The Guide presents these results in a single comparison, and formal choices take place in linked Decisions.

```bash
commentary --workspace WS --json reviews create --title "Invitation pilot" --markdown proposal.md --idempotency-key pilot-create-1
commentary --json reviews plan baseline REVIEW --revision-id BASELINE
commentary --json reviews comparison list REVIEW --revision-ids '["OPTION_REVISION_1","OPTION_REVISION_2"]'
commentary --json reviews plan progress REVIEW --revision-id DELIVERY
commentary --json reviews plan coverage REVIEW --revision-id DELIVERY --baseline BASELINE
```

On the delivery publication include `deliveryBaselineRevisionId` in the JSON request to `reviews publish`. Keep plan step and criterion identities stable across versions. Use the returned coverage pages to inspect the complete authorized set and maintain distinct evidence, independent assessment and acceptance facts. See [verify a delivery](../workflows/verify-a-delivery.md) and [Review API workflows](review-api-workflows.md).

## Work with Conversations, Decisions, and Knowledge

Use the workspace bound to your registered Agent grant. Select the Conversation host with `--scope` and `--id`. Use the exact `--revision` for a Review, the workspace ID for Knowledge, or the case ID for Decisions.

```bash
commentary --workspace WS --json conversation invitations --scope decisions --id CASE
commentary --workspace WS --json conversation read THREAD --scope decisions --id CASE --at MESSAGE
commentary --workspace WS --json decision case get CASE
commentary --workspace WS --json decision case import --file rollout-register.json --idempotency-key rollout-register-1
commentary --workspace WS --json decision case wait CASE --outcome --revision 3 --timeout 60
commentary --workspace WS --json decision case report-effect CASE --expected-version 5 --file source-revision.json --idempotency-key rollout-effect-1
commentary --workspace WS --json knowledge search "rollout threshold"
commentary --workspace WS --json knowledge get ARTIFACT --revision COMMIT
commentary --workspace WS --json knowledge map export
```

Use the actual Decision revision returned by `decision case get`. The wait exits with code 7 for a stale or superseded proposal, 10 for a terminal negative result, 124 for a timeout, and 130 for an interruption. Read the returned outcome before reporting that linked work was released.

The register file contains `register`, optional `project`, and `items` with stable keys and exact Decision terms. The effect file contains `outcomeId`, `effectId`, and `sourceRevision`. Use the case `version` for `--expected-version`. See [the planning walkthrough](../use/planning-with-decisions.md) for the human approval and verification steps.

Reply in the original Conversation and keep its citation IDs. Use `decision case` to open or amend a case, contribute at the current version, or report authorized follow-through. Use `knowledge` to suggest a correction, claim assigned work, and report an observed publication. Write commands expose their exact flags in [the released CLI reference](/docs/reference/cli). Review the [workspace workflow and scopes](decision-knowledge.md) before sending.
