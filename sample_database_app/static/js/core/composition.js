import { installConstants } from "./constants.js";
import { installCoreApplication, linkCoreApplication } from "./application.js";
import { installCoreHttp, linkCoreHttp } from "./http.js";
import { installCoreRouter, linkCoreRouter } from "./router.js";
import { installCoreSession, linkCoreSession } from "./session.js";
import { installCoreUi, linkCoreUi } from "./ui.js";
import {
  createAccessModule,
  installAccessFeature,
  linkAccessFeature,
} from "../features/access/index.js";
import {
  createAnalysisModule,
  installAnalysisFeature,
  linkAnalysisFeature,
} from "../features/analysis/index.js";
import {
  createGovernanceModule,
  installGovernanceFeature,
  linkGovernanceFeature,
} from "../features/governance/index.js";
import {
  installKnowledgeFeature,
  linkKnowledgeFeature,
} from "../features/knowledge/index.js";
import {
  createSamplesModule,
  installSamplesFeature,
  linkSamplesFeature,
} from "../features/samples/index.js";
import {
  createSurveillanceModule,
  installSurveillanceFeature,
  linkSurveillanceFeature,
} from "../features/surveillance/index.js";

const installers = [
  installCoreSession,
  installCoreApplication,
  installCoreUi,
  installCoreRouter,
  installCoreHttp,
  installSamplesFeature,
  installAnalysisFeature,
  installSurveillanceFeature,
  installKnowledgeFeature,
  installGovernanceFeature,
  installAccessFeature,
];

const linkers = [
  linkCoreSession,
  linkCoreApplication,
  linkCoreUi,
  linkCoreRouter,
  linkCoreHttp,
  linkSamplesFeature,
  linkAnalysisFeature,
  linkSurveillanceFeature,
  linkKnowledgeFeature,
  linkGovernanceFeature,
  linkAccessFeature,
];

export function createApplication() {
  const runtime = {};
  installConstants(runtime);
  installers.forEach((install) => install(runtime));
  linkers.forEach((link) => link(runtime));
  const samples = createSamplesModule(runtime);

  return {
    runtime,
    modules: {
      samples,
      analysis: createAnalysisModule(runtime, {
        getSelectionSnapshot: () => samples.getSelectionSnapshot(),
      }),
      surveillance: createSurveillanceModule(runtime),
      governance: createGovernanceModule(runtime),
      access: createAccessModule(runtime),
    },
  };
}
