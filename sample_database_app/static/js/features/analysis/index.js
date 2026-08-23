import { installFeaturesAnalysisVisualization, linkFeaturesAnalysisVisualization } from "./visualization.js";
import { installFeaturesAnalysisResults, linkFeaturesAnalysisResults } from "./results.js";

export function installAnalysisFeature(runtime) {
  installFeaturesAnalysisVisualization(runtime);
  installFeaturesAnalysisResults(runtime);
}

export function linkAnalysisFeature(runtime) {
  linkFeaturesAnalysisVisualization(runtime);
  linkFeaturesAnalysisResults(runtime);
}

export function createAnalysisModule(runtime, { getSelectionSnapshot } = {}) {
  return {
    mount() {},
    activate(view = "analysis-results-view") {
      runtime.activateMainTab(view);
    },
    refresh() {
      runtime.renderAnalysisResultsWorkspace();
      return runtime.loadLatestAnalysisJob();
    },
    selection() {
      return getSelectionSnapshot?.() ?? Object.freeze({
        scope: "main",
        allMatching: false,
        keys: Object.freeze([]),
        records: Object.freeze([]),
      });
    },
  };
}
