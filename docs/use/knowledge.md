---
title: Explore and curate workspace Knowledge
description: Browse Git-backed guidance, trace exact sources, and follow a suggested correction from review through verification.
slug: use/knowledge
section: use
contentType: guide
published: true
updated: 2026-12-09
appBaselineSha: f731ef4ae0e4fb5cdf3b622869879640d4b1c773
order: 15
---

Open **Workspace → Knowledge** to explore relationships between authorized Git-backed Markdown references and coordinate improvements. Git holds the published guidance. Commentary records the source revision, relationships, suggestions, and approval and publication status.

## Explore a source

1. In **Explore → Graph**, open a cluster to inspect connected references. Use **Up** to return to the parent cluster, or use the graph controls to zoom and fit the current view.
2. Switch to **List** to search by title or path, narrow by source or relationship, or choose **Export map**. Switching back to List restores your search and filters. The graph shows the full current scope.
3. Open a reference to inspect its exact Git revision and incoming and outgoing relationships. Follow the source link to read the authorized document in the normal Review reader. Access to the workspace and access to each source are checked separately.

![Knowledge Graph with seven clusters of related documentation and links between them](../assets/workspace-knowledge-graph.jpg)

*Sample Knowledge graph on staging running the December 9 release.*

## Connect and scan GitHub guidance

In **Sources**, a workspace manager can choose **Connect GitHub source** and select a repository, branch, and optional folder. The first read-only scan starts after connection. Choose **Scan source now** from the source's row actions when you have write access and scanning is enabled. Scans read Markdown, track current links and exact revisions, and can report findings such as a broken reference. A renewed provider connection or permission may be needed when an authorized source stops opening.

## Follow a suggestion

1. Open a reference and choose **Suggest update**, or open **Suggestions** to work from an existing observation. Describe what is missing, outdated, conflicting, or worth improving, and cite the relevant source revision. Include related material where it helps establish the issue.
2. Open the suggestion to read the evidence, review its status, or use **Conversations**. A contradiction that needs a recorded outcome can become a [Decision](decisions.md). Eligible reviewers can approve a suggestion under the workspace's **Approval policy**.
3. An authorized external agent can take the approved work and publish the change in Git. Follow the resulting commit and source verification on the suggestion. If the base or the proposed change differs, recheck the approval and source before proceeding.

An approved suggestion authorizes the documented next step under the policy. Publication still requires independent Git write access, and Commentary confirms the result by reading Git.

Use [Knowledge Brain](knowledge-brain.md) to inspect source, wiki, output, and provenance together inside a Git Review. For automation, see [Build Decision and Knowledge workflows](../build/decision-knowledge.md).
