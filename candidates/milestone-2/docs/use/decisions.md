---
title: Workspace Decisions
description: Open an exact decision, compare alternatives, record a human outcome, and follow the work it governs.
slug: use/decisions
section: use
contentType: guide
published: false
updated: 2026-12-22
order: 13
---

Open **Workspace → Work → Decisions** to find questions that need a recorded outcome. Use the queue to find cases that need your input or are blocking work. Open a case to see its current terms, prerequisites, participants, and related work. Check that you are in the intended workspace before opening a decision.

Start with [Make a workspace Decision](../workflows/make-a-workspace-decision.md) for a single decision from draft to outcome. Follow [Plan a rollout from a Review Guide](planning-with-decisions.md) to capture several linked Decisions, discuss them in the same conversation, and verify that the final plan reflects the approved wording.

For [planning Decisions](planning-with-decisions.md), check the exact publication before voting. Agreement to build a design and acceptance of the delivered version are separate human actions.

## Draft and open a case

1. Choose **New decision**. Start with **Approve a proposal**, **Choose between alternatives**, **Find a solution**, or **Raise an objection**.
2. In a Review or Guide, use **Review actions → Draft a decision** to start with an editable question and context from the material you are reading. Opening the form creates nothing. **Cancel** returns you to that exact Review version and location. A Project or Knowledge suggestion can also supply context.
3. Describe the question and consequences. Add Markdown, screenshots and captions, and link the specific evidence people need. Link Projects, Trackers, or Reviews as related work. Mark work as dependent only when the case must govern whether it can proceed.
4. Choose **Save draft** to keep editing, or **Open decision** when the terms and response rules are ready. Only eligible participants can act. Opening the case makes it available for input according to its rules.

## Use a GitHub Issue as context

In the Decision composer, open **GitHub Issue source**. Use **Link only** when participants should open the original in GitHub with their own access. To use Issue text in the Decision, choose **Track Issue revisions** and **Preview GitHub Issue**. Check the imported terms and the Issue revision before saving. If the Issue changes, review the updated terms before asking for a new response.

When write-back is enabled, an eligible person can confirm publication of the authorized outcome as a comment on the linked Issue. The separate GitHub write installation needs access to that repository. Confirm the destination and what will be posted.

## Compare and respond

Use **Alternatives** to compare the options and evidence. A ballot can collect ranking or other configured input from eligible voters. During voting, **Voting scores** shows the recorded responses according to the ballot rules. Closed ballots are retained in **History**. A case that requires approval or clearance still needs that action on the exact selected terms.

![Two rollout alternatives and the recorded ranked ballot with its voting scores](../assets/workspace-decision-ballot.jpg)

*Sample Decision on staging running the December 9 release.*

Use **Conversations** to discuss the current material or ask an eligible agent to produce a draft. Check the audience before sending. Eligible humans can respond in the case or use the linked Inbox action when available. Asking a question leaves approval pending. Agents can contribute proposals or report work through their own authorized connection.

## Verify the outcome and handoff

Open **History** to see the original terms, amendments, ballots, decision outcome, and later reports. Reopen the exact linked Review or evidence before acting. If the terms change or an approval goes stale, refresh the case and check which responses are required on the new version. If access to linked material changes, request access from its owner and use the original reference.

A Decision can depend on an exact Review approval, and linked work can depend on a Decision. Once the applicable rules clear, follow the linked work and check its result. A fulfillment report records what the actor says happened. Use the Review or evidence record for independent verification. The **Decision settings** menu links to metrics and reusable Decision policies where available to your role.

Read [Review collaboration](review-collaboration.md) for polls and proposals within one Review. See [Build Decision and Knowledge workflows](../build/decision-knowledge.md) for the agent interfaces.
