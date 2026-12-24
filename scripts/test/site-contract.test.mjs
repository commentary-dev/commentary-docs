import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { root, readJson, walk, parseDocument, sha256 } from "../site-lib.mjs";
// Scenario coverage: DOCS-001, DOCS-002, DOCS-003, SEO-001.
const manifest = await readJson(path.join(root, ".generated/manifest.json"));
const baseline = await readJson(path.join(root, "release-baseline.json"));
test("publication is bounded, unique, and tied to a verified released app", () => {
  assert.equal(manifest.appBaselineSha, baseline.appBaselineSha);
  assert.match(manifest.sourceSha, /^[a-f0-9]{40}$/);
  assert.ok(manifest.files.length <= 10000);
  assert.ok(
    manifest.files.reduce((sum, f) => sum + f.sizeBytes, 0) <=
      256 * 1024 * 1024,
  );
  assert.equal(
    new Set(manifest.files.map((f) => f.publicPath)).size,
    manifest.files.length,
  );
  for (const f of manifest.files) {
    if (/^(assets|examples)\//.test(f.path)) assert.equal(f.kind, "asset", f.path);
    assert.ok(f.sizeBytes <= 16 * 1024 * 1024);
    assert.match(f.sha256, /^[a-f0-9]{64}$/);
    if (f.kind === "asset")
      assert.ok(
        f.publicPath.startsWith(`/docs/_releases/${manifest.releaseId}/`),
      );
    else assert.ok(!f.publicPath.includes("/_releases/"));
  }
});
test("DOCS-002 packaged SDK and CLI guidance use the released installation commands", async () => {
  const cli = baseline.packages["@commentary-dev/cli"];
  assert.equal(manifest.packages["@commentary-dev/cli"], cli);
  const sdk = baseline.packages['@commentary-dev/sdk'];
  assert.match(sdk, /^\d+\.\d+\.\d+$/);
  assert.equal(manifest.packages['@commentary-dev/sdk'], sdk);
  assert.equal(manifest.packages['@commentary-dev/agent-sdk'], undefined);
  const index = await fs.readFile(path.join(root, 'dist', manifest.files.find(item => item.publicPath === '/docs/build.md').path), 'utf8');
  for (const entry of ['live-preview', 'forms', 'agent', 'review-component', 'tracker']) {
    assert.ok(index.includes('@commentary-dev/sdk/' + entry), entry);
  }
  for (const guide of ['agent-sdk', 'live-preview-sdk', 'forms']) {
    const page = manifest.files.find(entry => entry.publicPath === '/docs/build/' + guide + '.md');
    assert.ok(page, guide);
    const body = await fs.readFile(path.join(root, 'dist', page.path), 'utf8');
    assert.ok(body.includes('npm install @commentary-dev/sdk@' + sdk), guide);
  }
  for (const slug of ["build/cli", "build/cli-draft-reviews", "reference/cli"]) {
    const exportFile = manifest.files.find(file => file.publicPath === `/docs/${slug}.md`);
    assert.ok(exportFile, slug);
    const markdown = await fs.readFile(path.join(root, "dist", exportFile.path), "utf8");
    assert.ok(markdown.includes(`@commentary-dev/cli@${cli}`), slug);
  }
});

test("only release-reviewed authored pages become public", async () => {
  const publicRoutes = new Set(manifest.files.map((f) => f.publicPath));
  for (const file of await walk(path.join(root, "docs"))) {
    if (!/\.mdx?$/.test(file)) continue;
    const { data } = parseDocument(await fs.readFile(file, "utf8"));
    if (data.published === true) {
      assert.equal(data.appBaselineSha, manifest.appBaselineSha, file);
      assert.ok(publicRoutes.has(`/docs/${data.slug}`), file);
    } else if (data.slug)
      assert.ok(!publicRoutes.has(`/docs/${data.slug}`), file);
  }
});
test("machine-readable exports and every binary have exact integrity", async () => {
  for (const route of [
    "/docs",
    "/docs/version.json",
    "/docs/sitemap.xml",
    "/docs/llms.txt",
    "/docs/reference/openapi.json",
  ])
    assert.ok(
      manifest.files.some((f) => f.publicPath === route),
      route,
    );
  for (const file of manifest.files) {
    const bytes = await fs.readFile(path.join(root, "dist", file.path));
    assert.equal(sha256(bytes), file.sha256, file.path);
  }
});
test("private application routes cannot become docs aliases", () => {
  for (const [from, to] of Object.entries(manifest.redirects)) {
    assert.ok(from.startsWith("/docs/"));
    assert.ok(to.startsWith("/docs"));
    assert.ok(manifest.files.some((f) => f.publicPath === to));
  }
  assert.equal(manifest.legacyPaths["README.md"], "/docs/start");
  assert.equal(manifest.redirects["/docs/getting-started"], "/docs/start");
});
test("Markdown exports use available immutable screenshot and sample assets", async () => {
  const images = await readJson(path.join(root, ".generated/images.json"));
  assert.ok(Object.keys(images).length > 0);
  const paths = new Set(manifest.files.map(file => file.publicPath));
  for (const file of manifest.files.filter(file => file.path.endsWith(".md"))) {
    const markdown = await fs.readFile(path.join(root, "dist", file.path), "utf8");
    assert.doesNotMatch(markdown, /\]\(\/docs\/(?:assets|examples)\//, file.path);
    for (const match of markdown.matchAll(/\]\((\/docs\/_releases\/[^\s)]+)/g))
      assert.ok(paths.has(match[1]), `${file.path}: ${match[1]}`);
  }
});

test("DOCS-002 every released MCP tool has its canonical public reference and input schema", async () => {
  const source = await fs.readFile(path.join(root, "docs/api/mcp-tools.md"), "utf8");
  const tools = [...source.matchAll(/^## `([^`]+)`\r?$/gm)].map(match => match[1]);
  assert.ok(tools.includes("commentary_decision_passes"), "Guided Decision Pass reference must be included");
  const files = new Map(manifest.files.map(file => [file.publicPath, file]));
  for (const name of tools) {
    const route = "/docs/reference/mcp/" + name.replaceAll("_", "-");
    assert.equal(files.get(route)?.kind, "page", route);
    assert.ok(files.has(route + ".json"), "Missing schema: " + route);
    assert.ok(files.has(route + ".md"), "Missing Markdown reference: " + route);
  }
});

test("DOCS-002 pinned SDK browser scripts match the declared npm release in every plain HTML recipe", async () => {
  const name = "@commentary-dev/sdk";
  const version = baseline.packages[name];
  for (const [slug, bridge] of [["build/live-preview-sdk", "live-preview"], ["build/forms", "forms"]]) {
    const page = manifest.files.find(file => file.publicPath === "/docs/" + slug + ".md");
    assert.ok(page, slug);
    const text = await fs.readFile(path.join(root, "dist", page.path), "utf8");
    const snippet = text.split("```html").slice(1).map(block => block.split("```")[0]).find(block => block.includes("cdn.jsdelivr.net/npm/"));
    assert.ok(snippet, slug);
    const asset = "https://cdn.jsdelivr.net/npm/" + name + "@" + version + "/dist/" + bridge + "/index.js";
    assert.equal(snippet.split(asset).length, 2, slug);
    const setup = snippet.indexOf("window.__COMMENTARY_PARENT_ORIGIN__");
    assert.ok(setup >= 0 && snippet.indexOf(asset) > setup, slug);
    assert.match(snippet, /integrity="sha384-[a-zA-Z0-9+/]{64}"\s+crossorigin="anonymous"/u);
    assert.doesNotMatch(text, /(?:review|forms)-sdk\/latest\//u);
  }
});
