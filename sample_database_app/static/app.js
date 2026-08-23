import { createApplication } from "./js/core/composition.js";

const { runtime, modules } = createApplication();

async function start() {
  runtime.state.geneNeighborhoodRuns = runtime.loadGeneNeighborhoodRuns();
  runtime.state.savedCohortViews = runtime.loadCohortViews();
  runtime.setupInformationArchitecture();
  runtime.bindChrome();
  modules.samples.mount();
  runtime.bindModals();
  runtime.bindForms();
  runtime.activateTabFromHash({ skipLoad: true });
  await runtime.loadAll();
  runtime.activateTabFromHash();
}

function reportStartupFailure(error) {
  console.error("Frontend startup failed", error);
  const target = document.getElementById("database-list");
  if (!target) return;
  target.innerHTML = `
    <section class="database-empty-state">
      <strong>工作台启动失败</strong>
      <p>${runtime.escapeHtml(error?.message || "请刷新页面后重试。")}</p>
    </section>
  `;
}

function boot() {
  start().catch(reportStartupFailure);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
