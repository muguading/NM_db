import { installFeaturesSamplesWorkbench, linkFeaturesSamplesWorkbench } from "./workbench.js";
import { installFeaturesSamplesEditor, linkFeaturesSamplesEditor } from "./editor.js";
import { createSelectionSnapshot } from "./model.js";

export function installSamplesFeature(runtime) {
  installFeaturesSamplesWorkbench(runtime);
  installFeaturesSamplesEditor(runtime);
}

export function linkSamplesFeature(runtime) {
  linkFeaturesSamplesWorkbench(runtime);
  linkFeaturesSamplesEditor(runtime);
}

export function createSamplesModule(runtime) {
  return {
    mount() {
      runtime.bindDatabasePanel();
    },
    activate() {
      runtime.activateMainTab("database-tab");
    },
    refresh(options = {}) {
      return runtime.loadRecords(options);
    },
    getSelectionSnapshot() {
      return createSelectionSnapshot(runtime.state);
    },
  };
}
