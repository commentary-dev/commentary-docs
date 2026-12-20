---
title: Walk through a Review
description: Follow an agent-authored change from the rendered work through evidence, correction, and exact human approval.
slug: workflows/review-and-decide
section: workflows
contentType: tutorial
published: true
updated: 2026-12-13
appBaselineSha: 94e51feebfd018a10906b904c0c3ed190c18e9a7
order: 2
---

You’re reviewing an agent’s rollout plan for retrying permission requests. Support needs to know what happens when a retry is rejected and who owns escalation. Follow the [review-loop sample](https://commentary.dev/demo/review-loop) without signing in, then repeat the workflow on an artifact you can share. The public examples illustrate the workflow. They do not send requests or record live approvals.

## 1. Start with the work

Open the sample and read the review brief. Identify the requested outcome and the part of the work you need to inspect. In your Workspace, use **Reviews → Open review** with a pull request, branch document, draft, or opted-in Live Preview. A native PR or Draft link opens the reader for that artifact. An addressed Review request can take you straight to a Guide or section.

If someone asks a focused question in [Inbox](../use/inbox.md), answer there when the offered context is sufficient. Open its Review when you need to read the source, compare revisions, or check support.

## 2. Follow the Guide and check the evidence

In the sample, choose **Find expectations**, then **Read the Guide**. Open `src/retry.ts` in Raw and `preview.html` in Preview. Under **Inspect evidence and respond**, open the supplied test report and read what the test observed. The [stakeholder sample](https://commentary.dev/demo/stakeholder-review) shows why Product and Security may start in different sections of the same Review.

On your own Review, use **Review actions → Prepare review** to open the shared review workspace. Read **Guide** for the walkthrough, **Expectations & evidence** for the full set of requirements and proof, and **Source review** for the original material. Open a cited passage, inspect it in the reader, then use the return link to resume where you started.

For this example, the supplied report describes a test of the denied path. The escalation chart is still missing. Check the evidence origin and exact revision before relying on a supplied report, a reviewer’s check, or a provider observation.

![The sample labels the test report as reported and shows the reviewer asking for an escalation chart](../assets/review-tour-evidence.png)

## 3. Ask for a specific correction

Use an anchored comment for feedback on a passage or line. Use **Conversations** for a shared discussion with source and criterion citations. If an assigned agent is available, ask it to explain the missing evidence or propose a correction. Its reply stays in the conversation. For a formal answer from a person, use **Request review** and state what you need from them.

In the sample, the Support reviewer asks for an escalation chart that routes rejected retries to the on-call lead. When the author updates the material, reopen the request and verify the new source and evidence before closing the loop.

## 4. Record the human response

In the sample, choose **Read the correction** and find the new escalation chart in revision 2. Then reopen the original discussion on revision 1. The sample ends with human acceptance still outstanding. In your own Review, ask the eligible person for feedback or [exact approval](request-exact-acceptance.md). From the Review or Inbox request, they inspect the offered action and target version, then respond. The record shows who responded and what they approved. A request for clarification can keep the decision open.

If a separate choice needs alternatives, a ballot, or work that depends on its outcome, [open a workspace Decision](make-a-workspace-decision.md). If a release needs several supporting Review approvals, [create a Final Review](../use/final-reviews.md).

## You’re done when

The next human or agent can open the original passage, see the exact evidence and outcome, and tell whether to revise or continue. If a required source is inaccessible, ask its owner for access. If the material changes, check whether the response still applies and request a new one for changed scope.

Next, [build a Guide for your own work](build-a-review-guide.md) or [reuse expectations with a Profile](set-up-a-review-profile.md).
