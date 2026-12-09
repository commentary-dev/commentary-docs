# Documentation browser verification

Run npm run build, npm test, and npm run test:ui. Playwright starts and stops the packaged local preview through its webServer fixture.

DOCS-001 covers reading/navigation, local search, mobile navigation, no-JavaScript use, and light/dark accessibility. The plugin hub and Forms plugin are included in the phone, tablet, desktop, wide-screen and axe checks. The plugin journey starts at Build, chooses a bundle by outcome, opens an included skill, reaches its installation commands, and finds the plugin through Pagefind.

## 2026-10-26 plugin documentation update

- Preserved all individual skill URLs and existing skill workflows.
- Added a plugin comparison hub and four released bundle guides, a separate Plugins by workflow navigation group, and installation choices on all 21 skill pages.
- Verified bundle membership against commentary-skills v0.6.2 (8 Inbox, 5 Review, 6 Forms, 2 Research); newer unreleased catalogs are excluded.
- Native marketplace commands follow the default branch; npx skill URLs, GitHub CLI skill versions and Cowork ZIP links explicitly select v0.6.2.
- Content/link checks and browser gates run before publication. Browser checks cover installation discovery, not authenticated operation of third-party agent hosts; those instructions are verified against their maintained source documentation.

## December 9, 2026 application release

The release comparison starts at the previous public documentation baseline, `5e252e66`, and ends at the deployed `c54f8522`. The content inventory covers onboarding and providers, Reviews and guides, Inbox and Interactions, Projects and Trackers, Forms and Research, both Knowledge surfaces, packages, renderers, SDKs, webhooks, governance, and agent tooling. The publication crawl checks the complete inventory and its generated references. The edition dates identify the guides with substantive changes.

- Staging on the deployed SHA supplied the Decision ballot and Knowledge graph screenshots. The fixture confirmed the open ballot and scores, Graph and List switching, map export visibility, Sources, and the Decisions queue. Production supplied the home intake, public PR, and public Knowledge Brain screenshots.
- The public **Open Live Preview sample** returned “Shared review is unavailable under current source policy.” The workflow documents this recovery state. Its previous illustrative screenshots remain in use. Live preview SDK behavior and other unchanged authenticated flows were not rerun during the documentation refresh.
- The docs browser suite includes the Decision, Knowledge, and integration guides at phone, tablet, desktop, and wide sizes, and checks accessibility in both themes. CLI help and installation claims remain tied to the published package and skill tag. Broader product acceptance and compatibility are tracked in the application release.
