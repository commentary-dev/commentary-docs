---
title: Set up a Review Profile
description: Create and preview reusable review criteria, publish them to a scope, and check what a Review actually applies.
slug: workflows/set-up-a-review-profile
section: workflows
contentType: tutorial
published: true
updated: 2026-12-13
appBaselineSha: 94e51feebfd018a10906b904c0c3ed190c18e9a7
order: 4
---

A Review Profile describes what to check every time a type of work comes up. In this tour, create an **Access changes** Profile for work that affects permissions. You’ll preview it on a Review, publish it, and check the expectations that reviewers actually receive.

## 1. Write the expectations

Sign in and open **Workspace → Reviews → Review Profiles**. You need permission to manage Profiles in the scope you choose. Select **New profile**. Add its name and describe when it helps. For **Access changes**, try these entries:

| Field | Example |
| --- | --- |
| Question | Can a denied user read the record? |
| Question | Can an authorized approver still finish their task? |
| Evidence | Test results for both paths on the version under review |
| Acceptance criterion | Only authorized users can read the record |

Write criteria so a reviewer can connect each one to a concrete observation. Use **When to use this profile** to narrow it to relevant work. For a repository Profile, choose the applicable repositories and file path patterns. Choose a scope you are authorized to use.

![Review Profiles in Workspace settings with two published examples and a New profile button](../assets/workspace-review-profiles.jpg)

## 2. Preview and publish

Choose **Save draft**, then **Preview Profile**. Choose a representative source or Review where the permission change belongs. Check which criteria appear and whether the match is appropriate. If it is too broad or misses the work, revise the matching conditions and preview again.

Use **Publish and use** where offered to publish the saved version and use it in the named scope. **Publish saved version** publishes the saved criteria for selection. Confirm the destination shown by the app. A saved draft is still editable and reviewers receive published versions. Prepared Reviews keep their saved Profile version when you publish guidance for future work.

## 3. Apply it on the exact Review

Open a matching Review and choose **Prepare review** or **Review actions → Open review guide** if it is already prepared. Open **Expectations & evidence → Review Profiles** to inspect applicable published guidance or choose a Profile you can use. Check the applied name and version and review the resulting questions and criteria. Select the expectations relevant to this request. Add specific evidence for the exact source version.

You can use the same Profile across future Reviews and select different criteria for different specialists. Link the relevant evidence in a [Guide](build-a-review-guide.md) if that helps reviewers find it. A Profile provides the expectations. A Guide explains the work and its reading order. Reviewers inspect the evidence and a human records the outcome.

## If the Profile is missing

Check that you selected the right workspace and source, the saved version is published, and the work matches its conditions. Check the applicable destinations in **Profile history**. Open the current Review and confirm the version applied there before asking for approval.

Next, [walk through the review and response](review-and-decide.md) or [request exact acceptance](request-exact-acceptance.md).
