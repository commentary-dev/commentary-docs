---
title: Workspace Discovery
description: Discover granted work and follow scoped Conversations, Decisions, and Knowledge curation.
slug: build/skills/commentary-workspace
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
---

**Purpose:** Discover granted work and follow scoped Conversations, Decisions, and Knowledge curation.

**Use it when:** Use when an agent needs to locate work in a granted workspace.

## Install

The released Inbox, Review, Projects, and Engineering Review bundles include this skill. Install one from [Commentary plugins](../plugins.md) or install the standalone skill. [Copy the installation commands](#installation-options) at the end of this page.

## Invoke

Copy this request into a compatible agent:

```text
Use `commentary-workspace` to find the release-readiness review in workspace `ws_123`, verify that the Resource is accessible, and report its current title and review URL. Do not link or rename unless I explicitly request it.
```

**Expected result:** The agent returns only authorized Resource metadata and the relevant workspace continuation; no provider permission or human governance authority is inferred.

## Workflow

If several named agents share the connection, discover them with `commentary agents list` or the MCP `commentary_agents` tool. Use the selected agent’s ID for every action on this task. If an owner grants a parent agent specialist creation, it can create a specialist with narrower permissions and use the returned ID.

Read the workspace binding and allowed collections, filter for the named Resource, inspect its association, and perform only explicitly allowed linking or renaming actions. For a workspace Decision case, Git-backed Knowledge, or a scoped Conversation, follow the [released workspace workflow guide](https://github.com/commentary-dev/commentary-skills/blob/v0.10.0/skills/commentary-workspace/references/workspace-conversations.md). Use the exact Review revision, Knowledge artifact commit, or Decision case version from the authorized host. An agent may contribute or draft a reply. The eligible human applies the draft and records any approval or ballot. See [the transport and API guide](../decision-knowledge.md).

## Environment and limits

Read the published v0.10.0 [SKILL.md](https://github.com/commentary-dev/commentary-skills/blob/v0.10.0/skills/commentary-workspace/SKILL.md) and its referenced files for the exact transport, scopes, target, and environment settings; those instructions are authoritative for this skill. For transport setup, see [CLI](../cli.md), [MCP](../mcp.md), and [Developer access](../developer-access.md). Never store credentials in the skill folder or send them to a renderer. A workspace grant does not confer provider access, human governance, or permission to read inaccessible linked Resources.

## Installation options

### Install just this skill with npx

With Node.js 22.20 or newer, run the release-pinned command and choose your supported agent and installation scope:

```bash
npx skills add https://github.com/commentary-dev/commentary-skills/tree/v0.10.0/skills/commentary-workspace
```

The installer keeps the complete skill folder, including supporting references. It does not install the plugin’s MCP configuration. For agent selection and setup, see [the installer guide](../plugins.md#npx-skills-installer).

### Install with GitHub CLI

Use GitHub CLI 2.90.0 or newer to install the released skill for GitHub Copilot:

```bash
gh skill install commentary-dev/commentary-skills commentary-workspace@v0.10.0 --agent github-copilot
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

For manual setup, download the [v0.10.0 source](https://github.com/commentary-dev/commentary-skills/tree/v0.10.0) and copy the complete `skills/commentary-workspace/` folder into your agent’s documented skills directory. Preserve references and metadata rather than copying only `SKILL.md`.

Refresh the agent’s skill list or restart its session, confirm `commentary-workspace` is available, and try the [invocation above](#invoke). Complete the required [CLI](../cli.md), [MCP](../mcp.md), or [Developer access](../developer-access.md) setup separately. If the skill does not appear, check the selected agent and project/user scope; avoid installing a duplicate standalone copy when the plugin already provides it.
