import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "../..");
const knowledgeImplementationPath = path.join(
  root,
  "sample_database_app",
  "static",
  "js",
  "features",
  "knowledge",
  "implementation.js",
);

test("mobile NM typing cards include serogroup explanation fields", () => {
  const source = fs.readFileSync(knowledgeImplementationPath, "utf8");
  const match = source.match(/function renderMobileTypingKnowledgeCard[\s\S]*?function renderMobileAmrKnowledgeCard/);

  assert.ok(match, "renderMobileTypingKnowledgeCard should be present");
  assert.match(match[0], /item\.global_signal/);
  assert.match(match[0], /item\.clinical_note/);
  assert.match(match[0], /item\.vaccine_relevance/);
  assert.match(match[0], /暂无解释文本。/);
});
