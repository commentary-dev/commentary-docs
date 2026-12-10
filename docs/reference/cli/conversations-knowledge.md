---
title: "CLI: Conversations and Knowledge"
description: "Released command help for scoped Conversation invitations and replies, exact Knowledge reads, and Knowledge curation."
slug: reference/cli/conversations-knowledge
section: reference
contentType: reference
published: true
appBaselineSha: f731ef4ae0e4fb5cdf3b622869879640d4b1c773
updated: 2026-12-10
---

Released command help for scoped Conversation invitations and replies, exact Knowledge reads, and Knowledge curation.

Every block is the exact output of the released `commentary <command> --help` invocation. Use these snapshots to confirm command paths and accepted flags; use the [task-oriented CLI guide](/docs/build/cli) for workflows and request semantics.

## `commentary conversation --help`

```text
Usage: commentary conversation [options] [command]

Read and write scoped Review, Knowledge and Decision conversations.

Options:
  -h, --help                   display help for command

Commands:
  list [options]               List authorized threads.
  invitations [options]        Read invitations for the registered agent.
  read [options] <thread-id>   Read one conversation thread.
  start [options]              Start a shared thread.
  reply [options] <thread-id>  Reply or return a structured draft.
  help [command]               display help for command
```

### `commentary conversation invitations --help`

```text
Usage: commentary conversation invitations [options]

Read invitations for the registered agent.

Options:
  --correlation-id <id>  Request correlation id.
  --scope <host>         Conversation host. (choices: "review", "knowledge",
                         "decisions")
  --id <id>              Review ID, Knowledge workspace ID, or Decision case ID.
  --revision <id>        Required exact Review revision.
  --audience <audience>  Select the Review room audience. (choices: "public",
                         "private")
  --after <cursor>       Continue from the previous response.
  -h, --help             display help for command
```

### `commentary conversation list --help`

```text
Usage: commentary conversation list [options]

List authorized threads.

Options:
  --correlation-id <id>  Request correlation id.
  --scope <host>         Conversation host. (choices: "review", "knowledge",
                         "decisions")
  --id <id>              Review ID, Knowledge workspace ID, or Decision case ID.
  --revision <id>        Required exact Review revision.
  --audience <audience>  Select the Review room audience. (choices: "public",
                         "private")
  --after <cursor>       Continue from the previous response.
  -h, --help             display help for command
```

### `commentary conversation read --help`

```text
Usage: commentary conversation read [options] <thread-id>

Read one conversation thread.

Options:
  --correlation-id <id>  Request correlation id.
  --scope <host>         Conversation host. (choices: "review", "knowledge",
                         "decisions")
  --id <id>              Review ID, Knowledge workspace ID, or Decision case ID.
  --revision <id>        Required exact Review revision.
  --audience <audience>  Select the Review room audience. (choices: "public",
                         "private")
  --after <cursor>       Continue from the previous response.
  --before <cursor>      Read an older page.
  --at <message-id>      Read around the triggering message.
  -h, --help             display help for command
```

### `commentary conversation reply --help`

```text
Usage: commentary conversation reply [options] <thread-id>

Reply or return a structured draft.

Options:
  --correlation-id <id>    Request correlation id.
  --idempotency-key <key>  Reuse for an identical retry.
  --file <path>            Read the JSON payload from a file.
  --stdin                  Read the JSON payload from standard input.
  --scope <host>           Conversation host. (choices: "review", "knowledge",
                           "decisions")
  --id <id>                Review ID, Knowledge workspace ID, or Decision case
                           ID.
  --revision <id>          Required exact Review revision.
  -h, --help               display help for command
```

### `commentary conversation start --help`

```text
Usage: commentary conversation start [options]

Start a shared thread.

Options:
  --correlation-id <id>    Request correlation id.
  --idempotency-key <key>  Reuse for an identical retry.
  --file <path>            Read the JSON payload from a file.
  --stdin                  Read the JSON payload from standard input.
  --scope <host>           Conversation host. (choices: "review", "knowledge",
                           "decisions")
  --id <id>                Review ID, Knowledge workspace ID, or Decision case
                           ID.
  --revision <id>          Required exact Review revision.
  -h, --help               display help for command
```

## `commentary knowledge --help`

```text
Usage: commentary knowledge [options] [command]

Read cited guidance and handle Knowledge curation work.

Options:
  -h, --help                        display help for command

Commands:
  search [options] <query>          Find authorized guidance by title, path or
                                    source metadata.
  get [options] <artifact-id>       Read an artifact at an exact Git revision.
  map
  suggestion
  claim [options]                   Claim approved Knowledge work assigned to
                                    this agent.
  suggest [options] <artifact-id>   Suggest a change against an exact artifact
                                    revision.
  report [options] <suggestion-id>  Report a result using the assignment lease
                                    in the JSON payload.
  help [command]                    display help for command
```

### `commentary knowledge claim --help`

```text
Usage: commentary knowledge claim [options]

Claim approved Knowledge work assigned to this agent.

Options:
  --correlation-id <id>    Request correlation id.
  --idempotency-key <key>  Reuse for an identical retry.
  -h, --help               display help for command
```

### `commentary knowledge get --help`

```text
Usage: commentary knowledge get [options] <artifact-id>

Read an artifact at an exact Git revision.

Options:
  --correlation-id <id>  Request correlation id.
  --revision <commit>    Exact Git commit.
  -h, --help             display help for command
```

### `commentary knowledge map --help`

```text
Usage: commentary knowledge map [options] [command]

Options:
  -h, --help        display help for command

Commands:
  export [options]  Return the authorized relationship map as JSON.
  help [command]    display help for command
```

#### `commentary knowledge map export --help`

```text
Usage: commentary knowledge map export [options]

Return the authorized relationship map as JSON.

Options:
  --correlation-id <id>  Request correlation id.
  --search <query>       Filter title, path or source metadata.
  --project <id>         Filter by Project.
  -h, --help             display help for command
```

### `commentary knowledge report --help`

```text
Usage: commentary knowledge report [options] <suggestion-id>

Report a result using the assignment lease in the JSON payload.

Options:
  --correlation-id <id>        Request correlation id.
  --idempotency-key <key>      Reuse for an identical retry.
  --file <path>                Read the JSON payload from a file.
  --stdin                      Read the JSON payload from standard input.
  --expected-version <number>  Current assignment version.
  -h, --help                   display help for command
```

### `commentary knowledge search --help`

```text
Usage: commentary knowledge search [options] <query>

Find authorized guidance by title, path or source metadata.

Options:
  --correlation-id <id>  Request correlation id.
  --project <id>         Filter by Project.
  -h, --help             display help for command
```

### `commentary knowledge suggest --help`

```text
Usage: commentary knowledge suggest [options] <artifact-id>

Suggest a change against an exact artifact revision.

Options:
  --correlation-id <id>    Request correlation id.
  --idempotency-key <key>  Reuse for an identical retry.
  --file <path>            Read the JSON payload from a file.
  --stdin                  Read the JSON payload from standard input.
  --revision <commit>      Exact source revision for the suggestion.
  -h, --help               display help for command
```

### `commentary knowledge suggestion --help`

```text
Usage: commentary knowledge suggestion [options] [command]

Options:
  -h, --help                     display help for command

Commands:
  get [options] <suggestion-id>  Read an authorized suggestion and its history.
  help [command]                 display help for command
```

#### `commentary knowledge suggestion get --help`

```text
Usage: commentary knowledge suggestion get [options] <suggestion-id>

Read an authorized suggestion and its history.

Options:
  --correlation-id <id>  Request correlation id.
  -h, --help             display help for command
```
