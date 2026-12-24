---
title: Live Preview Review
description: Set up Commentary Live Preview Reviews and address live web app comments.
slug: build/skills/commentary-live-preview-review
section: build
contentType: guide
published: true
updated: 2026-12-24
appBaselineSha: 17463bd5326b46af7b6c83c2b76f99fb6f406300
---

**Purpose:** Set up Commentary Live Preview Reviews and address live web app comments.

**Use it when:** Use when implementing or reviewing an owned preview app with element-level feedback.

## Install

This skill is included in the [Commentary Review plugin](../plugins/commentary-review.md). Install the bundle for its related workflows, or install this skill on its own. [Copy the installation commands](#installation-options) at the end of this page.

## Invoke

Copy this request into a compatible agent:

```text
Use `commentary-live-preview-review` to add Commentary element feedback to our Vite preview build. Load the published Review SDK only when `VITE_COMMENTARY_REVIEW` is true, set the Commentary parent origin, and explain the required frame policy.
```

**Expected result:** The agent returns the preview-build integration and a connection-check workflow; it does not inject into an unrelated third-party app.

## Workflow

Enable the published Review SDK in preview builds, configure the trusted parent origin, open a Live Preview Review, verify the connection, then read and address element comments.

## Environment and limits

Read the published v0.10.1 [SKILL.md](https://github.com/commentary-dev/commentary-skills/blob/v0.10.1/skills/commentary-live-preview-review/SKILL.md) and its referenced files for the exact transport, scopes, target, and environment settings; those instructions are authoritative for this skill. For transport setup, see [CLI](../cli.md), [MCP](../mcp.md), and [Developer access](../developer-access.md). Never store credentials in the skill folder or send them to a renderer. Do not inject into third-party pages or bypass CSP. Never expose long-lived credentials in the browser. Localhost previews cannot be shared as working targets.

## Installation options

### Install just this skill with npx

With Node.js 22.20 or newer, run the release-pinned command and choose your supported agent and installation scope:

```bash
npx skills add https://github.com/commentary-dev/commentary-skills/tree/v0.10.1/skills/commentary-live-preview-review
```

The installer keeps the complete skill folder, including supporting references. It does not install the plugin’s MCP configuration. For agent selection and setup, see [the installer guide](../plugins.md#npx-skills-installer).

### Install with GitHub CLI

Use GitHub CLI 2.90.0 or newer to install the released skill for GitHub Copilot:

```bash
gh skill install commentary-dev/commentary-skills commentary-live-preview-review@v0.10.1 --agent github-copilot
```

This is a project-local installation. For a cloud agent, review and commit the installed skill files to the target repository so its checkout includes them.

### Install the Commentary Review plugin

In Claude Code:

```text
/plugin marketplace add commentary-dev/commentary-skills
/plugin install commentary-review@commentary-skills
```

In a terminal for GitHub Copilot CLI:

```bash
copilot plugin marketplace add commentary-dev/commentary-skills
copilot plugin install commentary-review@commentary-skills
```

Marketplace installs follow the current repository branch. The [plugin guide](../plugins/commentary-review.md#install-this-plugin) explains the included skills and the pinned v0.10.1 alternative. Microsoft Copilot Cowork supports the [released plugin ZIP](../plugins.md#microsoft-copilot-cowork).

### Manual installation and verification

For manual setup, download the [v0.10.1 source](https://github.com/commentary-dev/commentary-skills/tree/v0.10.1) and copy the complete `skills/commentary-live-preview-review/` folder into your agent’s documented skills directory. Preserve references and metadata rather than copying only `SKILL.md`.

Refresh the agent’s skill list or restart its session, confirm `commentary-live-preview-review` is available, and try the [invocation above](#invoke). Complete the required [CLI](../cli.md), [MCP](../mcp.md), or [Developer access](../developer-access.md) setup separately. If the skill does not appear, check the selected agent and project/user scope; avoid installing a duplicate standalone copy when the plugin already provides it.
