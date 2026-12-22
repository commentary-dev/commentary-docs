---
title: Build a Review Guide
description: Write a guide through exact material, create stakeholder reading paths, and send a scoped review request.
slug: workflows/build-a-review-guide
section: workflows
contentType: tutorial
published: false
updated: 2026-12-22
order: 3
---

Use this tour when several reviewers need to understand different parts of the same plan or implementation. In this example, Product needs to review the status shown to a requester, and Security needs to check who can approve the request. Both need to see what happens when access is denied.

## Prepare shared sections

In **Edit guide**, add a section for access under **Guide sections**. Use **Section to edit** to write its introduction and **Intent, plan and expectations** to place the saved content. Open **Reading paths** and create two paths through that section. Select the applied Privacy Profile version for Security and leave Product independent. Preview both paths before saving. If an item is unavailable, reopen the version that supplied it or select an authorized replacement before publishing. [Check the reader’s view](../use/review-guides.md).

## 1. Choose the material and the workspace

Explore the [stakeholder sample](https://commentary.dev/demo/stakeholder-review). Open **Product**, then **Security**, and notice how each path leads with a different question about the same work. The sample illustrates the experience without changing live records.

![The stakeholder sample shows the Product, Architecture, Security, and Quality paths above the Product preview](../assets/review-guide-stakeholder-paths.jpg)

For your own Guide, start with a saved Review that you can manage. From a native reader, choose **Review actions → Prepare review** and confirm the workspace when prompted. If it is already prepared, choose **Open review guide**. If the material spans repositories, start with **Open review → Several materials** and select the source files or diffs you need. Each reviewer still needs access to each original source they open.

## 2. Write the overview and sections

In **Guide**, choose **Create guide** or **Edit guide**. Explain what changed, what reviewers should decide, and which evidence they should inspect. Use one page for a short brief. For this example, add three sections named **Requester status**, **Approval boundary**, and **Denied requests**. Lead each with the question the reviewer should answer, then cite the exact Source review passage or supporting item.

Put reusable criteria and the full set of supporting claims in **Expectations & evidence**. Surface the relevant ones in the narrative. If a restricted repository cannot be connected, choose **Open review → Guide with excerpts**. Paste only the material you can share, add the optional **GitHub source permalink** and select **Create private guide**. Commentary stores the excerpts you submit. Reviewers use their own GitHub access when opening the original source.

## 3. Publish paths and send a request

In **Edit guide → Reading paths**, create a Product path through **Requester status** and **Denied requests**, and a Security path through **Approval boundary** and **Denied requests**. Choose each section in reading order, move or remove sections as needed, and save the Guide. To make advanced changes to the full [authored Guide Markdown](../build/guided-reviews.md), open **Edit guide source**. Reviewers can switch paths or browse the overview. A path changes the reading order.

Use **Request review** to ask the appropriate person for feedback or approval. Include what you need, point to the relevant material or path when offered, and confirm the Review version. A whole-Guide request opens the overview. A section request opens the addressed passage on the requested version.

## 4. Walk it as a reviewer

Open the request from Inbox. Read the section, follow its citation into Source review, and return to the Guide. If you began a response before inspecting the source, verify it is still there on return. Use **Conversations** to discuss a Guide passage or a linked criterion. Put feedback on the native source when it belongs to a specific line or block. Respond from the offered request when you’re ready.

If reviewers can open the Guide but a citation is unavailable, have the source owner grant access or correct the citation to the intended exact material. A Guide’s visibility does not grant repository access. If the material was revised, send a response request for the updated scope.

Next, [set up reusable expectations](set-up-a-review-profile.md) or [turn the Guide’s open questions into Decisions](../use/planning-with-decisions.md).
