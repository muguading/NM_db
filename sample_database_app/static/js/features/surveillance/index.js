import { installFeaturesSurveillanceImplementation, linkFeaturesSurveillanceImplementation } from "./implementation.js";

export function installSurveillanceFeature(runtime) {
  installFeaturesSurveillanceImplementation(runtime);
}

export function linkSurveillanceFeature(runtime) {
  linkFeaturesSurveillanceImplementation(runtime);
}

export function createSurveillanceModule(runtime) {
  return {
    mount() {},
    activate() {
      runtime.activateMainTab("surveillance-overview-view");
    },
    refresh() {
      runtime.renderStats();
    },
  };
}
