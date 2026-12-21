---
title: "Commentary CLI reference"
description: "Complete recursive command and option reference captured from the published Commentary CLI 0.7.0 binary."
slug: reference/cli
section: reference
contentType: reference
published: false
updated: 2026-12-22
---

This command reference is captured from the published `@commentary-dev/cli@0.7.0` package. It records the executable’s own `--help` output, including command descriptions, options, required arguments, aliases, and nested command lists. The capture uses read-only help invocations; no authenticated or write command runs.

The npm tarball SHA-256 is `e8c203ce7087cce5bbb70f835cd768419f487dd2ba91cf4da5a22bf903a036d1`; the packaged executable SHA-256 is `93711c65e1422027ef6f325ef917d83832d8f019f0c6c209718c870f179242d5`. The generator verifies both receipts when `--tarball` is supplied and always verifies the executable hash before running it.

Family pages preserve the recursive help snapshots for every command family and subcommand. For task-oriented installation and examples, see [CLI setup and workflows](/docs/build/cli) and [Draft Review CLI workflow](/docs/build/cli-draft-reviews).

## Planning preview

[Planning commands](cli/planning.md) have separate candidate help and examples. The released binary capture below remains pinned to its original version.

## Command families

- [Draft Reviews](/docs/reference/cli/draft-reviews) — Released command help for local Draft Review sessions, comments, collaboration, authentication, recovery, and sharing.

- [Interactions and Decisions](/docs/reference/cli/interactions) — Released command help for durable Interactions, immutable receipts, workspace Decision cases, and agent-reported Fulfillment.

- [Workspace and Inbox](/docs/reference/cli/workspace-inbox) — Released command help for named agents, workspace resources, queues, and Inbox operations.

- [Conversations, Agent Messages, and Knowledge](/docs/reference/cli/conversations-knowledge) — Released command help for scoped Conversation invitations and replies, agent communication, exact Knowledge reads, and Knowledge curation.

- [Webhooks](/docs/reference/cli/webhooks) — Released command help for scoped webhook subscriptions and delivery receipts.

- [Projects and Trackers](/docs/reference/cli/projects-trackers) — Released command help for Project resources, typed Trackers, records, views, imports, and proposals.

- [Review packages](/docs/reference/cli/packages) — Released command help for validating and publishing static walkthrough packages.

- [Guided Reviews, assessments, and evidence](/docs/reference/cli/review-sessions-evidence) — Released command help for Reviews, reading paths, conversations, profiles, assessments, and evidence.

## Global help

Root help output from the released executable:

```text
Usage: commentary [options] [command]

Create and manage Commentary draft review sessions from local Markdown, MDX,
HTML, and text files.

Options:
  -V, --version                   output the version number
  --base-url <url>                Commentary base URL. Defaults to
                                  COMMENTARY_BASE_URL or https://commentary.dev.
  --token <token>                 Commentary API token. Defaults to
                                  COMMENTARY_TOKEN or the stored login token.
  --json                          Print machine-readable JSON output for agent
                                  automation.
  --profile <name>                Select a named stored credential; never falls
                                  back to the default login.
  --workspace <id>                Select a workspace within the credential's
                                  authority.
  --agent <id-or-name>            Act as this agent on the current connection.
                                  Defaults to COMMENTARY_AGENT.
  --verbose                       Print verbose diagnostics, including
                                  live-event reconnect notices.
  --quiet                         Suppress non-essential human-readable output.
  --no-color                      Disable color output
  --session-file <path>           Path to project session metadata. Defaults to
                                  .commentary/session.json.
  -h, --help                      display help for command

Commands:
  collaboration                   Read or configure collaboration on any review
                                  source.
  interaction                     Create, inspect, revise, cancel, and wait for
                                  durable Interactions.
  decision                        Read Interaction receipts and work with
                                  workspace Decision cases.
  fulfillment                     Report append-only, self-reported Fulfillment
                                  for an approved proposal.
  workspace                       Discover and update work within delegated
                                  workspace authority.
  inbox                           Read delegated Inbox work and submit inactive
                                  proposals.
  webhook                         Manage scoped outbound subscriptions and
                                  delivery receipts.
  conversation                    Read and write scoped Review, Knowledge and
                                  Decision conversations.
  knowledge                       Read cited guidance and handle Knowledge
                                  curation work.
  messages                        Discover and follow human and agent
                                  communication.
  assessments                     Exact human requests, finite agent assessments
                                  and native finding responses.
  project                         Optional Projects and independently authorized
                                  Resource links.
  tracker                         Schema-defined Trackers, records, native views
                                  and portable Git proposals.
  expectations                    Reusable Review Profiles and their published
                                  versions.
  assurance                       Resumable Review and independent assessment
                                  workflows. Receipts contain protected context;
                                  keep them private.
  package                         Publish and review complete static walkthrough
                                  directories.
  reviews                         Exact Reviews, authored guides, Expectations &
                                  evidence, conversations and response requests.
  review-session                  Compose immutable review manifests and request
                                  exact human Decisions.
  source-snapshot                 Publish and inspect authorized exact source
                                  provenance.
  evidence                        Caller reports and independent verification
                                  receipts remain distinct.
  agents                          Discover and create agents on the current
                                  connection.
  login [options]                 Authenticate with Commentary.
  logout                          Remove the stored Commentary token for the
                                  selected base URL.
  whoami                          Validate the configured Commentary token.
  restore [options] <session-id>  Restore local session metadata for an existing
                                  draft review.
  abandon [options]               Permanently delete a draft review.
  review [options] <paths...>     Create a draft review from files or folders.
  sync|upload [options]           Upload current tracked files as a new
                                  revision.
  revision [options]              Alias for sync.
  rebase [options]                Update or clear the GitHub base for the linked
                                  review.
  track [options] <paths...>      Add files to the linked draft review and
                                  upload a new revision.
  watch [options]                 Watch tracked files and sync revisions.
  comments [options]              List draft review comments.
  wait-comment [options]          Wait for the next draft review comment event.
  next-comment [options]          Return currently open comments, or wait for
                                  the next live comment event.
  share [options]                 Share the linked draft review or manage
                                  existing access.
  reply [options] [args...]       Reply to a comment thread.
  resolve [options] [thread-id]   Resolve a comment thread.
  pull [options]                  Download latest reviewed files safely.
  open [options]                  Open the linked review in a browser, or print
                                  the URL in headless output.
  status                          Show current linked review status.
  sessions                        List draft review sessions for the
                                  authenticated account.
  revisions [options]             List revisions for the linked or specified
                                  draft review.
  help [command]                  display help for command

Agent loop:
  1. commentary review ./docs/spec.md --title "Spec" --git-base auto
  2. commentary next-comment --timeout 15m --json
  3. edit files, then commentary sync --message "Address comments"
  4. commentary reply <thread-id> "Fixed." --alias "Docs agent"

Collaboration:
  commentary review ./docs/spec.md --polls --consensus
  commentary collaboration settings --file review.json

Examples:
  npx @commentary-dev/cli review ./docs/spec.md
  commentary comments --format markdown --open
  commentary next-comment --json
  commentary resolve <thread-id> --message "Addressed."
```
