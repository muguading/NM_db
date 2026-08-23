import { installFeaturesAccessImplementation, linkFeaturesAccessImplementation } from "./implementation.js";

export function installAccessFeature(runtime) {
  installFeaturesAccessImplementation(runtime);
}

export function linkAccessFeature(runtime) {
  linkFeaturesAccessImplementation(runtime);
}

export function createAccessModule(runtime) {
  return {
    mount() {},
    activate(view = "user-access-view") {
      runtime.activateMainTab(view);
    },
    refresh() {
      return Promise.all([runtime.loadUsers(), runtime.loadTemplates()]);
    },
  };
}
