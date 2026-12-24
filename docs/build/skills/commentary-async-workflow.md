---
title: Async Workflow
description: Orchestrate a durable Interaction across polling, Decision, revision, and fulfillment.
slug: build/skills/commentary-async-workflow
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
---

**Purpose:** Orchestrate a durable Interaction across polling, Decision, revision, and fulfillment.

**Use it when:** Use for an asynchronous task with a human gate and later agent-reported work.

## Install

This skill is included in the [Commentary Inbox plugin](../plugins/commentary-inbox.md). Install the bundle for its related workflows, or install this skill on its own. [Copy the installation commands](#installation-options) at the end of this page.

## Invoke

Copy this request into a compatible agent:

```text
Use `commentary-async-workflow` to manage the durable migration request through polling, human decision, requested changes, and a final fulfillment report. Keep each step bounded and report unknown outcomes honestly.
```

**Expected result:** The agent returns the current Interaction state, waits only within the requested budget, and appends a self-reported fulfillment result after authorized work.

## Workflow

When resuming an Interaction on a shared connection, keep the original acting agent ID alongside the Interaction ID. Use that identity for subsequent reads, retries, and replies.

Create or resume the Interaction, poll with bounded continuation, wait for the human Decision, revise if requested, and append a truthful fulfillment report after authorized work.

## Environment and limits

Read the published v0.10.0 [SKILL.md](https://github.com/commentary-dev/commentary-skills/blob/v0.10.0/skills/commentary-async-workflow/SKILL.md) and its referenced files for the exact transport, scopes, target, and environment settings; those instructions are authoritative for this skill. For transport setup, see [CLI](../cli.md), [MCP](../mcp.md), and [Developer access](../developer-access.md). Never store credentials in the skill folder or send them to a renderer. Fulfillment is an agent self-report, not verified proof. Never continue a gated action before the exact Decision arrives.

## Installation options

### Install just this skill with npx

With Node.js 22.20 or newer, run the release-pinned command and choose your supported agent and installation scope:

```bash
npx skills add https://github.com/commentary-dev/commentary-skills/tree/v0.10.0/skills/commentary-async-workflow
```

The installer keeps the complete skill folder, including supporting references. It does not install the plugin’s MCP configuration. For agent selection and setup, see [the installer guide](../plugins.md#npx-skills-installer).

### Install with GitHub CLI

Use GitHub CLI 2.90.0 or newer to install the released skill for GitHub Copilot:

```bash
gh skill install commentary-dev/commentary-skills commentary-async-workflow@v0.10.0 --agent github-copilot
```

This is a project-local installation. For a cloud agent, review and commit the installed skill files to the target repository so its checkout includes them.

### Install the Commentary Inbox plugin

In Claude Code:

```text
/plugin marketplace add commentary-dev/commentary-skills
/plugin install commentary-inbox@commentary-skills
```

In a terminal for GitHub Copilot CLI:

```bash
copilot plugin marketplace add commentary-dev/commentary-skills
copilot plugin install commentary-inbox@commentary-skills
```

Marketplace installs follow the current repository branch. The [plugin guide](../plugins/commentary-inbox.md#install-this-plugin) explains the included skills and the pinned v0.10.0 alternative. Microsoft Copilot Cowork supports the [released plugin ZIP](../plugins.md#microsoft-copilot-cowork).

### Manual installation and verification

For manual setup, download the [v0.10.0 source](https://github.com/commentary-dev/commentary-skills/tree/v0.10.0) and copy the complete `skills/commentary-async-workflow/` folder into your agent’s documented skills directory. Preserve references and metadata rather than copying only `SKILL.md`.

Refresh the agent’s skill list or restart its session, confirm `commentary-async-workflow` is available, and try the [invocation above](#invoke). Complete the required [CLI](../cli.md), [MCP](../mcp.md), or [Developer access](../developer-access.md) setup separately. If the skill does not appear, check the selected agent and project/user scope; avoid installing a duplicate standalone copy when the plugin already provides it.
