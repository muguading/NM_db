import { installFeaturesGovernanceImplementation, linkFeaturesGovernanceImplementation } from "./implementation.js";

export function installGovernanceFeature(runtime) {
  installFeaturesGovernanceImplementation(runtime);
}

export function linkGovernanceFeature(runtime) {
  linkFeaturesGovernanceImplementation(runtime);
}

export function createGovernanceModule(runtime) {
  return {
    mount() {},
    activate() {
      runtime.activateMainTab("database-governance-tab");
    },
    refresh() {
      return runtime.loadGovernance();
    },
  };
}
