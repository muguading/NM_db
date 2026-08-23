function cloneRecord(record) {
  return Object.freeze({ ...record });
}

export function createSelectionSnapshot(state) {
  const keys = Object.freeze([...state.selectedSampleKeys]);
  const selected = new Set(keys);
  const records = Object.freeze(
    (state.records || []).filter((record) => selected.has(record.sample_key)).map(cloneRecord),
  );
  return Object.freeze({
    scope: state.scope,
    allMatching: Boolean(state.selectedAllMatching),
    keys,
    records,
  });
}
