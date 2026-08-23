const FASTA_EXTENSION = /\.(fasta|fa|fna|fas|ffn)$/i;

export function isFastaFile(file) {
  return Boolean(file?.name && FASTA_EXTENSION.test(file.name));
}

export function normalizeFastaPath(path, filename = "") {
  const normalized = String(path || filename || "")
    .replace(/\\/g, "/")
    .replace(/^\/+|\/+$/g, "")
    .replace(/\/+/g, "/");
  return normalized || String(filename || "");
}

export function createFastaRecord(file, relativePath = "") {
  const path = normalizeFastaPath(relativePath || file?.webkitRelativePath, file?.name);
  return { file, path, key: path };
}

function readFileEntry(entry) {
  return new Promise((resolve, reject) => entry.file(resolve, reject));
}

function readDirectoryEntries(entry) {
  const reader = entry.createReader();
  const entries = [];
  return new Promise((resolve, reject) => {
    const readBatch = () => {
      reader.readEntries((batch) => {
        if (!batch.length) {
          resolve(entries);
          return;
        }
        entries.push(...batch);
        readBatch();
      }, reject);
    };
    readBatch();
  });
}

async function walkEntry(entry, parentPath = "") {
  const relativePath = normalizeFastaPath(
    parentPath ? `${parentPath}/${entry.name}` : entry.name,
    entry.name,
  );
  if (entry.isFile) {
    return [createFastaRecord(await readFileEntry(entry), relativePath)];
  }
  if (!entry.isDirectory) return [];
  const children = await readDirectoryEntries(entry);
  return (await Promise.all(children.map((child) => walkEntry(child, relativePath)))).flat();
}

export async function collectDroppedFileRecords(dataTransfer) {
  const entries = Array.from(dataTransfer?.items || [])
    .map((item) => item.webkitGetAsEntry?.())
    .filter(Boolean);
  if (entries.length) {
    return (await Promise.all(entries.map((entry) => walkEntry(entry)))).flat();
  }
  return Array.from(dataTransfer?.files || []).map((file) => createFastaRecord(file));
}

export function createBatchFastaSelectionStore() {
  let records = new Map();
  let status = "waiting";
  let scan = { scanned: 0, ignored: 0, duplicates: 0 };

  function snapshot() {
    return { status, records: Array.from(records.values()), ...scan };
  }

  function apply(candidates, replace) {
    if (replace) records = new Map();
    let ignored = 0;
    let duplicates = 0;
    candidates.forEach((record) => {
      if (!isFastaFile(record.file)) {
        ignored += 1;
      } else if (records.has(record.key)) {
        duplicates += 1;
      } else {
        records.set(record.key, record);
      }
    });
    status = "ready";
    scan = { scanned: candidates.length, ignored, duplicates };
    return snapshot();
  }

  return {
    reset() {
      records = new Map();
      status = "waiting";
      scan = { scanned: 0, ignored: 0, duplicates: 0 };
      return snapshot();
    },
    setScanning() {
      status = "scanning";
      return snapshot();
    },
    replace(candidates) {
      return apply(candidates, true);
    },
    merge(candidates) {
      return apply(candidates, false);
    },
    snapshot,
  };
}
