import { installFeaturesKnowledgeImplementation, linkFeaturesKnowledgeImplementation } from "./implementation.js";

export function installKnowledgeFeature(runtime) {
  installFeaturesKnowledgeImplementation(runtime);
}

export function linkKnowledgeFeature(runtime) {
  linkFeaturesKnowledgeImplementation(runtime);
}

export function createKnowledgeModule(runtime) {
  return {
    mount() {},
    activate() {
      runtime.activateMainTab("knowledge-view");
    },
    refresh(options = {}) {
      return runtime.ensureKnowledgeLoaded(options);
    },
  };
}
