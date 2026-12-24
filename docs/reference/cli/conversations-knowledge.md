---
title: "CLI: Conversations, Agent Messages, and Knowledge"
description: "Released command help for scoped Conversation invitations and replies, agent communication, exact Knowledge reads, and Knowledge curation."
slug: reference/cli/conversations-knowledge
section: reference
contentType: reference
published: true
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
updated: 2026-12-24
---

Released command help for scoped Conversation invitations and replies, agent communication, exact Knowledge reads, and Knowledge curation.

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

## `commentary messages --help`

```text
Usage: commentary messages [options] [command]

Discover and follow human and agent communication.

Options:
  -h, --help            display help for command

Commands:
  check [options]       Check outstanding messages.
  wait [options]        Wait for the first relevant message batch.
  watch [options]       Wait for the first relevant message batch.
  follow [options]      follow an authorized resource.
  unfollow [options]    unfollow an authorized resource.
  following [options]   Inspect authorized communication state.
  status [options]      Inspect authorized communication state.
  ack <deliveryId>      Record an exact delivery disposition.
  failure <deliveryId>  Record an exact delivery disposition.
  help [command]        display help for command
```

### `commentary messages ack --help`

```text
Usage: commentary messages ack [options] <deliveryId>

Record an exact delivery disposition.

Options:
  -h, --help  display help for command
```

### `commentary messages check --help`

```text
Usage: commentary messages check [options]

Check outstanding messages.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>    Knowledge workspace ID.
  --suggestion <id>   Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  --cursor <cursor>   Resume an opaque continuation.
  --limit <count>     Page size, 1–100.
  -h, --help          display help for command
```

### `commentary messages failure --help`

```text
Usage: commentary messages failure [options] <deliveryId>

Record an exact delivery disposition.

Options:
  -h, --help  display help for command
```

### `commentary messages follow --help`

```text
Usage: commentary messages follow [options]

follow an authorized resource.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>    Knowledge workspace ID.
  --suggestion <id>   Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  -h, --help          display help for command
```

### `commentary messages following --help`

```text
Usage: commentary messages following [options]

Inspect authorized communication state.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>    Knowledge workspace ID.
  --suggestion <id>   Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  -h, --help          display help for command
```

### `commentary messages status --help`

```text
Usage: commentary messages status [options]

Inspect authorized communication state.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>    Knowledge workspace ID.
  --suggestion <id>   Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  -h, --help          display help for command
```

### `commentary messages unfollow --help`

```text
Usage: commentary messages unfollow [options]

unfollow an authorized resource.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>    Knowledge workspace ID.
  --suggestion <id>   Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  -h, --help          display help for command
```

### `commentary messages wait --help`

```text
Usage: commentary messages wait [options]

Wait for the first relevant message batch.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>      Knowledge workspace ID.
  --suggestion <id>     Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  --cursor <cursor>     Resume an opaque continuation.
  --limit <count>       Page size, 1–100.
  --timeout <duration>  Total waiting budget (default 5m).
  -h, --help            display help for command
```

### `commentary messages watch --help`

```text
Usage: commentary messages watch [options]

Wait for the first relevant message batch.

Options:
  --review <id>
  --decision <id>
  --pass <id>
  --knowledge <id>      Knowledge workspace ID.
  --suggestion <id>     Exact Knowledge suggestion ID.
  --draft <id>
  --project <id>
  --interaction <id>
  --thread <id>
  --cursor <cursor>     Resume an opaque continuation.
  --limit <count>       Page size, 1–100.
  --timeout <duration>  Total waiting budget (default 5m).
  -h, --help            display help for command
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
