import assert from "node:assert/strict";
import test from "node:test";

import { createPortalState } from "../../sample_database_app/static/js/core/state.js";
import { createSelectionSnapshot } from "../../sample_database_app/static/js/features/samples/model.js";

test("portal state routes values into private domain slices", () => {
  const state = createPortalState();
  state.currentUser = { username: "admin" };
  state.records = [{ sample_key: "sample-1" }];

  assert.equal(state.slice("session").currentUser.username, "admin");
  assert.equal(state.slice("samples").records.length, 1);
  assert.equal(state.slice("analysis").records, undefined);
});

test("selection snapshot is immutable and detached", () => {
  const state = createPortalState();
  state.scope = "main";
  state.records = [
    { sample_key: "sample-1", sample_name: "A" },
    { sample_key: "sample-2", sample_name: "B" },
  ];
  state.selectedSampleKeys = new Set(["sample-1"]);

  const snapshot = createSelectionSnapshot(state);
  state.records[0].sample_name = "changed";
  state.selectedSampleKeys.add("sample-2");

  assert.deepEqual(snapshot.keys, ["sample-1"]);
  assert.equal(snapshot.records[0].sample_name, "A");
  assert.throws(() => snapshot.keys.push("sample-3"), TypeError);
  assert.throws(() => {
    snapshot.records[0].sample_name = "mutated";
  }, TypeError);
});
