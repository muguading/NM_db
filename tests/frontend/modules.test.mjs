import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";

import { createApplication } from "../../sample_database_app/static/js/core/composition.js";

const root = path.resolve(import.meta.dirname, "../..");
const staticRoot = path.join(root, "sample_database_app", "static");
const jsRoot = path.join(staticRoot, "js");

function javascriptFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory()
      ? javascriptFiles(target)
      : entry.name.endsWith(".js")
        ? [target]
        : [];
  });
}

test("all frontend modules import without browser side effects", async () => {
  const files = javascriptFiles(jsRoot);
  await Promise.all(files.map((file) => import(pathToFileURL(file))));
  assert.ok(files.length >= 20);
});

test("feature modules do not import other feature implementations", () => {
  for (const file of javascriptFiles(path.join(jsRoot, "features"))) {
    const source = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(source, /from\s+["'][^"']*features\/(?![^/]+\/index)/);
    assert.doesNotMatch(source, /from\s+["']\.\.\/\.\.\/(samples|analysis|surveillance|knowledge|governance|access)\//);
  }
});

test("frontend import graph has no cycles", () => {
  const files = javascriptFiles(jsRoot);
  const graph = new Map(files.map((file) => [file, []]));
  for (const file of files) {
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(/from\s+["']([^"']+)["']/g)) {
      if (!match[1].startsWith(".")) continue;
      const target = path.resolve(path.dirname(file), match[1]);
      if (graph.has(target)) graph.get(file).push(target);
    }
  }

  const visiting = new Set();
  const visited = new Set();
  function visit(file) {
    assert.ok(!visiting.has(file), `circular import detected at ${file}`);
    if (visited.has(file)) return;
    visiting.add(file);
    graph.get(file).forEach(visit);
    visiting.delete(file);
    visited.add(file);
  }
  files.forEach(visit);
});

test("entry remains a small composition root", () => {
  const entry = fs.readFileSync(path.join(staticRoot, "app.js"), "utf8");
  assert.ok(entry.split("\n").length <= 150);
  assert.match(entry, /createApplication/);
  assert.match(entry, /modules\.samples\.mount/);
});

test("workspace navigation keeps motion optional and uses transform-only tab transitions", () => {
  const router = fs.readFileSync(path.join(jsRoot, "core", "router.js"), "utf8");
  const shell = fs.readFileSync(path.join(staticRoot, "css", "10-shell.css"), "utf8");
  const controls = fs.readFileSync(path.join(staticRoot, "css", "20-shared-controls.css"), "utf8");

  assert.match(router, /prefers-reduced-motion: reduce/);
  assert.match(router, /replayWorkspaceEnter/);
  assert.match(router, /aria-current/);
  assert.match(shell, /@keyframes workspace-enter/);
  assert.match(shell, /translate3d\(0, 8px, 0\)/);
  assert.match(shell, /@media \(hover: hover\) and \(pointer: fine\)/);
  assert.match(controls, /\.ia-subnav-button\.active::after/);
});

test("opening a gene-neighborhood history item returns desktop users to its visualization", () => {
  const visualization = fs.readFileSync(path.join(jsRoot, "features", "analysis", "visualization.js"), "utf8");

  assert.match(visualization, /function scrollGeneNeighborhoodResultIntoView/);
  assert.match(visualization, /scrollGeneNeighborhoodResultIntoView\(\);/);
  assert.match(visualization, /target\.scrollIntoView\(\{ behavior, block: "start", inline: "nearest" \}\)/);
  assert.match(visualization, /prefers-reduced-motion: reduce/);
});

test("cluster focus routes selected surveillance samples into the sample workbench", () => {
  const surveillance = fs.readFileSync(path.join(jsRoot, "features", "surveillance", "implementation.js"), "utf8");

  assert.match(surveillance, /function focusHighRiskCluster/);
  assert.match(surveillance, /activateMainTab\("database-tab", \{ skipLoad: true \}\)/);
  assert.match(surveillance, /state\.records = \[\.\.\.\(state\.records \|\| \[\]\)\]\.sort/);
  assert.match(surveillance, /function revealFocusedDatabaseSamples/);
  assert.match(surveillance, /target\.scrollIntoView\(\{ behavior, block: "start", inline: "nearest" \}\)/);
});

test("composed runtime completes the initial load without missing links", async () => {
  const requested = [];
  const emptyClassList = { add() {}, remove() {}, toggle() {} };
  const requiredElements = new Map(
    [
      "#session-username",
      "#session-group",
      "#session-scope-note",
      "#database-surveillance-brief",
      "#database-surveillance-kpis",
      "#database-monitor-content",
      "#database-report-content",
    ].map((selector) => [
      selector,
      { classList: emptyClassList, dataset: {}, innerHTML: "", textContent: "" },
    ]),
  );
  globalThis.document = {
    body: { classList: emptyClassList },
    documentElement: {},
    scrollingElement: {},
    getElementById() {
      return null;
    },
    querySelector(selector) {
      return requiredElements.get(selector) || null;
    },
    querySelectorAll() {
      return [];
    },
  };
  globalThis.window = {
    addEventListener() {},
    clearInterval() {},
    clearTimeout,
    history: { replaceState() {} },
    location: { hash: "", href: "" },
    matchMedia() {
      return { matches: false };
    },
    requestAnimationFrame(callback) {
      callback();
      return 1;
    },
    scrollTo() {},
    setInterval() {
      return 1;
    },
    setTimeout,
    scrollX: 0,
    scrollY: 0,
  };
  globalThis.localStorage = {
    getItem() {
      return null;
    },
    removeItem() {},
    setItem() {},
  };
  globalThis.fetch = async (url) => {
    const normalized = String(url);
    requested.push(normalized);
    let payload = {};
    if (normalized === "/api/me") {
      payload = {
        username: "admin",
        role: "admin",
        group_name: "闵中心医院",
        display_name: "System Admin",
      };
    } else if (normalized.includes("/samples/query")) {
      payload = { items: [], page: 1, total: 0, total_pages: 1, has_next: false };
    } else if (normalized.includes("/samples/facets")) {
      payload = { facets: {} };
    } else if (normalized.includes("/samples/summary")) {
      payload = {
        total: 0,
        analyzed: 0,
        metadata_complete: 0,
        missing_required: 0,
        species_count: 0,
        st_top: [],
        serotype_top: [],
        source_distribution: [],
        resistance_top: [],
        virulence_top: [],
        amr_mutation_top: [],
      };
    } else if (normalized.includes("/analysis-jobs/latest")) {
      payload = { job: null };
    } else if (normalized.includes("/system/status")) {
      payload = {
        status: "ready",
        generated_at: "2026-06-29T00:00:00Z",
        checks: [],
        summary: {
          main_samples: 0,
          personal_samples: 0,
          users: 1,
          field_templates: 0,
          pending_submissions: 0,
          releases: 0,
        },
        active_jobs: { analysis: 0, tree: 0, pubmlst: 0, export: 0 },
        recommendations: [],
      };
    } else {
      payload = { items: [], versions: [] };
    }
    return {
      ok: true,
      status: 200,
      statusText: "OK",
      async json() {
        return payload;
      },
    };
  };

  const { runtime, modules } = createApplication();
  assert.deepEqual(Object.keys(modules), [
    "samples",
    "analysis",
    "surveillance",
    "governance",
    "access",
  ]);
  assert.deepEqual(modules.analysis.selection().keys, []);
  await runtime.loadAll();

  assert.equal(runtime.state.currentUser.username, "admin");
  assert.equal(runtime.state.tableTotal, 0);
  assert.ok(requested.includes("/api/me"));
  assert.ok(requested.includes("/api/system/status"));
  assert.ok(requested.some((url) => url.includes("/api/database/samples/query")));
});
