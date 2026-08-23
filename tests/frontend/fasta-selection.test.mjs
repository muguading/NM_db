import assert from "node:assert/strict";
import test from "node:test";

import {
  collectDroppedFileRecords,
  createBatchFastaSelectionStore,
  createFastaRecord,
} from "../../sample_database_app/static/js/features/samples/fasta-selection.js";

function file(name, size = 10) {
  return { name, size };
}

function fileEntry(name) {
  return {
    name,
    isFile: true,
    isDirectory: false,
    file(resolve) {
      resolve(file(name));
    },
  };
}

function directoryEntry(name, batches) {
  return {
    name,
    isFile: false,
    isDirectory: true,
    createReader() {
      let index = 0;
      return {
        readEntries(resolve) {
          resolve(batches[index++] || []);
        },
      };
    },
  };
}

test("recursively reads dropped directories and preserves relative paths", async () => {
  const nested = directoryEntry("nested", [[fileEntry("b.fna")], []]);
  const root = directoryEntry("root", [[fileEntry("a.fasta"), nested], []]);
  const records = await collectDroppedFileRecords({
    items: [{ webkitGetAsEntry: () => root }],
  });

  assert.deepEqual(records.map((record) => record.path), [
    "root/a.fasta",
    "root/nested/b.fna",
  ]);
});

test("falls back to dataTransfer files when directory entries are unavailable", async () => {
  const records = await collectDroppedFileRecords({
    items: [{ webkitGetAsEntry: undefined }],
    files: [file("a.fa"), file("notes.txt")],
  });
  assert.deepEqual(records.map((record) => record.path), ["a.fa", "notes.txt"]);
});

test("empty directories and non-FASTA drops produce an empty ready selection", async () => {
  const records = await collectDroppedFileRecords({
    items: [{ webkitGetAsEntry: () => directoryEntry("empty", [[], []]) }],
  });
  const store = createBatchFastaSelectionStore();
  const empty = store.merge(records);
  const ignored = store.merge([createFastaRecord(file("notes.txt"), "notes.txt")]);

  assert.equal(empty.records.length, 0);
  assert.equal(empty.status, "ready");
  assert.equal(ignored.records.length, 0);
  assert.equal(ignored.ignored, 1);
});

test("filters extensions and deduplicates by relative path plus filename", () => {
  const store = createBatchFastaSelectionStore();
  store.merge([
    createFastaRecord(file("same.fa"), "one/same.fa"),
    createFastaRecord(file("same.fa"), "two/same.fa"),
    createFastaRecord(file("notes.txt"), "one/notes.txt"),
  ]);
  const result = store.merge([
    createFastaRecord(file("same.fa"), "one/same.fa"),
    createFastaRecord(file("extra.ffn"), "one/extra.ffn"),
  ]);

  assert.deepEqual(result.records.map((record) => record.path), [
    "one/same.fa",
    "two/same.fa",
    "one/extra.ffn",
  ]);
  assert.equal(result.duplicates, 1);
});

test("reset clears files and restores waiting state", () => {
  const store = createBatchFastaSelectionStore();
  store.replace([createFastaRecord(file("a.fas"))]);
  assert.equal(store.snapshot().records.length, 1);
  assert.deepEqual(store.reset(), {
    status: "waiting",
    records: [],
    scanned: 0,
    ignored: 0,
    duplicates: 0,
  });
});
