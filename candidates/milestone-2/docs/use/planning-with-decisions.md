---
title: Plan a rollout from a Review Guide
description: Turn open questions in a Review Guide into linked Decisions, review recommendations together, and verify the revised plan.
slug: use/planning-with-decisions
section: use
contentType: tutorial
published: false
updated: 2026-12-22
order: 14
---

Your team is launching scheduled reports. It needs to settle when the first reports run, what happens when a delivery fails, and how support will know a report has been delayed. The rollout Guide describes the choices. The delivery spec and support playbook should reflect the outcomes.

New to these controls? [Build a Review Guide](../workflows/build-a-review-guide.md) and [make a workspace Decision](../workflows/make-a-workspace-decision.md) first.

## Agree on the plan itself

For a smaller [invitation pilot](collaborative-planning.md), open the plan in the Guide and request a Decision on its exact terms. Check the Review version, selected Intent, plan and expectations. A decision about one retry rule settles only that question.

After reducing ten invitations to five, open **Compare with agreed plan** and inspect the reason and before/after text. Use **From** for another publication or **Open agreed version** for the original. With no agreement, compare with the previous plan. Review changed steps, dependencies and criteria with their affected owners. Use **Request a new Decision** if the revised terms need agreement.

![Version 2 proposes five invitations while the earlier agreement covers ten. Open agreed version returns to those terms.](../assets/planning/m2-plan-agreement-1440.png)

## 1. Write the Guide around the open questions

Use an existing Project to bring together the rollout Review, delivery spec and support playbook. In the Review Guide, give each group of questions an identifiable section. Under **Delivery and recovery**, record the existing behavior, why the launch will change it, and which sections in the spec and playbook will need updates.

Separate questions when they have different owners, evidence or approval requirements. For example, run reports at 08:00 in the recipient’s time zone, retry failed deliveries twice, and show a delayed status after the final retry. Each question has an outcome a reviewer can verify in the final materials.

## 2. Draft the Decisions from their passages

Open **Delivery and recovery** and choose **Conversations**. Start or reopen the thread for the passage and check its audience. In the composer, choose **+ → Ask agent to draft a decision**, select an eligible agent, and send the request. Ask it to include the exact recommendation, a credible alternative, and the evidence behind the choice.

Use **Review draft** on the reply. Edit the question, alternatives and consequences. Before you open the Decision, expand **Context, evidence and related work**. Under **Affected work**, add the exact delivery-spec or playbook link, what should change, and any wording you want checked. For the schedule, add the spec section and the expected 08:00 rule. For the delayed status, add the support-playbook section.

Choose **Save draft** while the proposal needs work or **Open decision** when the terms and response rules are ready. You can also use **Review actions → Draft a decision** to write the case yourself. If you already have a register of questions, an authorized agent can [import the drafts in one call](../build/decision-knowledge.md#import-a-planning-register-and-report-effects).

Repeat for the related choices. Under **Linked decisions** in the Guide, each case shows its current status. Open a case to read its terms and choose **Open originating Review** to return to the exact Guide revision and passage. If the case came from a Review conversation, open **Conversations** in the case to continue that same thread with its original audience.

## 3. Review related recommendations together

From the Guide, choose **Review actions → Review decision recommendations** to open the queue for that Review. To review across the Project instead, open **Workspace → Work → Decisions**, select the Project scope, and choose **Needs my input**. Open **Review recommendations** when the scope includes eligible proposals. The dialog shows the exact text for each recommendation. Use **Details** to read why it was recommended and open the originating Review when you need more context.

Select the proposals you agree with and confirm the count on the approval button. For example, select the 08:00 schedule and delayed status. Leave the retry rule pending if its effect on duplicate delivery still needs evidence. Open that Decision and ask for the missing evidence in the shared thread.

Read the result for each selected case. Other required approvals may still be pending. If the terms changed before approval, reopen the case and inspect its current revision before acting again.

## 4. Verify the decisions in the revised materials

When the Decision resolves, apply its outcome to the delivery spec or support playbook. The person or agent making the change reports the exact revision that contains the update.

On the Decision, open **Affected work**. To record the change yourself, choose **Report application**, enter the exact Review revision or Git commit, and select **Check and record**. Read the result and open the recorded target to confirm it in context. If Commentary cannot confirm the wording, review the target and resolve the mismatch or get the required Review approval. Follow the originating Review back to the Guide to see the complete set of choices. If the verified section later changes, **Needs recheck** points you to the new revision while retaining the original outcome.

You’re ready to hand off the rollout when the blocking Decisions have outcomes and the spec and playbook reflect them. Keep the retry rule visible in the Guide until the team resolves it.
