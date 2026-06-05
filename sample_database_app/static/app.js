const state = {
  currentUser: null,
  scope: "main",
  records: [],
  tableTotal: 0,
  tableTotalPages: 1,
  tableHasNext: false,
  sampleSummary: null,
  sampleFacets: null,
  tableLoading: false,
  recordsRequestId: 0,
  recordsAbortController: null,
  tableVirtualScrollTop: 0,
  tableVirtualFrameHeight: 620,
  tableVirtualAnimationFrame: 0,
  pendingTableLoadTimer: 0,
  exportJobPoller: null,
  users: [],
  templates: [],
  submissions: [],
  releases: [],
  logs: [],
  knowledge: null,
  knowledgeProgressTimer: null,
  knowledgeProgressValue: 0,
  pubmlstJob: null,
  pubmlstJobPoller: null,
  search: "",
  archiveFilter: "",
  sortKey: "updated_at",
  sortDirection: "desc",
  columnFilters: {},
  typingFilters: {
    mlstSt: "",
    serotype: "",
  },
  qualityFilters: {
    completenessMin: "",
    contaminationMax: "",
  },
  advancedFilter: {
    logic: "and",
    conditions: [],
  },
  activeColumnFilter: "",
  tablePage: 1,
  logActionFilter: "",
  logTimeFilter: "",
  logSearch: "",
  currentVisibleRecords: [],
  activeKnowledgeTab: "pubmlst",
  knowledgeSearch: "",
  pubmlstVersionsCollapsed: false,
  pendingPubmlstDeleteVersionId: "",
  amrKnowledgeSearch: "",
  amrFilters: {},
  amrSortKey: "gene",
  amrSortDirection: "asc",
  amrPage: 1,
  amrPageSize: 20,
  amrDetailRuleId: "",
  amrImportOpen: false,
  amrImportText: "",
  amrImportMode: "rule_id_upsert",
  amrImportFile: null,
  amrImportResult: null,
  amrImportCompletion: null,
  amrSiteDraftRows: [],
  amrSiteDirty: false,
  amrEditingRuleId: "",
  sampleMetadataExtras: [],
  selectedSampleKeys: new Set(),
  selectedAllMatching: false,
  batchAnalyzing: false,
  batchAnalysisPreviewing: false,
  batchAnalysisPreviewJobId: "",
  batchAnalysisPreviewPoller: null,
  analysisJob: null,
  analysisJobPoller: null,
  analysisJobCompletedSeen: 0,
  analysisJobControlPending: "",
  dismissedTaskCenterKey: "",
  treeJob: null,
  treeJobPoller: null,
  treeRuns: [],
  treeRunsLoaded: false,
  treeRunsLoading: false,
  treeRunSearch: "",
  treeRunFilter: "all",
  geneNeighborhood: null,
  geneNeighborhoodFlipKey: "",
  geneNeighborhoodFlippedRows: new Set(),
  geneNeighborhoodRowAliases: {},
  geneNeighborhoodActiveRowKey: "",
  geneNeighborhoodGenes: [],
  geneNeighborhoodRuns: [],
  geneRunSearch: "",
  geneRunStatusFilter: "all",
  geneNeighborhoodSelectedRecords: [],
  sampleAnalysisResult: null,
  sampleAnalysisDetailKey: "",
  sampleAnalysisPreviousView: "business",
  pendingAnalysisConfirmKey: "",
  pendingBatchAnalysisConfirmToken: "",
  pendingBatchAnalysisConfirmLabel: "",
  treeBuildConfirmResolve: null,
  treeBuildUsesFilteredSelection: false,
  treeAnnotationFields: [
    { key: "mlst_st", label: "ST" },
    { key: "serotype", label: "血清型" },
    { key: "source", label: "来源" },
  ],
  heatmapGroupMode: "sample",
  researchCompareMode: "mlst",
  savedCohortViews: [],
  savedResearchCohorts: [],
  currentQcIssues: [],
  restorePreview: null,
  pendingDeleteSample: null,
  pendingDeleteUser: null,
  pendingAppConfirmResolve: null,
  editingManagedUser: null,
  dismissedDatabaseOperationKey: "",
};

const FIXED_SPECIES_NAME = "Neisseria meningitidis";
const FIXED_PATHOGEN_TYPE = "bacteria";
const FIXED_SAMPLE_TYPE = "fasta";
const FIXED_SUSPECTED_SYNDROME = "脑膜炎/脑膜脑炎";
const FIXED_METADATA = {
  suspected_syndrome: FIXED_SUSPECTED_SYNDROME,
};
const DATABASE_TABLE_PAGE_SIZE = 200;
const DATABASE_TABLE_VIRTUAL_MIN_ROWS = 80;
const DATABASE_TABLE_VIRTUAL_ROW_HEIGHT = 62;
const DATABASE_TABLE_VIRTUAL_OVERSCAN = 8;
const DATABASE_FILTER_DEBOUNCE_MS = 220;
const DISMISSED_DATABASE_OPERATION_STORAGE_KEY = "sampleDatabaseDismissedOperationKey";
const DISMISSED_TASK_CENTER_STORAGE_KEY = "sampleDatabaseDismissedTaskCenterKey";
const DATABASE_ADVANCED_FILTER_FIELDS = [
  ["sample_name", "样本名称", "text"],
  ["genome_id", "基因组编号", "text"],
  ["sample_alias", "样本别名", "text"],
  ["task_name", "任务名称", "text"],
  ["owner", "负责人", "text"],
  ["owner_group", "机构", "text"],
  ["species_name", "物种", "text"],
  ["pathogen_type", "类型", "text"],
  ["mlst_st", "ST", "text"],
  ["serotype_result", "血清型", "text"],
  ["sample_source", "来源", "text"],
  ["collection_date", "采样日期", "text"],
  ["collection_year", "采样年份", "text"],
  ["country", "国家/地区", "text"],
  ["host_info", "宿主信息", "text"],
  ["sample_type", "样本类型", "text"],
  ["sequencing_method", "测序方式", "text"],
  ["metadata_status", "主档状态", "text"],
  ["analysis_status", "分析状态", "text"],
  ["genome_length", "基因组长度", "number"],
  ["q30_rate", "Q30", "number"],
  ["completeness", "完整性", "number"],
  ["contamination", "污染率", "number"],
  ["contig_count", "Contig 数", "number"],
  ["plasmid_count", "质粒数", "number"],
  ["resistance_count", "耐药基因数", "number"],
  ["virulence_count", "毒力基因数", "number"],
  ["resistance_gene_hits", "耐药基因", "text"],
  ["virulence_gene_hits", "毒力基因", "text"],
  ["amr_mutation_hits", "耐药突变", "text"],
  ["note", "备注", "text"],
  ["imported_at", "导入时间", "text"],
  ["updated_at", "更新时间", "text"],
].map(([key, label, type]) => ({ key, label, type }));
const DATABASE_ADVANCED_FILTER_OPS = [
  ["contains", "包含"],
  ["in", "属于"],
  ["not_in", "不属于"],
  ["not_contains", "不包含"],
  ["eq", "等于"],
  ["neq", "不等于"],
  ["starts_with", "开头是"],
  ["ends_with", "结尾是"],
  ["gt", "大于"],
  ["gte", "大于等于"],
  ["lt", "小于"],
  ["lte", "小于等于"],
  ["empty", "为空"],
  ["not_empty", "不为空"],
].map(([key, label]) => ({ key, label }));

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function clearDatabaseSelection() {
  state.selectedSampleKeys.clear();
  state.selectedAllMatching = false;
  state.pendingBatchAnalysisConfirmToken = "";
  state.pendingBatchAnalysisConfirmLabel = "";
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = String(value ?? "");
}

document.addEventListener("DOMContentLoaded", async () => {
  state.geneNeighborhoodRuns = loadGeneNeighborhoodRuns();
  state.savedCohortViews = loadCohortViews();
  bindChrome();
  bindDatabasePanel();
  bindModals();
  bindForms();
  activateTabFromHash({ skipLoad: true });
  await loadAll();
  activateTabFromHash();
});

function bindChrome() {
  document.addEventListener("click", (event) => {
    const dismissTaskCenterButton = event.target.closest("[data-dismiss-task-center]");
    if (dismissTaskCenterButton) {
      dismissTaskCenterCard();
      return;
    }
    const dismissButton = event.target.closest("[data-dismiss-database-operation]");
    if (dismissButton) {
      dismissDatabaseOperationResult();
      return;
    }
    const controlButton = event.target.closest("[data-analysis-job-control]");
    if (controlButton) {
      event.preventDefault();
      controlAnalysisJob(controlButton.dataset.analysisJobControl, controlButton.dataset.analysisJobId);
      return;
    }
    const clickedDropdown = event.target.closest(".action-dropdown");
    $$(".action-dropdown[open]").forEach((dropdown) => {
      if (dropdown !== clickedDropdown) dropdown.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    $$(".action-dropdown[open]").forEach((dropdown) => dropdown.removeAttribute("open"));
  });

  $$(".action-dropdown").forEach((dropdown) => {
    dropdown.addEventListener("toggle", () => {
      if (!dropdown.open) return;
      $$(".action-dropdown[open]").forEach((item) => {
        if (item !== dropdown) item.removeAttribute("open");
      });
    });
  });

  $$(".app-nav-button").forEach((button) => {
    button.addEventListener("click", () => {
      activateMainTab(button.dataset.tabTarget);
      if (button.dataset.tabTarget) window.history.replaceState(null, "", `#${button.dataset.tabTarget}`);
    });
  });

  $("#toggle-sidebar-button")?.addEventListener("click", () => {
    const shell = $(".app-window");
    shell?.classList.toggle("sidebar-collapsed");
  });

  $("#logout-button")?.addEventListener("click", async () => {
    await requestJson("/api/logout", { method: "POST", body: {} });
    window.location.href = "/login";
  });

}

function activateMainTab(tabTarget, options = {}) {
  if (!tabTarget) return;
  const targetPanel = $(`#${tabTarget}`);
  if (!targetPanel || targetPanel.hidden) return;
  $$(".app-nav-button").forEach((item) => item.classList.toggle("active", item.dataset.tabTarget === tabTarget));
  $$(".tab-panel").forEach((item) => {
    if (!item.hidden) item.classList.toggle("active", item.id === tabTarget);
  });
  if (tabTarget === "phylogeny-tab" && !options.skipLoad) {
    renderTreeJobProgress(state.treeJob);
    loadActiveTreeJob();
    loadTreeRuns({ showLoading: !state.treeRunsLoaded });
  }
  if (tabTarget === "gene-neighborhood-tab") {
    renderGeneNeighborhoodRuns();
  }
}

function activateTabFromHash(options = {}) {
  const tabTarget = window.location.hash.replace(/^#/, "");
  if (tabTarget && $(`#${tabTarget}`)) {
    activateMainTab(tabTarget, options);
  }
}

function bindDatabasePanel() {
  $("#refresh-database-button")?.addEventListener("click", loadAll);
  $("#refresh-database-button-title")?.addEventListener("click", loadAll);
  $("#refresh-knowledge-button")?.addEventListener("click", loadKnowledge);
  $("#update-pubmlst-button")?.addEventListener("click", updatePubmlstKnowledge);

  $$(".database-section-tab").forEach((button) => {
    button.addEventListener("click", () => {
      closeSampleAnalysisDetail();
      activateDatabaseSection(button.dataset.databaseSection);
      renderStats();
    });
  });

  $$(".database-sample-view-tab").forEach((button) => {
    button.addEventListener("click", () => {
      closeSampleAnalysisDetail();
      $$(".database-sample-view-tab").forEach((item) => item.classList.remove("active"));
      $$(".database-sample-view-panel").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      $(`#database-sample-view-${button.dataset.databaseSampleView}`)?.classList.add("active");
      if (button.dataset.databaseSampleView === "governance") renderSubmissionsInline();
    });
  });

  $$(".database-library-tab").forEach((button) => {
    button.addEventListener("click", async () => {
      state.scope = button.dataset.databaseLibrary || "main";
      clearDatabaseSelection();
      resetDatabaseTableWindow();
      $$(".database-library-tab").forEach((item) => item.classList.toggle("active", item === button));
      await loadResearchCohorts();
      await loadRecords();
      await loadLatestAnalysisJob();
    });
  });

  bindComposedInput($("#database-search"), (input) => {
    state.search = input.value.trim().toLowerCase();
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  });

  $("#database-archive-filter-select")?.addEventListener("change", (event) => {
    state.archiveFilter = event.target.value;
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  });

  bindTypingFilterInput($("#database-mlst-st-filter"), "mlstSt");
  bindTypingFilterInput($("#database-serotype-filter"), "serotype");
  bindQualityFilterInput($("#database-completeness-min"), "completenessMin");
  bindQualityFilterInput($("#database-contamination-max"), "contaminationMax");
  renderAdvancedFilterBuilder();
  bindAdvancedFilterBuilder();

  $("#database-clear-filters-button")?.addEventListener("click", () => {
    state.search = "";
    state.archiveFilter = "";
    state.columnFilters = {};
    state.typingFilters = { mlstSt: "", serotype: "" };
    state.qualityFilters = { completenessMin: "", contaminationMax: "" };
    state.advancedFilter = { logic: "and", conditions: [] };
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    $("#database-search").value = "";
    $("#database-archive-filter-select").value = "";
    setValue("database-mlst-st-filter", "");
    setValue("database-serotype-filter", "");
    setValue("database-completeness-min", "");
    setValue("database-contamination-max", "");
    renderAdvancedFilterBuilder();
    loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  });

  $("#database-cohort-view-bar")?.addEventListener("click", async (event) => {
    const saveButton = event.target.closest("[data-cohort-view-save]");
    if (saveButton) {
      saveCurrentCohortView();
      return;
    }
    const applyButton = event.target.closest("[data-cohort-view-apply]");
    if (applyButton) {
      await applySelectedCohortView();
      return;
    }
    const deleteButton = event.target.closest("[data-cohort-view-delete]");
    if (deleteButton) {
      deleteSelectedCohortView();
      return;
    }
    const saveCohortButton = event.target.closest("[data-research-cohort-save]");
    if (saveCohortButton) {
      await saveCurrentResearchCohort();
      return;
    }
    const applyCohortButton = event.target.closest("[data-research-cohort-apply]");
    if (applyCohortButton) {
      applySelectedResearchCohort();
      return;
    }
    const deleteCohortButton = event.target.closest("[data-research-cohort-delete]");
    if (deleteCohortButton) {
      await deleteSelectedResearchCohort();
    }
  });

  $("#database-cohort-view-bar")?.addEventListener("change", async (event) => {
    if (event.target?.id === "database-cohort-view-select") {
      await applySelectedCohortView();
    }
    if (event.target?.id === "database-research-cohort-select") {
      applySelectedResearchCohort();
    }
  });

  $("#knowledge-base-content")?.addEventListener("input", (event) => {
    if (event.target?.dataset?.amrField) {
      updateAmrSiteDraftField(event.target);
      return;
    }
    if (event.target?.id === "amr-import-text") {
      state.amrImportText = event.target.value;
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      return;
    }
    if (event.target?.id === "knowledge-locus-search") {
      state.knowledgeSearch = event.target.value.trim().toLowerCase();
    } else if (event.target?.id === "knowledge-amr-search") {
      state.amrKnowledgeSearch = event.target.value.trim().toLowerCase();
    } else {
      return;
    }
    renderKnowledge();
  });
  $("#knowledge-base-content")?.addEventListener("change", (event) => {
    if (event.target?.dataset?.amrField) {
      updateAmrSiteDraftField(event.target);
      return;
    }
    if (event.target?.dataset?.amrFilter) {
      state.amrFilters[event.target.dataset.amrFilter] = event.target.value;
      state.amrPage = 1;
      renderKnowledge();
      return;
    }
    if (event.target?.id === "amr-import-mode") {
      state.amrImportMode = event.target.value || "rule_id_upsert";
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      renderKnowledge();
      return;
    }
    if (event.target?.id === "amr-import-file") {
      loadAmrImportFile(event.target);
      return;
    }
    if (event.target?.id === "amr-page-size") {
      state.amrPageSize = Number(event.target.value || 20);
      state.amrPage = 1;
      renderKnowledge();
    }
  });
  $("#knowledge-base-content")?.addEventListener("click", (event) => {
    const dismissKnowledgeOperationButton = event.target.closest("[data-dismiss-knowledge-operation]");
    if (dismissKnowledgeOperationButton) {
      clearKnowledgeOperationResult();
      return;
    }
    const button = event.target.closest("[data-knowledge-tab]");
    if (button) {
      state.activeKnowledgeTab = button.dataset.knowledgeTab || "pubmlst";
      renderKnowledge();
      return;
    }
    const updatePubmlstButton = event.target.closest("[data-pubmlst-update]");
    if (updatePubmlstButton) {
      updatePubmlstKnowledge();
      return;
    }
    const refreshPubmlstButton = event.target.closest("[data-pubmlst-refresh]");
    if (refreshPubmlstButton) {
      loadKnowledge();
      return;
    }
    const snapshotPubmlstButton = event.target.closest("[data-pubmlst-snapshot]");
    if (snapshotPubmlstButton) {
      createPubmlstSnapshot();
      return;
    }
    const togglePubmlstVersionsButton = event.target.closest("[data-pubmlst-version-toggle]");
    if (togglePubmlstVersionsButton) {
      state.pubmlstVersionsCollapsed = !state.pubmlstVersionsCollapsed;
      renderKnowledge();
      return;
    }
    const restorePubmlstButton = event.target.closest("[data-pubmlst-restore]");
    if (restorePubmlstButton) {
      restorePubmlstSnapshot(restorePubmlstButton.dataset.pubmlstRestore || "");
      return;
    }
    const deleteFoldedPubmlstButton = event.target.closest("[data-pubmlst-delete-folded]");
    if (deleteFoldedPubmlstButton) {
      deleteFoldedPubmlstSnapshots(deleteFoldedPubmlstButton.dataset.pubmlstDeleteFolded || "");
      return;
    }
    const confirmDeletePubmlstButton = event.target.closest("[data-pubmlst-delete-confirm]");
    if (confirmDeletePubmlstButton) {
      deletePubmlstSnapshot(confirmDeletePubmlstButton.dataset.pubmlstDeleteConfirm || "");
      return;
    }
    const cancelDeletePubmlstButton = event.target.closest("[data-pubmlst-delete-cancel]");
    if (cancelDeletePubmlstButton) {
      state.pendingPubmlstDeleteVersionId = "";
      renderKnowledge();
      return;
    }
    const deletePubmlstButton = event.target.closest("[data-pubmlst-delete]");
    if (deletePubmlstButton) {
      state.pendingPubmlstDeleteVersionId = deletePubmlstButton.dataset.pubmlstDelete || "";
      renderKnowledge();
      return;
    }
    const searchButton = event.target.closest("[data-amr-search-submit]");
    if (searchButton) {
      state.amrKnowledgeSearch = ($("#knowledge-amr-search")?.value || "").trim().toLowerCase();
      state.amrPage = 1;
      renderKnowledge();
      return;
    }
    const resetButton = event.target.closest("[data-amr-reset-filters]");
    if (resetButton) {
      state.amrKnowledgeSearch = "";
      state.amrFilters = {};
      state.amrPage = 1;
      renderKnowledge();
      return;
    }
    const clearFilterButton = event.target.closest("[data-amr-filter-clear]");
    if (clearFilterButton) {
      delete state.amrFilters[clearFilterButton.dataset.amrFilterClear];
      state.amrPage = 1;
      renderKnowledge();
      return;
    }
    const sortButton = event.target.closest("[data-amr-sort]");
    if (sortButton) {
      const key = sortButton.dataset.amrSort || "gene";
      state.amrSortDirection = state.amrSortKey === key && state.amrSortDirection === "asc" ? "desc" : "asc";
      state.amrSortKey = key;
      renderKnowledge();
      return;
    }
    const pageButton = event.target.closest("[data-amr-page]");
    if (pageButton) {
      state.amrPage = Math.max(1, Number(pageButton.dataset.amrPage || 1));
      renderKnowledge();
      return;
    }
    const detailButton = event.target.closest("[data-amr-detail-open]");
    if (detailButton) {
      state.amrDetailRuleId = detailButton.dataset.amrDetailOpen || "";
      renderKnowledge();
      return;
    }
    const detailCloseButton = event.target.closest("[data-amr-detail-close]");
    if (detailCloseButton) {
      state.amrDetailRuleId = "";
      renderKnowledge();
      return;
    }
    const detailEditButton = event.target.closest("[data-amr-detail-edit]");
    if (detailEditButton) {
      state.amrEditingRuleId = detailEditButton.dataset.amrDetailEdit || state.amrDetailRuleId || "";
      renderKnowledge();
      return;
    }
    const copyButton = event.target.closest("[data-amr-rule-copy]");
    if (copyButton) {
      copyAmrSiteDraftRow(copyButton.dataset.amrRuleCopy);
      return;
    }
    const historyButton = event.target.closest("[data-amr-rule-history]");
    if (historyButton) {
      showToast("变更历史将随版本审计记录一起展示。");
      return;
    }
    const exportButton = event.target.closest("[data-amr-export]");
    if (exportButton) {
      exportAmrSiteRows();
      return;
    }
    const importButton = event.target.closest("[data-amr-import-open]");
    if (importButton) {
      state.amrImportOpen = true;
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      renderKnowledge();
      return;
    }
    const importCloseButton = event.target.closest("[data-amr-import-close]");
    if (importCloseButton) {
      state.amrImportOpen = false;
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      renderKnowledge();
      return;
    }
    const importModeButton = event.target.closest("[data-amr-import-mode]");
    if (importModeButton) {
      state.amrImportMode = importModeButton.dataset.amrImportMode || "rule_id_upsert";
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      renderKnowledge();
      return;
    }
    const templateButton = event.target.closest("[data-amr-import-template]");
    if (templateButton) {
      downloadAmrImportTemplate(templateButton.dataset.amrImportTemplate || "csv");
      return;
    }
    const removeFileButton = event.target.closest("[data-amr-import-remove-file]");
    if (removeFileButton) {
      state.amrImportFile = null;
      state.amrImportText = "";
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      renderKnowledge();
      return;
    }
    const errorReportButton = event.target.closest("[data-amr-import-error-report]");
    if (errorReportButton) {
      downloadAmrImportErrorReport();
      return;
    }
    const resultBackButton = event.target.closest("[data-amr-import-back]");
    if (resultBackButton) {
      state.amrImportOpen = false;
      state.amrImportResult = null;
      state.amrImportCompletion = null;
      renderKnowledge();
      return;
    }
    const importPreviewButton = event.target.closest("[data-amr-import-preview]");
    if (importPreviewButton) {
      previewAmrImport();
      return;
    }
    const importApplyButton = event.target.closest("[data-amr-import-apply]");
    if (importApplyButton) {
      applyAmrImport({ save: false });
      return;
    }
    const importSaveButton = event.target.closest("[data-amr-import-save]");
    if (importSaveButton) {
      applyAmrImport({ save: true });
      return;
    }
    const addButton = event.target.closest("[data-amr-rule-add]");
    if (addButton) {
      addAmrSiteDraftRow();
      return;
    }
    const openButton = event.target.closest("[data-amr-rule-open]");
    if (openButton) {
      openAmrSiteEditor(openButton.dataset.amrRuleOpen);
      return;
    }
    const closeButton = event.target.closest("[data-amr-rule-close]");
    if (closeButton) {
      closeAmrSiteEditor();
      return;
    }
    const deleteButton = event.target.closest("[data-amr-rule-delete]");
    if (deleteButton) {
      deleteAmrSiteDraftRow(deleteButton.dataset.amrRuleDelete);
      return;
    }
    const saveButton = event.target.closest("[data-amr-rule-save]");
    if (saveButton) {
      saveAmrSiteRules();
      return;
    }
    const rowButton = event.target.closest("[data-amr-row-open]");
    if (rowButton && !event.target.closest("button,a,summary,details,input,select,textarea")) {
      state.amrDetailRuleId = rowButton.dataset.amrRowOpen || "";
      renderKnowledge();
    }
  });
  $("#knowledge-base-content")?.addEventListener("dragover", (event) => {
    if (!event.target.closest("[data-amr-file-drop]")) return;
    event.preventDefault();
  });
  $("#knowledge-base-content")?.addEventListener("drop", (event) => {
    if (!event.target.closest("[data-amr-file-drop]")) return;
    event.preventDefault();
    loadAmrImportDroppedFile(event.dataTransfer?.files?.[0]);
  });

  $("#database-monitor-content")?.addEventListener("click", (event) => {
    const heatmapButton = event.target.closest("[data-heatmap-group-mode]");
    if (heatmapButton) {
      state.heatmapGroupMode = heatmapButton.dataset.heatmapGroupMode || "sample";
      renderStats();
      return;
    }
    const compareButton = event.target.closest("[data-research-compare-mode]");
    if (compareButton) {
      state.researchCompareMode = compareButton.dataset.researchCompareMode || "mlst";
      renderStats();
      return;
    }
    const qcButton = event.target.closest("[data-qc-issue-focus]");
    if (!qcButton) return;
    focusCohortQcIssue(qcButton.dataset.qcIssueFocus);
    renderStats();
  });
}

function activateDatabaseSection(sectionId) {
  if (!sectionId) return;
  $$(".database-section-tab").forEach((item) => item.classList.toggle("active", item.dataset.databaseSection === sectionId));
  $$(".database-section-panel").forEach((item) => item.classList.toggle("active", item.id === sectionId));
}

function bindModals() {
  bindOpenClose("open-local-import-modal", "database-local-import-modal", ["close-database-local-import-modal", "cancel-database-local-import", "database-local-import-backdrop"], () => {
    $("#database-local-import-form")?.reset();
    renderMetadataEditor("#database-local-metadata-rows", []);
  });
  bindOpenClose("open-batch-import-modal", "database-batch-import-modal", ["close-database-batch-import-modal", "cancel-database-batch-import", "database-batch-import-backdrop"]);
  bindOpenClose(null, "database-batch-complete-modal", ["close-database-batch-complete-modal", "cancel-database-batch-complete", "database-batch-complete-backdrop"]);
  bindOpenClose("open-database-release-modal", "database-release-modal", ["close-database-release-modal", "cancel-database-release", "database-release-backdrop"], renderReleaseSummary);
  bindOpenClose("open-database-release-modal-secondary", "database-release-modal", ["close-database-release-modal", "cancel-database-release", "database-release-backdrop"], renderReleaseSummary);
  bindOpenClose(null, "database-restore-modal", ["close-database-restore-modal", "cancel-database-restore", "database-restore-backdrop"]);
  bindOpenClose(null, "database-sample-modal", ["close-database-sample-modal", "cancel-database-sample", "database-sample-backdrop"]);
  bindOpenClose(null, "database-delete-modal", ["close-database-delete-modal", "cancel-database-delete", "database-delete-backdrop"]);
  bindOpenClose(null, "user-delete-modal", ["close-user-delete-modal", "cancel-user-delete", "user-delete-backdrop"]);
  ["close-app-confirm-modal", "cancel-app-confirm", "app-confirm-backdrop"].forEach((id) => {
    $(`#${id}`)?.addEventListener("click", () => resolveAppConfirm(false));
  });
  $("#confirm-app-confirm")?.addEventListener("click", () => resolveAppConfirm(true));
  bindOpenClose(null, "database-analysis-result-modal", ["close-database-analysis-result-modal", "database-analysis-result-backdrop"]);
  bindOpenClose("open-user-management-modal", "user-management-modal", ["close-user-management-modal", "cancel-user-management-modal", "user-management-backdrop"], prepareCreateUserModal);
  bindOpenClose(null, "database-tree-modal", ["close-database-tree-modal", "cancel-database-tree", "database-tree-backdrop"]);
  bindOpenClose(null, "database-gene-neighborhood-modal", ["close-database-gene-neighborhood-modal", "cancel-database-gene-neighborhood", "database-gene-neighborhood-backdrop"]);
  ["close-database-tree-confirm-modal", "cancel-database-tree-confirm", "database-tree-confirm-backdrop"].forEach((id) => {
    $(`#${id}`)?.addEventListener("click", () => resolveTreeBuildConfirmation(false));
  });

  $("#download-batch-template-csv")?.addEventListener("click", () => window.open("/api/database/import-template?format=csv", "_blank", "noopener"));
  $("#download-batch-template-tsv")?.addEventListener("click", () => window.open("/api/database/import-template?format=tsv", "_blank", "noopener"));
  $("#refresh-tree-runs")?.addEventListener("click", () => loadTreeRuns({ force: true, showLoading: true }));
  $("#refresh-gene-neighborhood-runs")?.addEventListener("click", renderGeneNeighborhoodRuns);
  bindComposedInput($("#tree-run-search"), (input) => {
    state.treeRunSearch = input.value.trim();
    renderTreeRuns();
  });
  $("#tree-run-filter")?.addEventListener("change", (event) => {
    state.treeRunFilter = event.target.value || "all";
    renderTreeRuns();
  });
  bindComposedInput($("#gene-run-search"), (input) => {
    state.geneRunSearch = input.value.trim();
    renderGeneNeighborhoodRuns();
  });
  $("#gene-run-status-filter")?.addEventListener("change", (event) => {
    state.geneRunStatusFilter = event.target.value || "all";
    renderGeneNeighborhoodRuns();
  });

  document.querySelectorAll('input[name="database_tree_data_mode"], input[name="database_tree_method"]').forEach((input) => input.addEventListener("change", updateTreeModeUI));
  $("#reset-database-tree")?.addEventListener("click", resetTreeParameters);
  $("#save-database-tree-template")?.addEventListener("click", () => showToast("参数模板保存将随任务模板功能开放。"));
  bindComposedInput($("#database_tree_locus"), renderTreeLocusSuggestions);
  $("#database_tree_locus")?.addEventListener("input", updateTreeModeUI);
  $("#database_tree_annotation_picker")?.addEventListener("change", handleTreeAnnotationPickerChange);
  $("#database-tree-annotation-list")?.addEventListener("click", handleTreeAnnotationListClick);
  $("#database-tree-locus-suggestions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tree-locus-suggestion]");
    if (!button) return;
    setValue("database_tree_locus", button.dataset.treeLocusSuggestion || "");
    renderTreeLocusSuggestions();
    updateTreeModeUI();
  });
  bindComposedInput($("#database_gene_neighborhood_center"), () => {
    renderGeneNeighborhoodSuggestions();
    syncGeneNeighborhoodTitleFromCenter();
  });
  $("#database_gene_neighborhood_title")?.addEventListener("input", (event) => {
    event.target.dataset.autoTitle = "false";
  });
  $("#database-gene-neighborhood-suggestions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gene-neighborhood-suggestion]");
    if (!button) return;
    setValue("database_gene_neighborhood_center", button.dataset.geneNeighborhoodSuggestion || "");
    syncGeneNeighborhoodTitleFromCenter(true);
    renderGeneNeighborhoodSuggestions();
  });
  $("#database_gene_neighborhood_sort")?.addEventListener("change", () => {
    if (state.geneNeighborhood) rerenderGeneNeighborhoodInPlace();
  });
  $("#database-gene-neighborhood-form")?.addEventListener("submit", submitGeneNeighborhoodForm);
  $("#export-gene-neighborhood-svg")?.addEventListener("click", () => exportGeneNeighborhood("svg"));
  $("#export-gene-neighborhood-png")?.addEventListener("click", () => exportGeneNeighborhood("png"));
  ["#database-analysis-result-content", "#database-analysis-detail-content"].forEach((selector) => {
    $(selector)?.addEventListener("click", handleSampleResultAction);
    $(selector)?.addEventListener("input", handleSampleResultFilter);
  });
  $("#database-gene-neighborhood-history-list")?.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-gene-run-delete]");
    if (deleteButton) {
      deleteGeneNeighborhoodRun(deleteButton.dataset.geneRunDelete || "");
      return;
    }
    const button = event.target.closest("[data-gene-run-open]");
    if (!button) return;
    const run = state.geneNeighborhoodRuns.find((item) => item.id === button.dataset.geneRunOpen);
    if (!run?.result) return;
    state.geneNeighborhood = run.result;
    state.geneNeighborhood.title = run.title || state.geneNeighborhood.title || defaultGeneNeighborhoodTitle(run.centerGene || run.result.center_gene);
    setValue("database_gene_neighborhood_title", state.geneNeighborhood.title);
    setValue("database_gene_neighborhood_center", run.centerGene || run.result.center_gene || "");
    setValue("database_gene_neighborhood_flank", String(run.flankBp || run.result.flank_bp || 10000));
    setValue("database_gene_neighborhood_sort", run.sortMode || "selection");
    setValue("database_gene_neighborhood_identity", String(run.identityThreshold || run.result.blast_identity_threshold || 80));
    renderGeneNeighborhood(run.result);
    toggleGeneNeighborhoodExport(true);
  });
  $("#database-tree-history-list")?.addEventListener("click", (event) => {
    const openLink = event.target.closest("[data-tree-run-open]");
    if (openLink) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) return;
      event.preventDefault();
      openLink.textContent = "打开中...";
      openLink.setAttribute("aria-busy", "true");
      openLink.classList.add("is-loading");
      openLink.style.pointerEvents = "none";
      window.setTimeout(() => {
        window.location.href = openLink.href;
      }, 120);
      return;
    }
    const deleteButton = event.target.closest("[data-tree-run-delete]");
    if (!deleteButton) return;
    deleteTreeRun(deleteButton.dataset.treeRunDelete || "");
  });
  $("#database-tree-job-list")?.addEventListener("click", (event) => {
    const cancelButton = event.target.closest("[data-tree-job-cancel]");
    if (!cancelButton) return;
    cancelTreeJob(cancelButton.dataset.treeJobCancel || "");
  });
}

function bindOpenClose(openId, modalId, closeIds, beforeOpen) {
  const openButton = openId ? $(`#${openId}`) : null;
  const modal = $(`#${modalId}`);
  openButton?.addEventListener("click", () => {
    beforeOpen?.();
    openModal(modal);
  });
  closeIds.forEach((id) => $(`#${id}`)?.addEventListener("click", () => closeModal(modal)));
}

function bindComposedInput(input, onCommit) {
  if (!input) return;
  input.addEventListener("compositionstart", () => {
    input.dataset.composing = "true";
  });
  input.addEventListener("compositionend", () => {
    input.dataset.composing = "";
    onCommit(input);
  });
  input.addEventListener("input", (event) => {
    if (event.isComposing || input.dataset.composing === "true") return;
    onCommit(input);
  });
}

function scheduleDatabaseTableLoad(options = {}) {
  window.clearTimeout(state.pendingTableLoadTimer);
  state.pendingTableLoadTimer = window.setTimeout(() => {
    state.pendingTableLoadTimer = 0;
    loadRecords(options);
  }, DATABASE_FILTER_DEBOUNCE_MS);
}

function bindForms() {
  $("#database-local-import-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = collectLocalImportPayload();
    const result = await requestJson("/api/database/local-import", { method: "POST", body: payload });
    renderOperationResult("本地样本导入完成", `已写入 ${result.imported_count || 0} 个样本。`);
    closeModal($("#database-local-import-modal"));
    showToast("本地样本已导入");
    await loadRecords();
  });

  $("#database-batch-import-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const file = $("#database_batch_import_file")?.files?.[0];
    if (!file) {
      renderOperationError("批量导入失败", "请先选择 CSV / TSV 文件。");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("library_scope", state.scope);
    const result = await requestJson("/api/database/batch-import", { method: "POST", formData });
    const skipped = Number(result.skipped_count || 0);
    renderOperationResult("批量样本导入完成", skipped ? `成功 ${result.imported_count || 0} 个，跳过 ${skipped} 个。` : "所有可导入记录已写入样本数据库。", result.skipped);
    closeModal($("#database-batch-import-modal"));
    await loadRecords();
  });

  $("#database-batch-complete-form")?.addEventListener("submit", submitBatchCompleteForm);

  $("#database-sample-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sampleKey = $("#database_sample_key").value;
    await requestJson(`/api/database/samples/${encodeURIComponent(sampleKey)}`, { method: "PUT", body: collectSampleEditPayload() });
    closeModal($("#database-sample-modal"));
    renderOperationResult("样本信息已保存", "主档和样本字段已更新。");
    await loadRecords();
  });

  $("#database-release-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await requestJson("/api/database/releases", {
      method: "POST",
      body: {
        version_label: $("#database_release_version_label").value.trim(),
        note: $("#database_release_note").value.trim(),
      },
    });
    closeModal($("#database-release-modal"));
    showToast("主数据库版本已发布");
    await loadGovernance();
  });

  $("#database-tree-form")?.addEventListener("submit", submitTreeForm);
  $("#confirm-database-tree-submit")?.addEventListener("click", () => resolveTreeBuildConfirmation(true));

  $("#database-dictionary-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const result = await requestJson("/api/database/metadata-templates", { method: "PUT", body: { items: collectTemplateRows() } });
    state.templates = result.items || [];
    renderDictionary();
    renderOperationResult("标准词表已保存", "后续导入和样本编辑会使用新的字段配置。");
  });

  $("#add-template-row")?.addEventListener("click", () => {
    state.templates.push({ key: "", label: "", type: "text", requirement: "", options: [] });
    renderDictionary();
  });

  $("#confirm-database-restore")?.addEventListener("click", confirmRestoreRelease);
  $("#database-delete-form")?.addEventListener("submit", confirmDeleteSample);
  $("#user-management-form")?.addEventListener("submit", submitManagedUserForm);
  $("#user-delete-form")?.addEventListener("submit", confirmDeleteManagedUser);
}

function bindTypingFilterInput(input, key) {
  bindComposedInput(input, (currentInput) => {
    state.typingFilters[key] = String(currentInput.value || "").trim();
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  });
}

function bindQualityFilterInput(input, key) {
  bindComposedInput(input, (currentInput) => {
    state.qualityFilters[key] = String(currentInput.value || "").trim();
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  });
}

function bindAdvancedFilterBuilder() {
  const builder = $("#database-advanced-filter-builder");
  if (!builder) return;
  builder.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-advanced-filter-add]");
    const removeButton = event.target.closest("[data-advanced-filter-remove]");
    if (addButton) {
      addAdvancedFilterCondition();
      return;
    }
    const suggestButton = event.target.closest("[data-advanced-filter-suggest]");
    if (suggestButton) {
      const row = suggestButton.closest("[data-advanced-filter-index]");
      const input = row?.querySelector("[data-advanced-filter-value]");
      if (!row || !input) return;
      input.value = mergeAdvancedFilterSuggestedValue(input.value, suggestButton.dataset.advancedFilterSuggest || "");
      updateAdvancedFilterCondition(row, { debounce: true });
      return;
    }
    if (removeButton) {
      const index = Number(removeButton.dataset.advancedFilterRemove || -1);
      state.advancedFilter.conditions = (state.advancedFilter.conditions || []).filter((_, itemIndex) => itemIndex !== index);
      clearDatabaseSelection();
      resetDatabaseTableWindow();
      renderAdvancedFilterBuilder();
      loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
    }
  });
  builder.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-advanced-filter-logic]")) {
      state.advancedFilter.logic = target.value === "or" ? "or" : "and";
      clearDatabaseSelection();
      resetDatabaseTableWindow();
      scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
      renderAdvancedFilterBuilder();
      return;
    }
    const row = target.closest("[data-advanced-filter-index]");
    if (!row) return;
    updateAdvancedFilterCondition(row);
  });
  builder.addEventListener("input", (event) => {
    const target = event.target;
    if (!target.matches("[data-advanced-filter-value]")) return;
    const row = target.closest("[data-advanced-filter-index]");
    if (!row) return;
    updateAdvancedFilterCondition(row, { debounce: true });
  });
}

function addAdvancedFilterCondition() {
  const defaultField = DATABASE_ADVANCED_FILTER_FIELDS[0]?.key || "sample_name";
  state.advancedFilter.conditions = [...(state.advancedFilter.conditions || []), { field: defaultField, op: "contains", value: "" }];
  renderAdvancedFilterBuilder();
  const rows = $$("#database-advanced-filter-builder [data-advanced-filter-index]");
  rows[rows.length - 1]?.querySelector("[data-advanced-filter-value]")?.focus();
}

function updateAdvancedFilterCondition(row, options = {}) {
  const index = Number(row.dataset.advancedFilterIndex || -1);
  if (index < 0) return;
  const conditions = [...(state.advancedFilter.conditions || [])];
  const current = conditions[index] || {};
  const field = row.querySelector("[data-advanced-filter-field]")?.value || current.field || "sample_name";
  const op = row.querySelector("[data-advanced-filter-op]")?.value || current.op || "contains";
  const value = row.querySelector("[data-advanced-filter-value]")?.value || "";
  conditions[index] = { field, op, value };
  state.advancedFilter.conditions = conditions;
  clearDatabaseSelection();
  resetDatabaseTableWindow();
  if (options.debounce) {
    scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  } else {
    renderAdvancedFilterBuilder();
    loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  }
}

function renderAdvancedFilterBuilder() {
  const target = $("#database-advanced-filter-builder");
  if (!target) return;
  const filter = advancedFilterUiState();
  const conditions = filter.conditions;
  const activeCount = normalizedAdvancedFilterState().conditions.length;
  target.innerHTML = `
    <details class="database-advanced-filter-panel" ${conditions.length ? "open" : ""}>
      <summary>
        <span>高级筛选</span>
        <strong>${activeCount ? `${activeCount} 个有效条件 · ${filter.logic === "or" ? "任一满足" : "全部满足"}` : "任意字段组合筛选"}</strong>
        <b aria-hidden="true">▾</b>
      </summary>
      <div class="database-advanced-filter-body">
        <div class="database-advanced-filter-controls">
          <label>
            <span>条件关系</span>
            <select data-advanced-filter-logic>
              <option value="and" ${filter.logic === "and" ? "selected" : ""}>全部满足（和）</option>
              <option value="or" ${filter.logic === "or" ? "selected" : ""}>任一满足（或）</option>
            </select>
          </label>
          <button class="database-action-button database-action-button-primary" type="button" data-advanced-filter-add>添加条件</button>
        </div>
        <div class="database-advanced-filter-rows">
          ${conditions.length ? conditions.map(renderAdvancedFilterConditionRow).join("") : `
            <div class="database-advanced-filter-empty">
              <strong>还没有组合条件</strong>
              <span>添加条件后，可以按样本表内任意已有字段进行“和 / 或”组合筛选。</span>
            </div>
          `}
        </div>
      </div>
    </details>
  `;
}

function renderAdvancedFilterConditionRow(condition, index) {
  const field = advancedFilterField(condition.field);
  const valueDisabled = ["empty", "not_empty"].includes(condition.op);
  const fields = advancedFilterFields();
  const suggestions = advancedFilterSuggestions(condition.field);
  return `
    <div class="database-advanced-filter-row" data-advanced-filter-index="${index}">
      <select data-advanced-filter-field aria-label="筛选字段">
        ${fields.map((item) => `<option value="${escapeAttr(item.key)}" ${item.key === condition.field ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}
      </select>
      <select data-advanced-filter-op aria-label="筛选条件">
        ${DATABASE_ADVANCED_FILTER_OPS.map((item) => `<option value="${escapeAttr(item.key)}" ${item.key === condition.op ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}
      </select>
      <div class="database-advanced-filter-value-cell">
        <input data-advanced-filter-value type="${field.type === "number" ? "number" : "text"}" step="any" value="${escapeAttr(condition.value || "")}" placeholder="${escapeAttr(advancedFilterValuePlaceholder(condition))}" ${valueDisabled ? "disabled" : ""} list="${suggestions.length ? `advanced-filter-options-${index}` : ""}">
        ${suggestions.length ? `
          <datalist id="advanced-filter-options-${index}">
            ${suggestions.map((item) => `<option value="${escapeAttr(item.value)}">${escapeHtml(item.label)}</option>`).join("")}
          </datalist>
          <div class="database-advanced-filter-suggestions" aria-label="候选值">
            ${suggestions.slice(0, 8).map((item) => `<button type="button" data-advanced-filter-suggest="${escapeAttr(item.value)}">${escapeHtml(item.label)}</button>`).join("")}
          </div>
        ` : ""}
      </div>
      <button class="database-action-button database-action-button-subtle" type="button" data-advanced-filter-remove="${index}" aria-label="删除条件">删除</button>
    </div>
  `;
}

function normalizedAdvancedFilterState() {
  const logic = state.advancedFilter?.logic === "or" ? "or" : "and";
  const conditions = (state.advancedFilter?.conditions || [])
    .map((condition) => ({
      field: advancedFilterField(condition.field).key,
      op: advancedFilterOp(condition.op).key,
      value: String(condition.value || "").trim(),
    }))
    .filter((condition) => ["empty", "not_empty"].includes(condition.op) || condition.value);
  return { logic, conditions };
}

function advancedFilterUiState() {
  const logic = state.advancedFilter?.logic === "or" ? "or" : "and";
  const conditions = (state.advancedFilter?.conditions || []).map((condition) => ({
    field: advancedFilterField(condition.field).key,
    op: advancedFilterOp(condition.op).key,
    value: String(condition.value || ""),
  }));
  return { logic, conditions };
}

function advancedFilterField(key) {
  return advancedFilterFields().find((item) => item.key === key) || DATABASE_ADVANCED_FILTER_FIELDS[0];
}

function advancedFilterOp(key) {
  return DATABASE_ADVANCED_FILTER_OPS.find((item) => item.key === key) || DATABASE_ADVANCED_FILTER_OPS[0];
}

function advancedFilterValuePlaceholder(condition) {
  if (["empty", "not_empty"].includes(condition.op)) return "无需填写";
  if (["in", "not_in"].includes(condition.op)) return "多个值用逗号分隔，例如 B,C";
  const field = advancedFilterField(condition.field);
  if (field.type === "number") return "输入数字";
  return "输入值";
}

function advancedFilterSuggestions(fieldKey) {
  const facetKey = advancedFilterFacetKey(fieldKey);
  if (!facetKey) return [];
  const values = state.sampleFacets?.[facetKey] || [];
  return values
    .map((item) => ({
      value: String(item.value || item.label || "").trim(),
      label: `${item.label || item.value || ""}${Number(item.count || 0) ? ` · ${formatNumber(item.count)}` : ""}`,
      count: Number(item.count || 0),
    }))
    .filter((item) => item.value)
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value, "zh-CN"))
    .slice(0, 24);
}

function advancedFilterFacetKey(fieldKey) {
  const mapping = {
    mlst_st: "mlst_st",
    serotype_result: "serotype",
    sample_source: "source",
    collection_year: "year",
    owner: "owner",
    owner_group: "institution",
    metadata_status: "metadata_status",
    analysis_status: "analysis_status",
  };
  return mapping[fieldKey] || "";
}

function mergeAdvancedFilterSuggestedValue(currentValue, nextValue) {
  const next = String(nextValue || "").trim();
  if (!next) return String(currentValue || "");
  const values = String(currentValue || "")
    .split(/[,，、\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
  if (!values.some((item) => item.toLowerCase() === next.toLowerCase())) {
    values.push(next);
  }
  return values.join(",");
}

function advancedFilterFields() {
  const metadataFields = (state.templates || [])
    .map((template) => {
      const key = String(template?.key || "").trim();
      if (!key) return null;
      const label = String(template?.label || key).trim();
      const type = ["number", "integer", "float"].includes(String(template?.type || "").toLowerCase()) ? "number" : "text";
      return { key: `metadata:${key}`, label: `主档：${label}`, type };
    })
    .filter(Boolean);
  const seen = new Set();
  return [...DATABASE_ADVANCED_FILTER_FIELDS, ...metadataFields].filter((field) => {
    if (seen.has(field.key)) return false;
    seen.add(field.key);
    return true;
  });
}

async function loadAll() {
  renderDatabaseLoading("正在连接样本主库", "首次进入会加载当前库区的样本、筛选视图和分析任务。");
  await nextFrame();
  const user = await requestJson("/api/me");
  state.currentUser = user;
  renderUser(user);
  await Promise.all([
    loadTemplates(),
    loadUsers(),
    loadResearchCohorts(),
    loadRecords({ showLoading: false }),
  ]);
  await Promise.all([
    loadLatestAnalysisJob(),
    loadGovernance(),
    loadKnowledge(),
  ]);
}

async function loadUsers() {
  if (state.currentUser?.role !== "admin") {
    state.users = [];
    renderUserManagement();
    return;
  }
  const data = await requestJson("/api/admin/users");
  state.users = data.items || [];
  renderUserManagement();
}

async function loadTemplates() {
  const data = await requestJson("/api/database/metadata-templates");
  state.templates = data.items || [];
  renderDictionary();
  renderMetadataEditor("#database-local-metadata-rows", []);
}

async function loadRecords(options = {}) {
  if (state.pendingTableLoadTimer) {
    window.clearTimeout(state.pendingTableLoadTimer);
    state.pendingTableLoadTimer = 0;
  }
  const requestId = ++state.recordsRequestId;
  if (state.recordsAbortController) {
    state.recordsAbortController.abort();
  }
  const abortController = new AbortController();
  state.recordsAbortController = abortController;
  const scrollSnapshot = options.preserveScroll ? { x: window.scrollX, y: window.scrollY } : null;
  const shouldShowLoading = options.showLoading !== false && !options.preserveScroll;
  const shouldRefreshSummary = options.refreshSummary !== false;
  const shouldRefreshFacets = options.refreshFacets !== false;
  const tableOnly = options.tableOnly === true;
  if (shouldShowLoading) {
    renderDatabaseLoading(
      state.scope === "main" ? "正在加载主数据库" : "正在加载个人数据库",
      "正在读取样本主档、FASTA 分析摘要和可见权限。",
    );
    await nextFrame();
  } else if (options.preserveScroll) {
    state.tableLoading = true;
    renderRecords({ tableOnly });
    await nextFrame();
  }
  const payload = buildSampleQueryPayload();
  const requests = [
    requestJson("/api/database/samples/query", { method: "POST", body: payload, signal: abortController.signal, silent: true }),
    shouldRefreshSummary ? requestJson("/api/database/samples/summary", { method: "POST", body: payload, signal: abortController.signal, silent: true }) : Promise.resolve(null),
    shouldRefreshFacets ? requestJson("/api/database/samples/facets", { method: "POST", body: payload, signal: abortController.signal, silent: true }) : Promise.resolve(null),
  ];
  let data;
  let summary;
  let facets;
  try {
    [data, summary, facets] = await Promise.all(requests);
  } catch (error) {
    if (error?.name === "AbortError") return;
    if (requestId === state.recordsRequestId) {
      state.tableLoading = false;
      renderRecords({ tableOnly });
    }
    throw error;
  }
  if (requestId !== state.recordsRequestId) return;
  if (state.recordsAbortController === abortController) {
    state.recordsAbortController = null;
  }
  state.tableLoading = false;
  state.records = data.items || [];
  state.tablePage = Number(data.page || state.tablePage || 1);
  state.tableTotal = Number(data.total || 0);
  state.tableTotalPages = Number(data.total_pages || 1);
  state.tableHasNext = Boolean(data.has_next);
  if (summary) state.sampleSummary = summary;
  if (facets) {
    state.sampleFacets = facets?.facets || null;
    renderAdvancedFilterBuilder();
  }
  const availableKeys = new Set(state.records.map((item) => item.sample_key));
  if (!state.selectedAllMatching) {
    state.selectedSampleKeys = new Set([...state.selectedSampleKeys].filter((key) => availableKeys.has(key)));
  }
  renderRecords({ tableOnly });
  if (summary) {
    renderStats();
    renderReport();
  }
  if (scrollSnapshot) {
    window.scrollTo(scrollSnapshot.x, scrollSnapshot.y);
  }
}

function buildSampleQueryPayload(extra = {}) {
  const filters = {};
  if (state.archiveFilter) filters.archive = [state.archiveFilter];
  Object.entries(state.columnFilters || {}).forEach(([key, value]) => {
    const clean = String(value || "").trim();
    if (clean) filters[`column:${key}`] = [clean];
  });
  const mlstSt = String(state.typingFilters?.mlstSt || "").trim();
  const serotype = String(state.typingFilters?.serotype || "").trim();
  const completenessMin = String(state.qualityFilters?.completenessMin || "").trim();
  const contaminationMax = String(state.qualityFilters?.contaminationMax || "").trim();
  if (mlstSt) filters.mlst_st = [mlstSt];
  if (serotype) filters.serotype = [serotype];
  if (completenessMin) filters.completeness_min = [completenessMin];
  if (contaminationMax) filters.contamination_max = [contaminationMax];
  const advancedFilter = normalizedAdvancedFilterState();
  return {
    scope: state.scope,
    page: state.tablePage || 1,
    page_size: DATABASE_TABLE_PAGE_SIZE,
    search: state.search || "",
    sort: {
      key: state.sortKey || "updated_at",
      direction: state.sortDirection === "asc" ? "asc" : "desc",
    },
    filters,
    advanced_filter: advancedFilter,
    ...extra,
  };
}

function nextFrame() {
  return new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
}

function renderDatabaseLoading(title = "正在加载样本数据库", message = "正在读取样本主档和分析摘要。") {
  renderCohortViews();
  const container = $("#database-list");
  if (container) {
    container.innerHTML = `
      <section class="database-loading-card" aria-live="polite" aria-busy="true">
        <div class="database-loading-copy">
          <span>LOADING</span>
          <strong>${escapeHtml(title)}</strong>
          <p>${escapeHtml(message)}</p>
        </div>
        <div class="database-loading-rail" aria-hidden="true"><i></i></div>
        <div class="database-loading-table" aria-hidden="true">
          ${Array.from({ length: 6 }).map((_, index) => `
            <div class="database-loading-row" style="--row-index: ${index}">
              <b></b><span></span><span></span><span></span><em></em>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }
  renderStatsLoading();
}

function renderStatsLoading() {
  const brief = $("#database-surveillance-brief");
  if (brief) {
    brief.innerHTML = `
      <article class="database-loading-stat">
        <span>当前范围</span>
        <strong>${state.scope === "main" ? "主数据库" : "个人数据库"}</strong>
        <p>正在汇总样本记录</p>
      </article>
    `;
  }
  const kpis = $("#database-surveillance-kpis");
  if (kpis) {
    kpis.innerHTML = Array.from({ length: 4 }).map(() => `
      <article class="database-loading-stat is-skeleton"><span></span><strong></strong></article>
    `).join("");
  }
  const monitor = $("#database-monitor-content");
  if (monitor) {
    monitor.innerHTML = `
      <article class="database-report-card database-report-card-wide database-loading-report" aria-busy="true">
        <span>REPORT</span>
        <strong>正在准备数据库治理视图</strong>
        <p>样本加载完成后会生成分型、耐药和队列质量概览。</p>
      </article>
    `;
  }
}

async function loadGovernance() {
  const [submissions, releases, logs] = await Promise.all([
    requestJson("/api/database/submissions"),
    requestJson("/api/database/releases"),
    requestJson("/api/database/version-logs"),
  ]);
  state.submissions = submissions.items || [];
  state.releases = releases.items || [];
  state.logs = logs.items || [];
  renderSubmissions();
  renderSubmissionsInline();
  renderReleaseSummary();
}

async function loadKnowledge() {
  const data = await requestJson("/api/knowledge/pubmlst");
  state.knowledge = data;
  state.amrSiteDraftRows = cloneAmrSiteRows(data.amr_sites?.rows || []);
  state.amrSiteDirty = false;
  renderKnowledge();
  renderTreeLocusSuggestions();
  await loadPubmlstJobSnapshot();
}

async function loadPubmlstJobSnapshot() {
  try {
    const data = await requestJson("/api/knowledge/pubmlst/jobs/current", { silent: true });
    const job = data.job || null;
    state.pubmlstJob = job;
    if (isPubmlstJobActive(job)) {
      renderPubmlstJobProgress(job);
      startPubmlstJobPolling(job.job_id);
      return;
    }
    stopPubmlstJobPolling();
    syncPubmlstButtonState(job);
    if (!job) {
      clearKnowledgeOperationResult();
    }
  } catch (error) {
    state.pubmlstJob = null;
    stopPubmlstJobPolling();
    syncPubmlstButtonState(null);
    clearKnowledgeOperationResult();
  }
}

async function updatePubmlstKnowledge() {
  if (isPubmlstJobActive(state.pubmlstJob)) {
    await cancelPubmlstJob();
    return;
  }
  const button = $("#update-pubmlst-button");
  if (button) {
    button.disabled = true;
    button.textContent = "正在启动...";
  }
  try {
    const job = await requestJson("/api/knowledge/pubmlst/jobs", { method: "POST", body: { workers: 16 } });
    state.pubmlstJob = job;
    renderPubmlstJobProgress(job);
    startPubmlstJobPolling(job.job_id);
  } catch (error) {
    renderKnowledgeOperationResult(
      "PubMLST 任务启动失败",
      error.message || "请检查网络、PubMLST API Key 或远端服务状态。",
      [],
      { percent: 0, stage: "启动失败" },
    );
    syncPubmlstButtonState(null);
  }
}

async function cancelPubmlstJob() {
  const jobId = state.pubmlstJob?.job_id;
  if (!jobId) return;
  const button = $("#update-pubmlst-button");
  if (button) {
    button.disabled = true;
    button.textContent = "正在终止...";
  }
  try {
    const job = await requestJson(`/api/knowledge/pubmlst/jobs/${encodeURIComponent(jobId)}/cancel`, { method: "POST", body: {} });
    state.pubmlstJob = job;
    renderPubmlstJobProgress(job);
    startPubmlstJobPolling(job.job_id);
  } catch (error) {
    renderKnowledgeOperationResult(
      "PubMLST 终止失败",
      error.message || "无法向后台任务发送终止请求。",
      [],
      {
        percent: Number(state.pubmlstJob?.percent || 0),
        stage: pubmlstPhaseLabel(state.pubmlstJob?.phase),
        completed: Number(state.pubmlstJob?.completed || 0),
        total: Number(state.pubmlstJob?.total || 0),
      },
    );
    syncPubmlstButtonState(state.pubmlstJob);
  }
}

async function createPubmlstSnapshot() {
  if (isPubmlstJobActive(state.pubmlstJob)) {
    showToast("PubMLST 更新中，暂不能保存版本");
    return;
  }
  const button = $("[data-pubmlst-snapshot]");
  if (button) button.disabled = true;
  try {
    const result = await requestJson("/api/knowledge/pubmlst/versions", {
      method: "POST",
      body: { note: "知识库页面手动保存 PubMLST 当前版本" },
    });
    state.knowledge = result.knowledge || state.knowledge;
    renderKnowledge();
    showToast(result.version?.skipped
      ? "PubMLST 与最近版本一致，未创建重复快照"
      : `PubMLST 版本已保存：${result.version?.version_label || "新版本"}`);
  } catch (error) {
    renderKnowledgeOperationResult("PubMLST 版本保存失败", error.message || "无法创建当前快照。", [], null);
  } finally {
    if (button) button.disabled = false;
  }
}

async function restorePubmlstSnapshot(versionId) {
  if (!versionId) return;
  if (isPubmlstJobActive(state.pubmlstJob)) {
    showToast("PubMLST 更新中，暂不能回退版本");
    return;
  }
  if (!(await appConfirm({
    title: "回退 PubMLST 版本",
    message: "当前状态会先自动保存为保护快照。",
    subject: versionId,
    detail: "确认后将以该版本重建当前 PubMLST 资产。",
    confirmText: "回退到此版本",
  }))) return;
  const button = $(`[data-pubmlst-restore="${CSS.escape(versionId)}"]`);
  setPubmlstVersionActionsBusy(true);
  if (button) {
    button.disabled = true;
    button.textContent = "正在回退...";
  }
  renderKnowledgeOperationResult(
    "正在回退 PubMLST 版本",
    `正在回退到 ${versionId}。系统会先保存当前状态作为保护快照，然后重建 PubMLST 资产。`,
    [],
    { indeterminate: true, stage: "正在处理", statusText: "处理中" },
  );
  try {
    const result = await requestJson(`/api/knowledge/pubmlst/versions/${encodeURIComponent(versionId)}/restore`, { method: "POST", body: {}, silent: true });
    state.knowledge = result.knowledge || state.knowledge;
    renderKnowledge();
    const restoredLabel = result.restore?.restored_version?.version_label || versionId;
    renderKnowledgeOperationResult(
      "PubMLST 回退完成",
      `已回退到 ${restoredLabel}。当前库已按该版本重建，回退前状态已自动保存为保护快照。`,
      [],
      null,
    );
    showToast(`PubMLST 已回退：${restoredLabel}`);
  } catch (error) {
    stopKnowledgeProgress();
    renderKnowledgeOperationResult("PubMLST 回退失败", error.message || "无法恢复该版本。", [], null);
    showToast("PubMLST 回退失败");
  } finally {
    stopKnowledgeProgress();
    setPubmlstVersionActionsBusy(false);
    if (button && document.body.contains(button)) {
      button.disabled = false;
      button.textContent = "回退到此版本";
    }
  }
}

function setPubmlstVersionActionsBusy(busy) {
  $$("[data-pubmlst-restore], [data-pubmlst-delete], [data-pubmlst-delete-folded], [data-pubmlst-snapshot], [data-pubmlst-update], [data-pubmlst-refresh]").forEach((item) => {
    if (busy) {
      item.dataset.pubmlstWasDisabled = item.disabled ? "true" : "false";
      item.disabled = true;
      return;
    }
    item.disabled = item.dataset.pubmlstWasDisabled === "true";
    delete item.dataset.pubmlstWasDisabled;
  });
}

async function deletePubmlstSnapshot(versionId) {
  if (!versionId) return;
  if (isPubmlstJobActive(state.pubmlstJob)) {
    showToast("PubMLST 更新中，暂不能删除版本");
    return;
  }
  const button = $(`[data-pubmlst-delete-confirm="${CSS.escape(versionId)}"]`);
  if (button) button.disabled = true;
  try {
    if (button) button.textContent = "正在删除...";
    const result = await requestJson(`/api/knowledge/pubmlst/versions/${encodeURIComponent(versionId)}`, { method: "DELETE", body: {} });
    state.pendingPubmlstDeleteVersionId = "";
    state.knowledge = result.knowledge || state.knowledge;
    renderKnowledge();
    showToast(`PubMLST 版本已删除：${versionId}`);
  } catch (error) {
    renderKnowledgeOperationResult("PubMLST 版本删除失败", error.message || "无法删除该版本。", [], null);
  } finally {
    if (button) button.disabled = false;
  }
}

async function deleteFoldedPubmlstSnapshots(versionIdsText) {
  const versionIds = String(versionIdsText || "").split("|").map((item) => item.trim()).filter(Boolean);
  if (!versionIds.length) return;
  if (isPubmlstJobActive(state.pubmlstJob)) {
    showToast("PubMLST 更新中，暂不能删除版本");
    return;
  }
  if (!(await appConfirm({
    title: "删除折叠重复版本",
    message: "这些版本与相邻版本内容一致，只删除版本记录，不改变当前 PubMLST 库。",
    subject: `${versionIds.length} 个重复 PubMLST 版本`,
    detail: "确认后版本列表会变得更干净。",
    confirmText: "删除折叠项",
  }))) return;
  const button = $(`[data-pubmlst-delete-folded="${CSS.escape(versionIdsText)}"]`);
  if (button) button.disabled = true;
  try {
    const result = await requestJson("/api/knowledge/pubmlst/versions", { method: "DELETE", body: { version_ids: versionIds } });
    state.knowledge = result.knowledge || state.knowledge;
    renderKnowledge();
    showToast(`已删除 ${result.deleted?.length || versionIds.length} 个折叠版本`);
  } catch (error) {
    renderKnowledgeOperationResult("PubMLST 折叠版本删除失败", error.message || "无法删除折叠版本。", [], null);
  } finally {
    if (button) button.disabled = false;
  }
}

function startPubmlstJobPolling(jobId) {
  stopPubmlstJobPolling();
  if (!jobId) return;
  state.pubmlstJobPoller = window.setInterval(() => {
    pollPubmlstJob(jobId);
  }, 1000);
  pollPubmlstJob(jobId);
}

function stopPubmlstJobPolling() {
  if (!state.pubmlstJobPoller) return;
  window.clearInterval(state.pubmlstJobPoller);
  state.pubmlstJobPoller = null;
}

async function pollPubmlstJob(jobId) {
  if (!jobId) return;
  try {
    const job = await requestJson(`/api/knowledge/pubmlst/jobs/${encodeURIComponent(jobId)}`);
    state.pubmlstJob = job;
    renderPubmlstJobProgress(job);
    if (!isPubmlstJobActive(job)) {
      stopPubmlstJobPolling();
      syncPubmlstButtonState(job);
      if (job.status === "completed") {
        await loadKnowledge();
      }
    }
  } catch (error) {
    stopPubmlstJobPolling();
    state.pubmlstJob = null;
    clearKnowledgeOperationResult();
    syncPubmlstButtonState(null);
  }
}

function isPubmlstJobActive(job) {
  return Boolean(job && ["queued", "running", "cancelling"].includes(job.status));
}

function syncPubmlstButtonState(job) {
  const button = $("#update-pubmlst-button");
  if (!button) return;
  const active = isPubmlstJobActive(job);
  const cancelling = job?.status === "cancelling";
  button.disabled = cancelling;
  if (cancelling) {
    button.textContent = "正在终止...";
  } else if (active) {
    button.textContent = job?.phase === "checking" ? "终止校验" : "终止任务";
  } else {
    button.textContent = "更新 PubMLST";
  }
}

function renderPubmlstJobProgress(job) {
  if (!job) return;
  syncPubmlstButtonState(job);
  const title = pubmlstJobTitle(job);
  const message = job.status === "failed"
    ? (job.error || job.message || "PubMLST 任务异常中断")
    : (job.message || "正在处理 PubMLST");
  renderKnowledgeOperationResult(
    title,
    message,
    pubmlstJobDetails(job),
    {
      percent: Number(job.percent || 0),
      stage: pubmlstPhaseLabel(job.phase),
      completed: Number(job.completed || 0),
      total: Number(job.total || 0),
    },
  );
}

function pubmlstJobTitle(job) {
  if (job.status === "failed") return "PubMLST 更新失败";
  if (job.status === "cancelled") return "PubMLST 已终止";
  if (job.status === "cancelling") return "正在终止 PubMLST";
  if (job.status === "completed") {
    const changed = Number(job.preview?.changed_count || job.changed_count || 0);
    return changed ? "PubMLST 更新完成" : "PubMLST 已是最新";
  }
  if (job.phase === "building_blast") return "正在重建 PubMLST BLAST 库";
  if (job.phase === "updating") return "正在更新 PubMLST";
  return "正在检查 PubMLST";
}

function pubmlstPhaseLabel(phase) {
  const labels = {
    queued: "排队中",
    checking: "校验阶段",
    updating: "同步 FASTA",
    building_blast: "重建 BLAST",
    completed: "已完成",
    cancelling: "终止中",
    cancelled: "已终止",
    failed: "已中断",
  };
  return labels[phase] || "处理中";
}

function pubmlstJobDetails(job) {
  if (job.result?.updated_loci?.length) return job.result.updated_loci;
  if (job.preview?.changed_loci?.length) return job.preview.changed_loci;
  return [];
}

function renderUser(user) {
  state.currentUser = user;
  const username = user.username || "admin";
  const role = user.role === "admin" ? "admin" : "user";
  const roleLabel = role === "admin" ? "管理员" : "普通用户";
  const displayName = user.display_name || username;
  const groupName = user.group_name || "闵中心医院";
  const chip = $("#current-user-chip");
  if (chip) {
    chip.innerHTML = `<strong>${escapeHtml(displayName)}</strong><small>${escapeHtml([roleLabel, groupName].filter(Boolean).join(" · "))}</small>`;
    chip.dataset.shortLabel = displayName.slice(0, 2).toUpperCase();
  }
  $("#session-username").textContent = displayName;
  $("#session-group").textContent = groupName;
  const avatar = $("#session-avatar");
  if (avatar) avatar.textContent = displayName.slice(0, 1).toUpperCase();
  const roleBadge = $("#session-role-badge");
  if (roleBadge) {
    roleBadge.textContent = roleLabel;
    roleBadge.classList.toggle("is-admin", role === "admin");
    roleBadge.classList.toggle("is-user", role !== "admin");
  }
  $("#session-scope-note").textContent = role === "admin" ? "可审核主库与发布版本" : "可维护个人库样本";
  const sessionScope = $("#session-scope");
  if (sessionScope) sessionScope.textContent = role === "admin" ? "主数据库 / 个人数据库" : "个人数据库";
  $("#user-management-nav-button").hidden = role !== "admin";
  $("#user-management-tab").hidden = role !== "admin";
  if (role !== "admin" && $("#user-management-tab")?.classList.contains("active")) {
    activateMainTab("database-tab");
    window.history.replaceState(null, "", "#database-tab");
  }
  const summary = $("#user-management-summary");
  if (summary) {
    summary.dataset.currentUserLabel = [displayName || username, roleLabel, groupName].filter(Boolean).join(" · ");
  }
}

async function updateSessionFromSidebar() {
  const button = $("#session-switch-form .account-save-button");
  const payload = {
    username: $("#session-edit-username")?.value?.trim() || "admin",
    role: $("#session-edit-role")?.value || "user",
    group_name: $("#session-edit-group")?.value?.trim() || "闵中心医院",
  };
  if (button) {
    button.disabled = true;
    button.textContent = "保存中...";
  }
  try {
    const user = await requestJson("/api/session", { method: "POST", body: payload });
    renderUser(user);
    await loadUsers();
    await loadResearchCohorts();
    await loadRecords();
    await loadGovernance();
    $(".account-switcher")?.removeAttribute("open");
    showToast("会话身份已更新");
  } catch (error) {
    showToast(error.message || "会话身份更新失败");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = "保存身份";
    }
  }
}

function renderUserManagement() {
  const summary = $("#user-management-summary");
  const list = $("#user-management-list");
  if (!summary || !list) return;
  if (state.currentUser?.role !== "admin") {
    summary.innerHTML = "";
    list.innerHTML = `<div class="database-empty-state compact">仅管理员可查看用户管理模块。</div>`;
    return;
  }
  const adminCount = state.users.filter((item) => item.role === "admin").length;
  const userCount = state.users.length - adminCount;
  const groupCount = new Set(state.users.map((item) => item.group_name || "未分组")).size;
  const currentLabel = summary.dataset.currentUserLabel || "当前会话";
  summary.innerHTML = `
    <article><span>账号总数</span><strong>${state.users.length}</strong><p>当前已录入的系统账号</p></article>
    <article><span>管理员</span><strong>${adminCount}</strong><p>拥有审核与发布权限</p></article>
    <article><span>普通用户</span><strong>${userCount}</strong><p>个人库维护与结果查看</p></article>
    <article><span>机构数</span><strong>${groupCount}</strong><p>${escapeHtml(currentLabel)}</p></article>
  `;
  list.innerHTML = state.users.length
    ? state.users.map(renderManagedUserCard).join("")
    : `<div class="database-empty-state compact">还没有系统用户，先创建第一个账号。</div>`;
  list.querySelectorAll("[data-user-edit]").forEach((button) => {
    button.addEventListener("click", () => openEditUserModal(button.dataset.userEdit));
  });
  list.querySelectorAll("[data-user-delete]").forEach((button) => {
    button.addEventListener("click", () => deleteManagedUser(button.dataset.userDelete));
  });
}

function renderManagedUserCard(user) {
  const displayName = user.display_name || "未设置显示名称";
  const roleLabel = user.role === "admin" ? "管理员" : "普通用户";
  const groupName = user.group_name || (user.role === "admin" ? "全局管理" : "未分配机构");
  const canDelete = user.role !== "admin";
  return `
    <article class="user-card">
      <div class="user-card-head">
        <div class="user-card-identity">
          <strong>${escapeHtml(displayName)}</strong>
          <small>${escapeHtml(user.username)} · ${escapeHtml(roleLabel)}</small>
        </div>
        <span class="account-role-badge ${user.role === "admin" ? "is-admin" : "is-user"}">${escapeHtml(roleLabel)}</span>
      </div>
      <div class="user-card-meta">
        <div><span>机构 / 组</span><strong>${escapeHtml(groupName)}</strong></div>
        <div><span>最近更新</span><strong>${escapeHtml(formatDateTime(user.updated_at) || "-")}</strong></div>
        <div><span>创建时间</span><strong>${escapeHtml(formatDateTime(user.created_at) || "-")}</strong></div>
        <div><span>账号状态</span><strong>${user.is_expired ? "已过期" : "正常"}</strong></div>
      </div>
      <div class="user-card-actions">
        <button class="user-action-button" type="button" data-user-edit="${escapeAttr(user.username)}">编辑</button>
        <button class="user-action-button user-action-danger" type="button" data-user-delete="${escapeAttr(user.username)}" title="${canDelete ? "删除这个用户" : "管理员账号不可删除"}" ${canDelete ? "" : "disabled"}>${canDelete ? "删除" : "不可删"}</button>
      </div>
    </article>
  `;
}

function prepareCreateUserModal() {
  state.editingManagedUser = null;
  $("#user-management-title").textContent = "新建用户";
  $("#managed_user_original_username").value = "";
  $("#managed_user_username").value = "";
  $("#managed_user_display_name").value = "";
  $("#managed_user_role").value = "user";
  $("#managed_user_group_name").value = state.currentUser?.group_name || "闵中心医院";
  $("#managed_user_password").value = "";
  $("#submit-user-management-form").textContent = "创建用户";
}

function openEditUserModal(username) {
  const user = state.users.find((item) => item.username === username);
  if (!user) return;
  state.editingManagedUser = user.username;
  $("#user-management-title").textContent = "编辑用户";
  $("#managed_user_original_username").value = user.username;
  $("#managed_user_username").value = user.username;
  $("#managed_user_display_name").value = user.display_name || "";
  $("#managed_user_role").value = user.role || "user";
  $("#managed_user_group_name").value = user.group_name || state.currentUser?.group_name || "闵中心医院";
  $("#managed_user_password").value = "";
  $("#submit-user-management-form").textContent = "保存修改";
  openModal($("#user-management-modal"));
}

async function submitManagedUserForm(event) {
  event.preventDefault();
  const submitButton = $("#submit-user-management-form");
  const originalUsername = $("#managed_user_original_username").value.trim();
  const payload = {
    username: $("#managed_user_username").value.trim(),
    display_name: $("#managed_user_display_name").value.trim(),
    role: $("#managed_user_role").value || "user",
    group_name: $("#managed_user_group_name").value.trim(),
    password: $("#managed_user_password").value,
  };
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = originalUsername ? "保存中..." : "创建中...";
  }
  try {
    if (originalUsername) {
      const updated = await requestJson(`/api/admin/users/${encodeURIComponent(originalUsername)}`, { method: "PUT", body: payload });
      if (state.currentUser?.username === originalUsername) {
        state.currentUser = { ...state.currentUser, ...updated };
        renderUser(state.currentUser);
      }
      showToast("用户已更新");
    } else {
      await requestJson("/api/admin/users", { method: "POST", body: payload });
      showToast("用户已创建");
    }
    closeModal($("#user-management-modal"));
    await loadUsers();
  } catch (error) {
    showToast(error.message || "保存用户失败");
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalUsername ? "保存修改" : "创建用户";
    }
  }
}

async function deleteManagedUser(username) {
  if (!username) return;
  const user = state.users.find((item) => item.username === username);
  if (!user) return;
  if (user.role === "admin") {
    showToast("管理员账号不允许删除");
    return;
  }
  state.pendingDeleteUser = user;
  $("#user-delete-name").textContent = user.display_name || user.username;
  $("#user-delete-meta").textContent = [user.username, user.role === "admin" ? "管理员" : "普通用户", user.group_name || (user.role === "admin" ? "全局管理" : "未分配机构")].filter(Boolean).join(" · ");
  openModal($("#user-delete-modal"));
}

async function confirmDeleteManagedUser(event) {
  event.preventDefault();
  const user = state.pendingDeleteUser;
  if (!user?.username) return;
  const button = $("#confirm-user-delete");
  if (button) {
    button.disabled = true;
    button.textContent = "删除中...";
  }
  try {
    await requestJson(`/api/admin/users/${encodeURIComponent(user.username)}`, { method: "DELETE", body: {} });
    closeModal($("#user-delete-modal"));
    state.pendingDeleteUser = null;
    showToast("用户已删除");
    await loadUsers();
  } catch (error) {
    showToast(error.message || "删除用户失败");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = "确认删除";
    }
  }
}

function filteredRecords() {
  const records = state.records.filter((record) => {
    const haystack = [
      record.sample_name,
      record.genome_id,
      record.sample_alias,
      record.task_name,
      record.species_name,
      record.pathogen_type,
      record.owner,
      record.owner_group,
      record.mlst_st,
      record.serotype_result,
      record.sample_source,
    ].join(" ").toLowerCase();
    const matchesSearch = !state.search || haystack.includes(state.search);
    const status = record.metadata_completion_status || "";
    const matchesFilter =
      !state.archiveFilter ||
      (state.archiveFilter === "__analysis_pending__" && !hasFastaAnalysis(record)) ||
      (state.archiveFilter === "__complete__" && status === "complete") ||
      (state.archiveFilter === "__missing_recommended__" && status === "missing_recommended") ||
      (state.archiveFilter === "__missing_required__" && status === "missing_required");
    return matchesSearch && matchesFilter && matchesColumnFilters(record);
  });
  return sortRecords(records);
}

function matchesColumnFilters(record) {
  return Object.entries(state.columnFilters || {}).every(([key, query]) => {
    const normalizedQuery = String(query || "").trim().toLowerCase();
    if (!normalizedQuery) return true;
    return tableSortValue(record, key).toLowerCase().includes(normalizedQuery);
  });
}

function sortRecords(records) {
  const key = state.sortKey || "updated_at";
  const direction = state.sortDirection === "asc" ? 1 : -1;
  return records.slice().sort((a, b) => compareSortValues(tableSortValue(a, key), tableSortValue(b, key)) * direction);
}

function tableSortValue(record, key) {
  if (key === "sample") return [record.sample_name, record.genome_id, record.sample_alias, record.sample_key].filter(Boolean).join(" ");
  if (key === "species") return [record.species_name || record.mlst_species_name, pathogenLabel(record.pathogen_type)].filter(Boolean).join(" ");
  if (key === "typing") return [record.mlst_st, record.serotype_result].filter(Boolean).join(" ");
  if (key === "source") return [record.sample_source, record.country, record.collection_date, record.sample_type, record.sequencing_method].filter(Boolean).join(" ");
  if (key === "status") return [record.metadata_completion_label, record.metadata_missing_summary, hasFastaAnalysis(record) ? "已分析 analyzed" : "未分析 pending"].filter(Boolean).join(" ");
  if (key === "updated_at") return record.updated_at || record.imported_at || "";
  return String(record[key] || "");
}

function compareSortValues(a, b) {
  const left = String(a || "").trim();
  const right = String(b || "").trim();
  const leftNumber = parseComparableNumber(left);
  const rightNumber = parseComparableNumber(right);
  if (leftNumber !== null && rightNumber !== null && leftNumber !== rightNumber) return leftNumber - rightNumber;
  return left.localeCompare(right, "zh-CN", { numeric: true, sensitivity: "base" });
}

function parseComparableNumber(value) {
  const match = String(value || "").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}

function hasFastaAnalysis(record) {
  const metadataItems = parseArray(record.custom_metadata_json);
  const analysisStatus = metadataItems.find((item) => item?.key === "analysis_status")?.value;
  return Boolean(String(analysisStatus || "").trim());
}

function shouldVirtualizeDatabaseTable(records) {
  return Array.isArray(records) && records.length >= DATABASE_TABLE_VIRTUAL_MIN_ROWS && window.matchMedia?.("(min-width: 721px)")?.matches !== false;
}

function databaseVirtualWindow(records) {
  const total = records.length;
  if (!shouldVirtualizeDatabaseTable(records)) {
    return { virtual: false, start: 0, end: total, topPadding: 0, bottomPadding: 0, visibleRecords: records };
  }
  const frameHeight = Math.max(360, Number(state.tableVirtualFrameHeight || 620));
  const scrollTop = Math.max(0, Number(state.tableVirtualScrollTop || 0));
  const firstVisible = Math.floor(scrollTop / DATABASE_TABLE_VIRTUAL_ROW_HEIGHT);
  const visibleCount = Math.ceil(frameHeight / DATABASE_TABLE_VIRTUAL_ROW_HEIGHT);
  const start = Math.max(0, firstVisible - DATABASE_TABLE_VIRTUAL_OVERSCAN);
  const end = Math.min(total, firstVisible + visibleCount + DATABASE_TABLE_VIRTUAL_OVERSCAN);
  return {
    virtual: true,
    start,
    end,
    topPadding: start * DATABASE_TABLE_VIRTUAL_ROW_HEIGHT,
    bottomPadding: Math.max(0, (total - end) * DATABASE_TABLE_VIRTUAL_ROW_HEIGHT),
    visibleRecords: records.slice(start, end),
  };
}

function renderDatabaseVirtualBody(records, activeFilters) {
  if (state.tableLoading && !records.length) return renderDatabaseLoadingRow();
  if (!records.length) return renderDatabaseEmptyRow(activeFilters.length);
  const windowState = databaseVirtualWindow(records);
  const rows = [];
  if (windowState.topPadding) rows.push(renderDatabaseVirtualSpacer(windowState.topPadding, "top"));
  rows.push(...windowState.visibleRecords.map(renderRecordRow));
  if (windowState.bottomPadding) rows.push(renderDatabaseVirtualSpacer(windowState.bottomPadding, "bottom"));
  return rows.join("");
}

function renderDatabaseVirtualSpacer(height, position) {
  return `
    <tr class="database-virtual-spacer database-virtual-spacer-${escapeAttr(position)}" aria-hidden="true">
      <td colspan="7" style="height: ${Math.max(0, Math.round(height))}px; padding: 0; border: 0;"></td>
    </tr>
  `;
}

function renderRecords(options = {}) {
  const records = state.records || [];
  state.currentVisibleRecords = records;
  const totalPages = Math.max(1, Number(state.tableTotalPages || 1));
  if (!Number.isFinite(Number(state.tablePage)) || Number(state.tablePage) < 1) state.tablePage = 1;
  if (state.tablePage > totalPages) state.tablePage = totalPages;
  const renderedRecords = records;
  const totalMatched = Number(state.tableTotal || records.length || 0);
  const paged = totalPages > 1;
  const container = $("#database-list");
  if (!container) return;
  const activeFilters = tableActiveFilters();
  state.batchAnalyzing = isAnalysisJobActive(state.analysisJob);
  const selectableRecords = records.filter((record) => record.can_edit && record.final_fasta_path);
  const selectedVisibleCount = selectableRecords.filter((record) => state.selectedSampleKeys.has(record.sample_key)).length;
  const explicitSelectedCount = state.selectedSampleKeys.size;
  const selectedTotalCount = state.selectedAllMatching ? totalMatched : explicitSelectedCount;
  const allVisibleSelected = state.selectedAllMatching || (selectableRecords.length > 0 && selectedVisibleCount === selectableRecords.length);
  const someVisibleSelected = !state.selectedAllMatching && selectedVisibleCount > 0 && selectedVisibleCount < selectableRecords.length;
  const selectedAnalysisRecords = state.selectedAllMatching ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.can_edit && record.final_fasta_path);
  const selectedRecords = state.selectedAllMatching ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
  const batchAnalysisToken = state.selectedAllMatching ? filteredSelectionToken("analysis") : batchAnalysisSelectionToken(selectedAnalysisRecords);
  const batchAnalyzeLabel = state.batchAnalyzing
    ? "批量分析中..."
    : state.batchAnalysisPreviewing
      ? "正在预检..."
      : (batchAnalysisToken && state.pendingBatchAnalysisConfirmToken === batchAnalysisToken ? (state.pendingBatchAnalysisConfirmLabel || "确认启动") : "批量分析");
  const batchAnalyzeDisabled = state.batchAnalyzing || state.batchAnalysisPreviewing || (state.selectedAllMatching ? selectedTotalCount < 1 : !explicitSelectedCount);
  const selectedAllMatchingNotice = state.selectedAllMatching ? renderSelectedAllMatchingNotice(totalMatched) : "";
  const selectAllMatchingPrompt = !state.selectedAllMatching && allVisibleSelected && totalMatched > records.length
    ? renderSelectAllMatchingPrompt(records.length, totalMatched)
    : "";

  const tableShellHtml = `
    <div class="database-table-shell ${state.tableLoading ? "is-loading" : ""}">
      <div class="database-table-statebar">
        <div class="database-table-statebar-main">
          <span class="queue-table-state-pill">${state.scope === "main" ? "主数据库" : "个人数据库"}</span>
          <span class="queue-table-state-pill">匹配 ${totalMatched} 条</span>
          ${paged ? `<span class="queue-table-state-pill">第 ${state.tablePage} / ${totalPages} 页 · 本页 ${renderedRecords.length} 条</span>` : ""}
          <span class="queue-table-state-pill">排序：${escapeHtml(sortLabel())}</span>
          ${selectedTotalCount ? `<span class="queue-table-state-pill is-selected">${state.selectedAllMatching ? `已选全部匹配 ${selectedTotalCount} 条` : `已选 ${selectedTotalCount} 条${selectedVisibleCount !== selectedTotalCount ? ` · 当前页 ${selectedVisibleCount} 条` : ""}`}</span>` : ""}
        </div>
        <div class="database-batch-actions">
          <button id="database-batch-analyze-button" class="database-action-button database-action-button-primary" type="button" ${batchAnalyzeDisabled ? "disabled" : ""}>${batchAnalyzeLabel}</button>
          <button id="database-batch-complete-button" class="database-action-button" type="button" ${state.batchAnalyzing || state.batchAnalysisPreviewing || (state.selectedAllMatching ? selectedTotalCount < 1 : !explicitSelectedCount) ? "disabled" : ""}>批量补齐</button>
          <button id="database-research-export-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || (!selectedTotalCount && !totalMatched) ? "disabled" : ""}>科研导出</button>
          <button id="database-build-tree-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || (state.selectedAllMatching ? selectedTotalCount < 3 : explicitSelectedCount < 3) ? "disabled" : ""}>构建树</button>
          <button id="database-gene-neighborhood-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || state.selectedAllMatching || !explicitSelectedCount ? "disabled" : ""}>基因邻域</button>
          <button id="database-clear-selection-button" class="database-action-button database-action-button-subtle" type="button" ${state.batchAnalysisPreviewing || !selectedTotalCount ? "disabled" : ""}>清除选择</button>
        </div>
      </div>
      ${selectedAllMatchingNotice || selectAllMatchingPrompt}
      ${selectedRecords.length ? renderSelectedResearchWorkbench(selectedRecords) : ""}
      <div class="database-table-frame" data-database-table-frame>
        <table class="database-table">
          <thead>
            <tr>
              <th class="database-select-col">
                <label class="database-select-visible-control database-select-all-control" title="选择当前页样本">
                  <input id="database-select-visible-samples" type="checkbox" ${allVisibleSelected ? "checked" : ""} ${state.batchAnalysisPreviewing || !records.length ? "disabled" : ""}>
                  <span>全选</span>
                </label>
              </th>
              ${renderSortableHeader("sample", "样本")}
              ${renderSortableHeader("species", "物种 / 类型")}
              ${renderSortableHeader("typing", "分型与质量")}
              ${renderSortableHeader("source", "采样主档")}
              ${renderSortableHeader("status", "主档状态")}
              <th>操作</th>
            </tr>
          </thead>
          <tbody data-database-table-body>
            ${renderDatabaseVirtualBody(renderedRecords, activeFilters)}
          </tbody>
        </table>
        ${state.tableLoading && renderedRecords.length ? renderDatabaseTableOverlay() : ""}
      </div>
      ${paged ? renderDatabasePager(state.tablePage, totalPages, totalMatched) : ""}
      ${activeFilters.length ? renderActiveFilterStrip(activeFilters) : ""}
    </div>
  `;

  if (options.tableOnly) {
    const tableShell = container.querySelector(".database-table-shell");
    if (tableShell) {
      tableShell.outerHTML = tableShellHtml;
    } else {
      renderCohortViews();
      updateDatabaseClearFiltersButton();
      container.innerHTML = `${state.analysisJob ? renderTaskCenterCard(state.analysisJob) : ""}${tableShellHtml}`;
    }
  } else {
    renderCohortViews();
    updateDatabaseClearFiltersButton();
    container.innerHTML = `${state.analysisJob ? renderTaskCenterCard(state.analysisJob) : ""}${tableShellHtml}`;
  }

  const selectVisible = $("#database-select-visible-samples");
  if (selectVisible) {
    selectVisible.indeterminate = someVisibleSelected;
    selectVisible.addEventListener("change", () => {
      if (selectVisible.checked) {
        state.selectedAllMatching = false;
        selectableRecords.forEach((record) => state.selectedSampleKeys.add(record.sample_key));
      } else {
        if (state.selectedAllMatching) {
          clearDatabaseSelection();
        } else {
          selectableRecords.forEach((record) => state.selectedSampleKeys.delete(record.sample_key));
        }
      }
      renderRecords();
    });
  }
  $("#database-batch-analyze-button")?.addEventListener("click", analyzeSelectedSamples);
  $("#database-batch-complete-button")?.addEventListener("click", openBatchCompleteModal);
  $("#database-research-export-button")?.addEventListener("click", exportResearchCohortPackage);
  $("#database-build-tree-button")?.addEventListener("click", openTreeModalForSelection);
  $("#database-gene-neighborhood-button")?.addEventListener("click", openGeneNeighborhoodModalForSelection);
  $("#database-clear-selection-button")?.addEventListener("click", () => {
    clearDatabaseSelection();
    renderRecords();
  });
  container.querySelector("[data-select-all-matching]")?.addEventListener("click", () => {
    state.selectedAllMatching = true;
    state.selectedSampleKeys.clear();
    state.pendingBatchAnalysisConfirmToken = "";
    state.pendingBatchAnalysisConfirmLabel = "";
    renderRecords();
  });
  container.querySelector("[data-clear-all-matching-selection]")?.addEventListener("click", () => {
    clearDatabaseSelection();
    renderRecords();
  });
  container.querySelectorAll("[data-database-page]").forEach((button) => button.addEventListener("click", () => {
    const nextPage = Number(button.dataset.databasePage || state.tablePage);
    state.tablePage = Math.max(1, Math.min(totalPages, nextPage));
    resetDatabaseTableScroll();
    loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: false, refreshFacets: false, tableOnly: true });
  }));
  container.querySelectorAll("[data-clear-table-filter]").forEach((button) => {
    button.addEventListener("click", () => clearTableFilter(button.dataset.clearTableFilter, button.dataset.filterKey));
  });
  container.querySelectorAll("[data-sort-key]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.sortKey;
      if (state.sortKey === key) {
        state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDirection = "asc";
      }
      resetDatabaseTableWindow();
      loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: false, refreshFacets: false, tableOnly: true });
    });
  });
  container.querySelectorAll("[data-column-filter-toggle]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const key = button.dataset.columnFilterToggle || "";
      state.activeColumnFilter = state.activeColumnFilter === key ? "" : key;
      state.focusColumnFilter = key;
      renderRecords();
    });
  });
  container.querySelectorAll("[data-column-filter-close]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.activeColumnFilter === button.dataset.columnFilterClose) state.activeColumnFilter = "";
      renderRecords();
    });
  });
  container.querySelectorAll("[data-column-filter-apply]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeColumnFilter = "";
      state.focusColumnFilter = "";
      renderRecords();
    });
  });
  container.querySelectorAll("[data-column-filter]").forEach((input) => {
    bindComposedInput(input, (currentInput) => {
      const key = currentInput.dataset.columnFilter;
      const value = currentInput.value.trim();
      if (value) {
        state.columnFilters[key] = value;
      } else {
        delete state.columnFilters[key];
      }
      state.focusColumnFilter = key;
      state.activeColumnFilter = key;
      clearDatabaseSelection();
      resetDatabaseTableWindow();
      scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
    });
  });
  if (state.focusColumnFilter) {
    const focused = container.querySelector(`[data-column-filter="${CSS.escape(state.focusColumnFilter)}"]`);
    focused?.focus();
    const length = focused?.value?.length || 0;
    focused?.setSelectionRange?.(length, length);
    state.focusColumnFilter = "";
  }
  bindDatabaseTableRowEvents(container);
  bindDatabaseTableVirtualScroll(container);
  bindAnalysisJobControlButtons(container);
}

function renderCohortViews() {
  const target = $("#database-cohort-view-bar");
  if (!target) return;
  const views = state.savedCohortViews || [];
  const cohorts = state.savedResearchCohorts || [];
  const selectedRecords = state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
  const suggestedName = cohortViewSuggestedName();
  target.innerHTML = `
    <details class="database-cohort-workbench">
      <summary>
        <span class="database-cohort-workbench-title">视图与课题队列</span>
        <span class="database-cohort-workbench-copy">${escapeHtml(cohortViewSummary())}</span>
        <span class="database-cohort-workbench-metrics">
          <b>已选 ${selectedRecords.length}</b>
          <b>视图 ${views.length}</b>
          <b>课题 ${cohorts.length}</b>
        </span>
      </summary>
      <div class="database-cohort-workbench-body">
        <section class="database-cohort-tool-row">
          <div class="database-cohort-view-main">
            <div>
              <strong>保存当前视图</strong>
              <span>保留筛选、排序、分组和统计偏好。</span>
            </div>
            <label>
              <span>视图名称</span>
              <input id="database-cohort-view-name" value="${escapeAttr(suggestedName)}" placeholder="例如：2026 ST4821 血液来源">
            </label>
            <button class="database-action-button database-action-button-primary" type="button" data-cohort-view-save>保存视图</button>
          </div>
          <details class="database-cohort-more database-cohort-row-more">
            <summary>已保存视图</summary>
            <div class="database-cohort-more-panel">
              <label>
                <span>选择视图</span>
                <select id="database-cohort-view-select" ${views.length ? "" : "disabled"}>
                  <option value="">${views.length ? "选择一个视图" : "暂无保存视图"}</option>
                  ${views.map((view) => `<option value="${escapeAttr(view.id)}">${escapeHtml(view.name)}</option>`).join("")}
                </select>
              </label>
              <div class="database-cohort-more-actions">
                <button class="database-action-button database-action-button-subtle" type="button" data-cohort-view-apply ${views.length ? "" : "disabled"}>恢复</button>
                <button class="database-action-button database-action-button-subtle is-danger" type="button" data-cohort-view-delete ${views.length ? "" : "disabled"}>删除</button>
              </div>
            </div>
          </details>
        </section>
        <section class="database-cohort-tool-row database-research-cohort-card">
          <div class="database-cohort-view-main">
            <div>
              <strong>保存课题队列</strong>
              <span>${selectedRecords.length ? `把当前 ${selectedRecords.length} 个样本固化为正式研究队列。` : "先勾选样本，再保存为正式研究队列。"}</span>
            </div>
            <label>
              <span>队列名称</span>
              <input id="database-research-cohort-name" value="${escapeAttr(researchCohortSuggestedName(selectedRecords))}" placeholder="例如：2026 脑膜炎 ST11 队列">
            </label>
            <button class="database-action-button database-action-button-primary" type="button" data-research-cohort-save ${selectedRecords.length ? "" : "disabled"}>保存队列</button>
          </div>
          <details class="database-cohort-more database-cohort-row-more">
            <summary>课题管理</summary>
            <div class="database-cohort-more-panel">
              <label>
                <span>已保存课题</span>
                <select id="database-research-cohort-select" ${cohorts.length ? "" : "disabled"}>
                  <option value="">${cohorts.length ? "选择一个课题队列" : "暂无课题队列"}</option>
                  ${cohorts.map((cohort) => `<option value="${escapeAttr(cohort.id)}">${escapeHtml(cohort.name)} · ${cohort.sampleKeys?.length || 0} 个</option>`).join("")}
                </select>
              </label>
              <div class="database-research-cohort-fields">
                <label><span>研究目的</span><input id="database-research-cohort-purpose" placeholder="例如：比较 ST11 与非 ST11 的耐药毒力特征"></label>
                <label><span>纳入标准</span><input id="database-research-cohort-include" placeholder="例如：有 final.fasta 且完成统一分析"></label>
                <label><span>排除标准</span><input id="database-research-cohort-exclude" placeholder="例如：重复导入、缺关键主档"></label>
                <label><span>负责人</span><input id="database-research-cohort-owner" placeholder="例如：戴老师 / 课题组"></label>
              </div>
              <div class="database-cohort-more-actions">
                <button class="database-action-button database-action-button-subtle" type="button" data-research-cohort-apply ${cohorts.length ? "" : "disabled"}>恢复样本</button>
                <button class="database-action-button database-action-button-subtle is-danger" type="button" data-research-cohort-delete ${cohorts.length ? "" : "disabled"}>删除所选课题</button>
              </div>
            </div>
          </details>
        </section>
      </div>
    </details>
  `;
}

function saveCurrentCohortView() {
  const input = $("#database-cohort-view-name");
  const name = String(input?.value || "").trim() || cohortViewSuggestedName();
  const view = {
    id: `cohort_view_${Date.now()}`,
    name,
    createdAt: new Date().toISOString(),
    scope: state.scope,
    search: state.search,
    archiveFilter: state.archiveFilter,
    columnFilters: { ...(state.columnFilters || {}) },
    typingFilters: { ...(state.typingFilters || {}) },
    qualityFilters: { ...(state.qualityFilters || {}) },
    advancedFilter: normalizedAdvancedFilterState(),
    sortKey: state.sortKey,
    sortDirection: state.sortDirection,
    heatmapGroupMode: state.heatmapGroupMode,
    researchCompareMode: state.researchCompareMode,
  };
  state.savedCohortViews = [view, ...(state.savedCohortViews || []).filter((item) => item.name !== name)].slice(0, 12);
  persistCohortViews();
  renderCohortViews();
  renderOperationResult("科研队列视图已保存", `“${name}”会保留当前筛选、排序和统计分组。`);
}

async function applySelectedCohortView() {
  const select = $("#database-cohort-view-select");
  const view = (state.savedCohortViews || []).find((item) => item.id === select?.value);
  if (!view) return;
  state.search = view.search || "";
  state.archiveFilter = view.archiveFilter || "";
  state.columnFilters = { ...(view.columnFilters || {}) };
  state.typingFilters = {
    mlstSt: String(view.typingFilters?.mlstSt || ""),
    serotype: String(view.typingFilters?.serotype || ""),
  };
  state.qualityFilters = {
    completenessMin: String(view.qualityFilters?.completenessMin || ""),
    contaminationMax: String(view.qualityFilters?.contaminationMax || ""),
  };
  state.advancedFilter = {
    logic: view.advancedFilter?.logic === "or" ? "or" : "and",
    conditions: Array.isArray(view.advancedFilter?.conditions) ? view.advancedFilter.conditions : [],
  };
  state.sortKey = view.sortKey || "updated_at";
  state.sortDirection = view.sortDirection === "asc" ? "asc" : "desc";
  state.heatmapGroupMode = view.heatmapGroupMode || "sample";
  state.researchCompareMode = view.researchCompareMode || "mlst";
  $("#database-search").value = state.search;
  $("#database-archive-filter-select").value = state.archiveFilter;
  setValue("database-mlst-st-filter", state.typingFilters.mlstSt);
  setValue("database-serotype-filter", state.typingFilters.serotype);
  setValue("database-completeness-min", state.qualityFilters.completenessMin);
  setValue("database-contamination-max", state.qualityFilters.contaminationMax);
  renderAdvancedFilterBuilder();
  if (view.scope && view.scope !== state.scope) {
    state.scope = view.scope;
    $$(".database-library-tab").forEach((item) => item.classList.toggle("active", item.dataset.databaseLibrary === state.scope));
    await loadResearchCohorts();
    await loadRecords();
    await loadLatestAnalysisJob();
  } else {
    await loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  }
  renderOperationResult("科研队列视图已恢复", `已切回“${view.name}”。`);
}

function deleteSelectedCohortView() {
  const select = $("#database-cohort-view-select");
  const view = (state.savedCohortViews || []).find((item) => item.id === select?.value);
  if (!view) return;
  state.savedCohortViews = (state.savedCohortViews || []).filter((item) => item.id !== view.id);
  persistCohortViews();
  renderCohortViews();
  renderOperationResult("科研队列视图已删除", `“${view.name}”已从本机保存视图中移除。`);
}

function cohortViewSuggestedName() {
  const filters = tableActiveFilters().map((item) => item.label.replace(/[：:]/g, " "));
  const prefix = state.scope === "main" ? "主库" : "个人库";
  return [prefix, ...filters.slice(0, 2)].join(" · ") || `${prefix} · 全部样本`;
}

function cohortViewSummary() {
  const filters = tableActiveFilters();
  const scope = state.scope === "main" ? "主数据库" : "个人数据库";
  const compare = researchCompareConfig(state.researchCompareMode).label;
  const heatmap = heatmapGroupModeLabel(state.heatmapGroupMode);
  return `${scope} · ${filters.length ? `${filters.length} 个筛选` : "全部样本"} · ${sortLabel()} · 对比 ${compare} · 热图 ${heatmap}`;
}

function loadCohortViews() {
  try {
    return JSON.parse(localStorage.getItem("databaseResearchCohortViews") || "[]").filter((item) => item?.id && item?.name);
  } catch {
    return [];
  }
}

function persistCohortViews() {
  try {
    localStorage.setItem("databaseResearchCohortViews", JSON.stringify(state.savedCohortViews || []));
  } catch {
    renderOperationError("保存视图失败", "浏览器本地存储不可用，请检查隐私模式或存储权限。");
  }
}

async function saveCurrentResearchCohort() {
  const records = state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
  if (!records.length) {
    renderOperationError("课题队列保存失败", "请先勾选至少一个样本。");
    return;
  }
  const name = String($("#database-research-cohort-name")?.value || "").trim() || researchCohortSuggestedName(records);
  const payload = {
    name,
    scope: state.scope,
    sampleKeys: records.map((record) => record.sample_key),
    purpose: String($("#database-research-cohort-purpose")?.value || "").trim(),
    includeCriteria: String($("#database-research-cohort-include")?.value || "").trim(),
    excludeCriteria: String($("#database-research-cohort-exclude")?.value || "").trim(),
    principalInvestigator: String($("#database-research-cohort-owner")?.value || "").trim(),
    summary: selectedResearchSummary(records),
  };
  const cohort = await requestJson("/api/database/research-cohorts", { method: "POST", body: payload });
  state.savedResearchCohorts = [cohort, ...(state.savedResearchCohorts || []).filter((item) => item.id !== cohort.id)].slice(0, 20);
  await loadResearchCohorts();
  renderCohortViews();
  renderOperationResult("课题队列已保存", `“${name}”已保存 ${records.length} 个样本，并记录研究目的与纳入标准。`);
}

function applySelectedResearchCohort() {
  const select = $("#database-research-cohort-select");
  const cohort = (state.savedResearchCohorts || []).find((item) => item.id === select?.value);
  if (!cohort) return;
  if (cohort.scope && cohort.scope !== state.scope) {
    renderOperationError("课题队列恢复失败", "这个课题队列属于另一个库区，请先切换主数据库 / 个人数据库后再恢复。");
    return;
  }
  const availableKeys = new Set(state.records.map((record) => record.sample_key));
  const sampleKeys = (cohort.sampleKeys || []).filter((key) => availableKeys.has(key));
  state.selectedSampleKeys = new Set(sampleKeys);
  state.selectedAllMatching = false;
  renderRecords();
  renderOperationResult(
    "课题队列已恢复",
    `已恢复“${cohort.name}”中的 ${sampleKeys.length} / ${(cohort.sampleKeys || []).length} 个样本。${cohort.purpose ? `研究目的：${cohort.purpose}` : ""}`,
  );
}

async function deleteSelectedResearchCohort() {
  const select = $("#database-research-cohort-select");
  const cohort = (state.savedResearchCohorts || []).find((item) => item.id === select?.value);
  if (!cohort) return;
  await requestJson(`/api/database/research-cohorts/${encodeURIComponent(cohort.id)}`, { method: "DELETE", body: {} });
  await loadResearchCohorts();
  renderCohortViews();
  renderOperationResult("课题队列已删除", `“${cohort.name}”已从本机课题队列中移除。`);
}

function researchCohortSuggestedName(records) {
  const prefix = state.scope === "main" ? "主库课题" : "个人课题";
  if (!records.length) return `${prefix} · 待选择样本`;
  const topSt = topCategoricalValues(records, (record) => normalizeTypingLabel(record.mlst_st, "未分型"), 1)[0]?.label;
  const topSerotype = topCategoricalValues(records, (record) => normalizeTypingLabel(record.serotype_result, "未分型"), 1)[0]?.label;
  return [prefix, topSt, topSerotype].filter(Boolean).join(" · ");
}

async function loadResearchCohorts() {
  const data = await requestJson(`/api/database/research-cohorts?scope=${encodeURIComponent(state.scope)}`);
  state.savedResearchCohorts = data.items || [];
  if (!state.savedResearchCohorts.length) {
    await migrateLocalResearchCohorts();
  }
  renderCohortViews();
}

function loadLocalResearchCohorts() {
  try {
    return JSON.parse(localStorage.getItem("databaseResearchCohorts") || "[]").filter((item) => item?.id && item?.name);
  } catch {
    return [];
  }
}

async function migrateLocalResearchCohorts() {
  const migrationKey = `databaseResearchCohortsMigrated:${state.scope}`;
  if (localStorage.getItem(migrationKey)) return;
  const localCohorts = loadLocalResearchCohorts().filter((item) => !item.scope || item.scope === state.scope);
  if (!localCohorts.length) {
    localStorage.setItem(migrationKey, "1");
    return;
  }
  const migrated = [];
  for (const cohort of localCohorts.slice(0, 20)) {
    try {
      const saved = await requestJson("/api/database/research-cohorts", {
        method: "POST",
        body: {
          name: cohort.name,
          scope: cohort.scope || state.scope,
          sampleKeys: cohort.sampleKeys || [],
          purpose: cohort.purpose || "",
          includeCriteria: cohort.includeCriteria || "",
          excludeCriteria: cohort.excludeCriteria || "",
          principalInvestigator: cohort.owner || cohort.principalInvestigator || "",
          summary: cohort.summary || {},
        },
      });
      migrated.push(saved);
    } catch {}
  }
  if (migrated.length) {
    state.savedResearchCohorts = migrated;
  }
  localStorage.setItem(migrationKey, "1");
}

function renderSortableHeader(key, label) {
  const active = state.sortKey === key;
  const direction = active && state.sortDirection === "asc" ? "↑" : "↓";
  const filterValue = String(state.columnFilters?.[key] || "").trim();
  const filterOpen = state.activeColumnFilter === key;
  return `
    <th class="database-filterable-header ${filterOpen ? "is-open" : ""} ${filterValue ? "has-filter" : ""}">
      <div class="database-header-control">
        <button class="database-sort-header ${active ? "active" : ""}" type="button" data-sort-key="${escapeAttr(key)}" aria-label="按${escapeAttr(label)}排序">
          <span>${escapeHtml(label)}</span>
          <b aria-hidden="true">${active ? direction : "↕"}</b>
        </button>
        <button class="database-header-filter-button ${filterValue ? "active" : ""}" type="button" data-column-filter-toggle="${escapeAttr(key)}" aria-label="筛选${escapeAttr(label)}" aria-expanded="${filterOpen ? "true" : "false"}">
          <span aria-hidden="true">▾</span>
        </button>
      </div>
      ${filterOpen ? renderColumnFilterPopover(key, label) : ""}
    </th>
  `;
}

function renderColumnFilterPopover(key, label) {
  const value = state.columnFilters?.[key] || "";
  const filterLabel = columnFilterLabel(key);
  const placeholder = key === "typing" ? "输入 ST 或血清型，例如 11、ST11、B" : "输入关键词筛选";
  return `
    <div class="database-column-filter-popover" role="dialog" aria-label="筛选${escapeAttr(filterLabel)}">
      <div class="database-column-filter-popover-head">
        <strong>${escapeHtml(filterLabel)}</strong>
        <button type="button" data-column-filter-close="${escapeAttr(key)}" aria-label="关闭筛选">×</button>
      </div>
      <input class="database-column-filter" data-column-filter="${escapeAttr(key)}" value="${escapeAttr(value)}" placeholder="${escapeAttr(placeholder)}">
      <div class="database-column-filter-actions">
        <button type="button" data-clear-table-filter="column" data-filter-key="${escapeAttr(key)}">清除</button>
        <button type="button" data-column-filter-apply="${escapeAttr(key)}">完成</button>
      </div>
    </div>
  `;
}

function updateDatabaseClearFiltersButton() {
  const button = $("#database-clear-filters-button");
  if (!button) return;
  const hasColumnFilters = Object.values(state.columnFilters || {}).some((value) => String(value || "").trim());
  const hasTypingFilters = Object.values(state.typingFilters || {}).some((value) => String(value || "").trim());
  const hasQualityFilters = Object.values(state.qualityFilters || {}).some((value) => String(value || "").trim());
  const hasAdvancedFilters = normalizedAdvancedFilterState().conditions.length > 0;
  const hasFilters = Boolean(state.search || state.archiveFilter || hasColumnFilters || hasTypingFilters || hasQualityFilters || hasAdvancedFilters);
  button.classList.toggle("hidden", !hasFilters);
}

function renderDatabaseEmptyRow(hasFilters) {
  return `
    <tr class="database-empty-row">
      <td colspan="7">
        <div class="database-empty-state database-empty-state-actionable">
          <strong>${hasFilters ? "没有匹配的样本" : "当前库还没有样本"}</strong>
          <span>${hasFilters ? "放宽搜索词或移除部分筛选条件，再重新查看结果。" : "先导入 final.fasta，再维护主档、分型和审核信息。"}</span>
          ${hasFilters ? `<button class="database-action-button database-action-button-primary" type="button" data-clear-table-filter="all">清除全部筛选</button>` : ""}
        </div>
      </td>
    </tr>
  `;
}

function renderDatabaseLoadingRow() {
  return `
    <tr class="database-empty-row">
      <td colspan="7">
        <div class="database-empty-state compact">
          <strong>正在加载第 ${formatNumber(state.tablePage || 1)} 页</strong>
          <span>只请求当前页样本，不刷新统计聚合。</span>
        </div>
      </td>
    </tr>
  `;
}

function renderDatabaseTableOverlay() {
  return `
    <div class="database-table-loading-overlay" aria-live="polite" aria-busy="true">
      <div>
        <span></span>
        <strong>正在刷新表格</strong>
        <em>保留当前视图，完成后只替换行数据</em>
      </div>
    </div>
  `;
}

function bindDatabaseTableRowEvents(container) {
  container.querySelectorAll("[data-select-sample]").forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      const key = event.currentTarget.dataset.key;
      if (state.selectedAllMatching) {
        clearDatabaseSelection();
      }
      if (event.currentTarget.checked) {
        state.selectedSampleKeys.add(key);
      } else {
        state.selectedSampleKeys.delete(key);
      }
      renderRecords();
    });
  });
  container.querySelectorAll("[data-action]").forEach((button) => button.addEventListener("click", handleRecordAction));
}

function bindDatabaseTableVirtualScroll(container) {
  const frame = container.querySelector("[data-database-table-frame]");
  if (!frame || !shouldVirtualizeDatabaseTable(state.records || [])) return;
  frame.scrollTop = Math.max(0, Number(state.tableVirtualScrollTop || 0));
  state.tableVirtualFrameHeight = frame.clientHeight || state.tableVirtualFrameHeight;
  frame.addEventListener("scroll", () => {
    state.tableVirtualScrollTop = frame.scrollTop;
    state.tableVirtualFrameHeight = frame.clientHeight || state.tableVirtualFrameHeight;
    if (state.tableVirtualAnimationFrame) return;
    state.tableVirtualAnimationFrame = window.requestAnimationFrame(() => {
      state.tableVirtualAnimationFrame = 0;
      const body = frame.querySelector("[data-database-table-body]");
      if (!body || state.tableLoading) return;
      body.innerHTML = renderDatabaseVirtualBody(state.records || [], tableActiveFilters());
      bindDatabaseTableRowEvents(frame);
    });
  }, { passive: true });
}

function renderSelectedAllMatchingNotice(totalMatched) {
  return `
    <div class="database-selection-scope-banner is-all-matching">
      <strong>已选择当前筛选匹配的全部 ${formatNumber(totalMatched)} 条样本</strong>
      <span>科研导出、构建树、批量分析和批量补齐都会由后端按当前筛选条件处理完整队列。</span>
      <button class="database-action-button database-action-button-subtle" type="button" data-clear-all-matching-selection>取消全选</button>
    </div>
  `;
}

function renderSelectAllMatchingPrompt(pageCount, totalMatched) {
  return `
    <div class="database-selection-scope-banner">
      <span>已选择本页 ${formatNumber(pageCount)} 条。</span>
      <button class="database-action-button database-action-button-primary" type="button" data-select-all-matching>
        选择全部匹配 ${formatNumber(totalMatched)} 条
      </button>
    </div>
  `;
}

function renderDatabasePager(page, totalPages, totalCount) {
  return `
    <div class="database-table-pager">
      <span>共 ${totalCount} 条，每页 ${DATABASE_TABLE_PAGE_SIZE} 条。筛选、排序和批量选择仍按全部匹配样本计算。</span>
      <div class="database-table-pager-actions">
        <button class="database-action-button database-action-button-subtle" type="button" data-database-page="${page - 1}" ${page <= 1 ? "disabled" : ""}>上一页</button>
        <strong>${page} / ${totalPages}</strong>
        <button class="database-action-button database-action-button-subtle" type="button" data-database-page="${page + 1}" ${page >= totalPages ? "disabled" : ""}>下一页</button>
      </div>
    </div>
  `;
}

function resetDatabaseTableWindow() {
  state.tablePage = 1;
  resetDatabaseTableScroll();
}

function resetDatabaseTableScroll() {
  state.tableVirtualScrollTop = 0;
  const frame = document.querySelector("[data-database-table-frame]");
  if (frame) frame.scrollTop = 0;
}

function renderActiveFilterStrip(filters) {
  return `
    <div class="database-active-filter-strip" aria-label="当前筛选条件">
      <strong>当前筛选</strong>
      <div>
        ${filters.map((filter) => `
          <button class="database-active-filter-chip" type="button" data-clear-table-filter="${escapeAttr(filter.type)}" data-filter-key="${escapeAttr(filter.key || "")}">
            <span>${escapeHtml(filter.label)}</span>
            <b aria-hidden="true">×</b>
          </button>
        `).join("")}
      </div>
      <button class="database-active-filter-clear" type="button" data-clear-table-filter="all">全部清除</button>
    </div>
  `;
}

function tableActiveFilters() {
  const filters = [];
  if (state.search) filters.push({ type: "search", label: `搜索：${state.search}` });
  if (state.archiveFilter) filters.push({ type: "archive", label: `主档：${archiveFilterLabel(state.archiveFilter)}` });
  Object.entries(state.columnFilters || {}).forEach(([key, value]) => {
    if (!String(value || "").trim()) return;
    filters.push({ type: "column", key, label: `${columnFilterLabel(key)}：${value}` });
  });
  if (String(state.typingFilters?.mlstSt || "").trim()) {
    filters.push({ type: "typing", key: "mlstSt", label: `ST：${state.typingFilters.mlstSt}` });
  }
  if (String(state.typingFilters?.serotype || "").trim()) {
    filters.push({ type: "typing", key: "serotype", label: `血清型：${state.typingFilters.serotype}` });
  }
  if (String(state.qualityFilters?.completenessMin || "").trim()) {
    filters.push({ type: "quality", key: "completenessMin", label: `完整性 ≥ ${state.qualityFilters.completenessMin}` });
  }
  if (String(state.qualityFilters?.contaminationMax || "").trim()) {
    filters.push({ type: "quality", key: "contaminationMax", label: `污染率 ≤ ${state.qualityFilters.contaminationMax}` });
  }
  const advancedFilter = normalizedAdvancedFilterState();
  advancedFilter.conditions.forEach((condition, index) => {
    filters.push({
      type: "advanced",
      key: String(index),
      label: `${advancedFilter.logic === "or" ? "或" : "和"}：${advancedFilterField(condition.field).label} ${advancedFilterOp(condition.op).label}${["empty", "not_empty"].includes(condition.op) ? "" : ` ${condition.value}`}`,
    });
  });
  return filters;
}

function clearTableFilter(type, key) {
  if (type === "search" || type === "all") {
    state.search = "";
    const search = $("#database-search");
    if (search) search.value = "";
  }
  if (type === "archive" || type === "all") {
    state.archiveFilter = "";
    const archive = $("#database-archive-filter-select");
    if (archive) archive.value = "";
  }
  if (type === "column" && key) {
    delete state.columnFilters[key];
    if (state.activeColumnFilter === key) state.activeColumnFilter = "";
  }
  if (type === "typing" && key) {
    if (key === "mlstSt") {
      state.typingFilters.mlstSt = "";
      setValue("database-mlst-st-filter", "");
    }
    if (key === "serotype") {
      state.typingFilters.serotype = "";
      setValue("database-serotype-filter", "");
    }
  }
  if (type === "quality" && key) {
    if (key === "completenessMin") {
      state.qualityFilters.completenessMin = "";
      setValue("database-completeness-min", "");
    }
    if (key === "contaminationMax") {
      state.qualityFilters.contaminationMax = "";
      setValue("database-contamination-max", "");
    }
  }
  if (type === "advanced" && key !== undefined) {
    const index = Number(key);
    state.advancedFilter.conditions = (state.advancedFilter.conditions || []).filter((_, itemIndex) => itemIndex !== index);
    renderAdvancedFilterBuilder();
  }
  if (type === "all") {
    state.columnFilters = {};
    state.activeColumnFilter = "";
    state.typingFilters = { mlstSt: "", serotype: "" };
    state.qualityFilters = { completenessMin: "", contaminationMax: "" };
    state.advancedFilter = { logic: "and", conditions: [] };
    setValue("database-mlst-st-filter", "");
    setValue("database-serotype-filter", "");
    setValue("database-completeness-min", "");
    setValue("database-contamination-max", "");
    renderAdvancedFilterBuilder();
  }
  clearDatabaseSelection();
  resetDatabaseTableWindow();
  loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
}

function sortLabel() {
  const direction = state.sortDirection === "asc" ? "升序" : "降序";
  return `${columnFilterLabel(state.sortKey)} ${direction}`;
}

function columnFilterLabel(key) {
  return ({
    sample: "样本",
    species: "物种",
    typing: "ST / 血清型",
    source: "来源",
    status: "状态",
    updated_at: "更新时间",
  }[key] || key || "字段");
}

function archiveFilterLabel(value) {
  return ({
    __analysis_pending__: "未进行 FASTA 分析",
    __complete__: "主档完整",
    __missing_recommended__: "缺推荐项",
    __missing_required__: "缺关键字段",
  }[value] || "全部样本");
}

function renderRecordRow(record) {
  const metaTone = record.metadata_completion_tone || "warning";
  const metaClass = metaTone === "success" ? "is-success" : metaTone === "danger" ? "is-danger" : "is-warning";
  const canAnalyze = record.can_edit && record.final_fasta_path;
  const isSelected = state.selectedAllMatching || state.selectedSampleKeys.has(record.sample_key);
  const analyzed = hasFastaAnalysis(record);
  const sequenceMetrics = [record.total_length || record.genome_length, metric("Q30", record.q30_rate)].filter(Boolean).join(" · ");
  const qualityMetrics = [
    metric("Comp", formatPercentMetric(record.completeness)),
    metric("Contam", formatPercentMetric(record.contamination)),
  ].filter(Boolean);
  return `
    <tr>
      <td data-cell-role="selection" data-label="选择">
        ${canAnalyze ? `<label class="database-row-select"><input type="checkbox" data-select-sample data-key="${escapeAttr(record.sample_key)}" ${isSelected ? "checked" : ""} ${state.batchAnalysisPreviewing ? "disabled" : ""}><span>选择</span></label>` : `<span class="database-row-select-placeholder">-</span>`}
      </td>
      <td class="database-cell-primary" data-label="样本">
        <strong>${escapeHtml(record.sample_name || "-")}</strong>
        <span>${escapeHtml(record.genome_id || record.sample_alias || record.sample_key || "")}</span>
      </td>
      <td data-label="物种 / 类型">
        <div class="database-site-cell">
          <strong>${escapeHtml(record.species_name || record.mlst_species_name || "-")}</strong>
          <span>${escapeHtml(pathogenLabel(record.pathogen_type))}</span>
        </div>
      </td>
      <td data-label="分型与质量">
        <div class="database-site-cell">
          <strong>${escapeHtml([record.mlst_st, record.serotype_result].filter(Boolean).join(" / ") || "-")}</strong>
          ${sequenceMetrics ? `<span>${escapeHtml(sequenceMetrics)}</span>` : ""}
          <span class="database-quality-metrics">${qualityMetrics.length ? qualityMetrics.map((item) => `<b>${escapeHtml(item)}</b>`).join("") : `<b>质量未填写</b>`}</span>
        </div>
      </td>
      <td data-label="采样主档">
        <div class="database-site-cell">
          <strong>${escapeHtml(record.sample_source || record.country || "-")}</strong>
          <span>${escapeHtml([record.collection_date, record.sample_type, record.sequencing_method].filter(Boolean).join(" · "))}</span>
        </div>
      </td>
      <td data-label="主档状态">
        <div class="database-metadata-status">
          <div class="database-status-badge-row">
            <b class="database-metadata-status-badge ${metaClass}">${escapeHtml(record.metadata_completion_label || "未评估")}</b>
            <b class="database-analysis-status-badge ${analyzed ? "is-success" : "is-pending"}">${analyzed ? "已分析" : "未分析"}</b>
          </div>
          <span>${escapeHtml(record.metadata_missing_summary || "")}</span>
        </div>
      </td>
      <td data-cell-role="actions" data-label="操作">
        <div class="database-row-actions">
          <button class="database-action-button database-action-button-primary" type="button" data-action="results" data-key="${escapeAttr(record.sample_key)}">结果</button>
          <button class="database-action-button database-action-button-subtle" type="button" data-action="edit" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>编辑</button>
          ${(canAnalyze || record.can_submit_to_main || record.can_delete) ? `
            <details class="action-dropdown database-row-more">
              <summary class="database-action-button database-action-button-subtle" role="button" aria-label="更多操作" title="更多操作">•••</summary>
              <div class="action-dropdown-menu">
                ${canAnalyze ? `<button class="action-dropdown-item" type="button" data-action="analyze" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>分析 FASTA</button>` : ""}
                ${record.can_submit_to_main ? `<button class="action-dropdown-item" type="button" data-action="submit" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>提交主库</button>` : ""}
                ${record.can_delete ? `<button class="action-dropdown-item is-danger" type="button" data-action="delete" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>删除样本</button>` : ""}
              </div>
            </details>
          ` : ""}
        </div>
      </td>
    </tr>
  `;
}

async function analyzeSelectedSamples() {
  const usesFilteredSelection = Boolean(state.selectedAllMatching);
  const selectedRecords = usesFilteredSelection ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.can_edit && record.final_fasta_path);
  const selectedCount = usesFilteredSelection ? Number(state.tableTotal || 0) : selectedRecords.length;
  if (!selectedCount) {
    renderOperationError("批量分析失败", "请先选择至少一个可分析样本。");
    return;
  }
  if (isAnalysisJobActive(state.analysisJob)) {
    renderAnalysisJobProgress(state.analysisJob);
    return;
  }
  if (state.batchAnalysisPreviewing) return;
  const sampleKeys = selectedRecords.map((record) => record.sample_key);
  const selectionToken = usesFilteredSelection ? filteredSelectionToken("analysis") : batchAnalysisSelectionToken(selectedRecords);
  const selectionPayload = usesFilteredSelection
    ? buildSampleQueryPayload({ page: 1, selection_scope: "filtered", sample_keys: [] })
    : { sample_keys: sampleKeys, selection_scope: "explicit" };
  try {
    if (state.pendingBatchAnalysisConfirmToken !== selectionToken) {
      state.pendingBatchAnalysisConfirmToken = "";
      state.pendingBatchAnalysisConfirmLabel = "";
      state.batchAnalysisPreviewing = true;
      renderRecords();
      renderBatchAnalysisPrecheckProgress({
        status: "queued",
        total: selectedCount,
        completed: 0,
        message: usesFilteredSelection ? "正在按当前筛选全集提交批量预检任务" : "正在提交批量预检任务",
      });
      const previewJob = await requestJson("/api/database/analysis-jobs/preview", {
        method: "POST",
        body: {
          ...selectionPayload,
          skip_serotype: false,
        },
      });
      state.batchAnalysisPreviewJobId = previewJob.job_id || "";
      renderBatchAnalysisPrecheckProgress(previewJob);
      startBatchAnalysisPreviewPolling(previewJob.job_id, selectionToken);
      return;
    }
    state.pendingBatchAnalysisConfirmToken = "";
    state.pendingBatchAnalysisConfirmLabel = "";
    state.batchAnalysisPreviewing = false;
    stopBatchAnalysisPreviewPolling();
    const job = await requestJson("/api/database/analysis-jobs", {
      method: "POST",
      body: {
        ...selectionPayload,
        scope: state.scope,
        thread: 6,
        run_pipeline: true,
      },
    });
    state.analysisJob = job;
    state.batchAnalyzing = true;
    state.analysisJobCompletedSeen = Number(job.completed || 0);
    clearDatabaseSelection();
    renderRecords();
    renderAnalysisJobProgress(job);
    startAnalysisJobPolling(job.job_id);
  } catch (error) {
    state.batchAnalysisPreviewing = false;
    state.batchAnalyzing = false;
    stopBatchAnalysisPreviewPolling();
    renderRecords();
    throw error;
  }
}

function startBatchAnalysisPreviewPolling(jobId, selectionToken) {
  stopBatchAnalysisPreviewPolling();
  if (!jobId) {
    state.batchAnalysisPreviewing = false;
    renderOperationError("批量预检失败", "未获得预检任务编号，请重试。");
    renderRecords();
    return;
  }
  state.batchAnalysisPreviewPoller = window.setInterval(() => pollBatchAnalysisPreview(jobId, selectionToken), 800);
  pollBatchAnalysisPreview(jobId, selectionToken);
}

function stopBatchAnalysisPreviewPolling() {
  if (!state.batchAnalysisPreviewPoller) return;
  window.clearInterval(state.batchAnalysisPreviewPoller);
  state.batchAnalysisPreviewPoller = null;
}

async function pollBatchAnalysisPreview(jobId, selectionToken) {
  try {
    const job = await requestJson(`/api/database/analysis-jobs/preview/${encodeURIComponent(jobId)}`, { silent: true });
    renderBatchAnalysisPrecheckProgress(job);
    if (!["completed", "failed"].includes(job.status)) return;
    stopBatchAnalysisPreviewPolling();
    state.batchAnalysisPreviewing = false;
    state.batchAnalysisPreviewJobId = "";
    if (job.status === "failed") {
      state.pendingBatchAnalysisConfirmToken = "";
      state.pendingBatchAnalysisConfirmLabel = "";
      renderOperationError("批量预检失败", job.message || "预检任务未完成，请重试。");
      renderRecords();
      return;
    }
    const preview = job.result || {};
    renderBatchAnalysisPreview(preview);
    if (Number(preview.blocked_count || 0) > 0) {
      state.pendingBatchAnalysisConfirmToken = "";
      state.pendingBatchAnalysisConfirmLabel = "";
      renderRecords();
      return;
    }
    state.pendingBatchAnalysisConfirmToken = selectionToken;
    state.pendingBatchAnalysisConfirmLabel = batchAnalysisConfirmLabel(preview);
    renderRecords();
    showToast(`批量预检完成：再次点击${state.pendingBatchAnalysisConfirmLabel}`);
  } catch (error) {
    stopBatchAnalysisPreviewPolling();
    state.batchAnalysisPreviewing = false;
    state.batchAnalysisPreviewJobId = "";
    state.pendingBatchAnalysisConfirmToken = "";
    state.pendingBatchAnalysisConfirmLabel = "";
    renderOperationError("批量预检失败", error.message || "无法读取预检进度。");
    renderRecords();
  }
}

function batchAnalysisConfirmLabel(preview) {
  if (Number(preview?.will_run_count || 0) > 0) return "确认重跑";
  if (Number(preview?.will_partial_count || 0) > 0) return "确认局部刷新";
  return "确认启动";
}

function batchAnalysisSelectionToken(records) {
  return records.map((record) => record.sample_key).sort().join("\n");
}

function filteredSelectionToken(kind = "filtered") {
  const payload = buildSampleQueryPayload({ page: 1, selection_scope: "filtered" });
  return `${kind}:${JSON.stringify({
    scope: payload.scope,
    search: payload.search,
    sort: payload.sort,
    filters: payload.filters,
    total: state.tableTotal,
  })}`;
}

function renderSelectedResearchWorkbench(records) {
  const summary = selectedResearchSummary(records);
  return `
    <section class="selected-research-workbench" aria-label="已选科研队列工作台">
      <div class="selected-research-workbench-head">
        <div>
          <span>RESEARCH COHORT</span>
          <strong>${escapeHtml(summary.title)}</strong>
          <p>${escapeHtml(summary.description)}</p>
        </div>
        <b class="${escapeAttr(summary.tone)}">${escapeHtml(summary.readinessLabel)}</b>
      </div>
      <div class="selected-research-kpis">
        <article><span>队列规模</span><strong>${records.length}</strong></article>
        <article><span>分析完成</span><strong>${summary.analyzed}/${records.length}</strong></article>
        <article><span>主档完整</span><strong>${summary.complete}/${records.length}</strong></article>
        <article><span>分型覆盖</span><strong>${summary.typed}/${records.length}</strong></article>
      </div>
      <div class="selected-research-signal-band">
        <article class="${escapeAttr(summary.signalTone)}">
          <span>研究信号</span>
          <strong>${escapeHtml(summary.signalHeadline)}</strong>
          <p>${escapeHtml(summary.signalBody)}</p>
        </article>
        <article>
          <span>队列结构</span>
          <strong>${escapeHtml(summary.structureHeadline)}</strong>
          <p>${escapeHtml(summary.structureBody)}</p>
        </article>
      </div>
      <div class="selected-research-grid">
        <article>
          <span>主要 ST</span>
          <p>${renderInlineTopTags(summary.topSt)}</p>
        </article>
        <article>
          <span>主要血清型</span>
          <p>${renderInlineTopTags(summary.topSerotype)}</p>
        </article>
        <article>
          <span>建议动作</span>
          <p>${escapeHtml(summary.nextAction)}</p>
        </article>
      </div>
      ${summary.risks.length ? `
        <div class="selected-research-risk-strip">
          ${summary.risks.map((risk) => `<span class="${escapeAttr(risk.tone)}">${escapeHtml(risk.label)}</span>`).join("")}
        </div>
      ` : ""}
    </section>
  `;
}

function selectedResearchSummary(records) {
  const analyzed = records.filter(hasFastaAnalysis).length;
  const complete = records.filter((record) => record.metadata_completion_status !== "missing_required").length;
  const typed = records.filter((record) => normalizeTypingLabel(record.mlst_st, "") && normalizeTypingLabel(record.serotype_result, "")).length;
  const missingFasta = records.filter((record) => !String(record.final_fasta_path || "").trim()).length;
  const topSt = topCategoricalValues(records, (record) => normalizeTypingLabel(record.mlst_st, "未填写"), 3);
  const topSerotype = topCategoricalValues(records, (record) => normalizeTypingLabel(record.serotype_result, "未填写"), 3);
  const topSource = topCategoricalValues(records, (record) => String(record.sample_source || "未填写").trim() || "未填写", 2);
  const topYear = topCategoricalValues(records, (record) => sampleCollectionYear(record.collection_date), 2);
  const uniqueSt = new Set(records.map((record) => normalizeTypingLabel(record.mlst_st, "")).filter(Boolean)).size;
  const uniqueSerotype = new Set(records.map((record) => normalizeTypingLabel(record.serotype_result, "")).filter(Boolean)).size;
  const topStShare = topSt[0] ? topSt[0].count / records.length : 0;
  const topSerotypeShare = topSerotype[0] ? topSerotype[0].count / records.length : 0;
  const signal = selectedResearchSignal(records, { topSt, topSerotype, topSource, topYear, topStShare, topSerotypeShare, uniqueSt, uniqueSerotype });
  const issues = [
    missingFasta ? `${missingFasta} 个缺 FASTA` : "",
    analyzed < records.length ? `${records.length - analyzed} 个未完成分析` : "",
    complete < records.length ? `${records.length - complete} 个缺关键主档` : "",
    typed < records.length ? `${records.length - typed} 个缺 ST 或血清型` : "",
  ].filter(Boolean);
  const risks = [
    missingFasta ? { tone: "is-danger", label: `${missingFasta} 个缺 FASTA` } : null,
    analyzed < records.length ? { tone: "is-warning", label: `${records.length - analyzed} 个未分析` } : null,
    complete < records.length ? { tone: "is-warning", label: `${records.length - complete} 个主档待补齐` } : null,
    typed < records.length ? { tone: "is-info", label: `${records.length - typed} 个缺分型` } : null,
  ].filter(Boolean);
  const readinessLabel = issues.length ? "需整理" : "可进入分析";
  const tone = issues.length ? "is-warning" : "is-ready";
  const description = issues.length
    ? `当前队列还有 ${issues.join("、")}，建议先补齐后再作为正式研究队列。`
    : "当前队列主档、FASTA 分析与关键分型较完整，可用于导出、建树和队列对比。";
  const nextAction = issues.length
    ? `优先处理：${issues[0]}。`
    : records.length >= 3
      ? "建议先构建最大似然树，再导出科研包作为队列留档。"
      : "样本数偏少，可继续纳入同一研究问题下的相关样本。";
  return {
    title: `已选 ${records.length} 个样本`,
    description,
    readinessLabel,
    tone,
    analyzed,
    complete,
    typed,
    topSt,
    topSerotype,
    risks,
    signalTone: signal.tone,
    signalHeadline: signal.headline,
    signalBody: signal.body,
    structureHeadline: signal.structureHeadline,
    structureBody: signal.structureBody,
    nextAction,
  };
}

function selectedResearchSignal(records, context) {
  const { topSt, topSerotype, topSource, topYear, topStShare, topSerotypeShare, uniqueSt, uniqueSerotype } = context;
  const dominantSt = topSt[0];
  const dominantSerotype = topSerotype[0];
  const sourceText = topSource.length ? topSource.map((item) => `${item.label} ${item.count}`).join("、") : "来源未填写";
  const yearText = topYear.length ? topYear.map((item) => `${item.label} ${item.count}`).join("、") : "年份未填写";
  const structureHeadline = `${uniqueSt || 0} 个 ST · ${uniqueSerotype || 0} 个血清型`;
  const structureBody = `主要来源：${sourceText}；采样年份：${yearText}。`;
  if (!records.length) {
    return {
      tone: "is-neutral",
      headline: "尚未形成队列",
      body: "先勾选样本，系统会自动判断是否存在优势分型、来源聚集和主档风险。",
      structureHeadline,
      structureBody,
    };
  }
  if (dominantSt && dominantSt.count >= 3 && topStShare >= 0.5) {
    return {
      tone: "is-strong",
      headline: `${dominantSt.label} 优势明显`,
      body: `${dominantSt.label} 占 ${formatPercent(topStShare)}，适合作为核心亚群，继续看血清型、耐药突变和进化树聚集。`,
      structureHeadline,
      structureBody,
    };
  }
  if (dominantSerotype && dominantSerotype.count >= 3 && topSerotypeShare >= 0.5) {
    return {
      tone: "is-strong",
      headline: `${dominantSerotype.label} 血清群集中`,
      body: `${dominantSerotype.label} 占 ${formatPercent(topSerotypeShare)}，适合围绕血清群分布、疫苗相关抗原和来源差异做队列比较。`,
      structureHeadline,
      structureBody,
    };
  }
  if (records.length >= 6 && uniqueSt >= 4) {
    return {
      tone: "is-diverse",
      headline: "分型较分散",
      body: "当前队列更适合做监测概览或按来源/年份分层，不宜直接写成单一克隆传播结论。",
      structureHeadline,
      structureBody,
    };
  }
  return {
    tone: "is-neutral",
    headline: "信号仍需扩充",
    body: records.length >= 3 ? "已有初步队列，建议补齐分析后再判断优势分型或来源聚集。" : "样本量偏小，建议继续纳入同一研究问题下的样本。",
    structureHeadline,
    structureBody,
  };
}

function topCategoricalValues(records, picker, limit = 3) {
  const counts = new Map();
  records.forEach((record) => {
    const value = picker(record) || "未填写";
    counts.set(value, (counts.get(value) || 0) + 1);
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))
    .slice(0, limit)
    .map(([label, count]) => ({ label, count }));
}

function renderInlineTopTags(items) {
  if (!items.length) return `<span class="selected-research-empty">暂无</span>`;
  return items.map((item) => `<em>${escapeHtml(item.label)} <b>${item.count}</b></em>`).join("");
}

function formatPercent(value) {
  const number = Number(value || 0) * 100;
  return `${Number(number.toFixed(number >= 10 ? 1 : 2))}%`;
}

function renderBatchAnalysisPrecheckProgress(job) {
  const target = $("#database-operation-result");
  if (!target) return;
  const total = Number(job?.total || 0);
  const completed = Number(job?.completed || 0);
  const percent = total ? Math.min(100, Math.round((completed / total) * 100)) : 0;
  const current = job?.current_sample_name || job?.current_sample_key || "";
  const statusText = job?.status === "queued" ? "准备预检" : job?.status === "completed" ? "预检完成" : "正在预检";
  target.className = "operation-result-card operation-result-pending database-batch-precheck-card";
  target.dataset.operationKey = buildDatabaseOperationKey("FASTA 批量预检中", `${completed}/${total}`, []);
  target.innerHTML = `
    <div class="operation-result-topline">
      <div class="operation-result-head">
        <span>ANALYSIS PRECHECK</span>
        <strong>FASTA 批量预检中</strong>
        <p>${escapeHtml(job?.message || "正在核对 FASTA、pipeline、PubMLST 索引和已有 JSON 结果。预检完成后会停在确认页，不会自动启动分析。")}</p>
      </div>
    </div>
    <div class="database-batch-precheck-progress">
      <div class="knowledge-progress-label">
        <span>${escapeHtml(statusText)}${current ? ` · ${escapeHtml(current)}` : ""}</span>
        <strong>${completed}/${total}${total ? ` · ${percent}%` : ""}</strong>
      </div>
      <div class="knowledge-progress-track ${total ? "" : "is-indeterminate"}">
        <div class="knowledge-progress-fill" style="width:${total ? percent : 32}%"></div>
      </div>
      <p>样本较多时此步骤会逐个核对签名差异；只有再次点击确认按钮，才会创建正式批量分析任务。</p>
    </div>
  `;
}

function renderBatchAnalysisPreview(preview) {
  const target = $("#database-operation-result");
  if (!target) return;
  const total = Number(preview.total || 0);
  const willSkip = Number(preview.will_skip_count || 0);
  const willPartial = Number(preview.will_partial_count || 0);
  const willRun = Number(preview.will_run_count || 0);
  const blocked = Number(preview.blocked_count || 0);
  const title = blocked
    ? "FASTA 批量预检：存在无法分析样本"
    : willRun
      ? "FASTA 批量预检：需要确认重跑"
      : willPartial
        ? "FASTA 批量预检：只需局部刷新"
      : "FASTA 批量预检：预计全部跳过";
  const message = blocked
    ? `${preview.reason || "部分样本无法分析"}。已选 ${total} 个，预计跳过 ${willSkip} 个，局部刷新 ${willPartial} 个，需要全量重跑 ${willRun} 个，无法分析 ${blocked} 个。`
    : willRun
      ? `${preview.reason || "部分样本需要重新运行 pipeline"}。请再次点击“确认重跑”启动队列。`
      : willPartial
        ? `${preview.reason || "部分样本只需刷新局部结果"}。请再次点击“确认局部刷新”启动队列。`
      : `${preview.reason || "所选样本均可复用已有结果"}。请再次点击“确认启动”，系统才会创建队列并快速回填跳过记录。`;
  const dismissKey = buildDatabaseOperationKey(title, message, []);
  if (state.dismissedDatabaseOperationKey === dismissKey) {
    clearDatabaseOperationResult({ preserveDismissedKey: true });
    return;
  }
  state.dismissedDatabaseOperationKey = "";
  const groups = groupBatchAnalysisPreviewItems(preview.items || []);
  const tone = blocked ? "operation-result-error" : (willRun || willPartial) ? "operation-result-warning" : "operation-result-success";
  target.className = `operation-result-card database-batch-preview-card ${tone}`;
  target.dataset.operationKey = dismissKey;
  target.innerHTML = `
    <div class="operation-result-topline">
      <div class="operation-result-head">
        <span>ANALYSIS PRECHECK</span>
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(message)}</p>
      </div>
      <button class="operation-result-dismiss" type="button" data-dismiss-database-operation>关闭</button>
    </div>
    <div class="operation-result-metrics database-batch-preview-metrics">
      <article><span>已选样本</span><strong>${total}</strong></article>
      <article class="is-skip"><span>预计跳过</span><strong>${willSkip}</strong></article>
      <article class="is-run"><span>局部刷新</span><strong>${willPartial}</strong></article>
      <article class="is-run"><span>全量重跑</span><strong>${willRun}</strong></article>
      <article class="is-blocked"><span>无法分析</span><strong>${blocked}</strong></article>
    </div>
    ${groups.length ? `
      <div class="database-batch-preview-groups">
        ${groups.map((group) => `
          <section class="database-batch-preview-group ${group.tone}">
            <div>
              <strong>${escapeHtml(group.reason)}</strong>
              <span>${group.count} 个样本</span>
            </div>
            <p>${escapeHtml(group.sampleNames.join("、"))}${group.hiddenCount ? ` 等 ${group.count} 个` : ""}</p>
          </section>
        `).join("")}
      </div>
    ` : ""}
  `;
}

function groupBatchAnalysisPreviewItems(items) {
  const buckets = new Map();
  items
    .filter((item) => item.decision !== "skip")
    .forEach((item) => {
      const reason = item.reason || (item.decision === "blocked" ? "无法分析" : item.decision === "partial" ? "只需局部刷新" : "需要重新分析");
      const tone = item.decision === "blocked" ? "is-blocked" : item.decision === "partial" ? "is-skip" : "is-run";
      if (!buckets.has(reason)) {
        buckets.set(reason, { reason, tone, count: 0, sampleNames: [] });
      }
      const bucket = buckets.get(reason);
      bucket.count += 1;
      if (bucket.sampleNames.length < 8) {
        bucket.sampleNames.push(item.sample_name || item.sample_key || "未命名样本");
      }
    });
  return [...buckets.values()]
    .map((bucket) => ({ ...bucket, hiddenCount: Math.max(0, bucket.count - bucket.sampleNames.length) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}

function openBatchCompleteModal() {
  const usesFilteredSelection = Boolean(state.selectedAllMatching);
  const selectedRecords = usesFilteredSelection ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.can_edit);
  const selectedCount = usesFilteredSelection ? Number(state.tableTotal || 0) : selectedRecords.length;
  if (!selectedCount) {
    renderOperationError("批量补齐失败", "请先选择至少一个可编辑样本。");
    return;
  }
  $("#database-batch-complete-form")?.reset();
  const missingRequired = selectedRecords.filter((record) => record.metadata_completion_status === "missing_required").length;
  const missingTyping = selectedRecords.filter((record) => !normalizeTypingLabel(record.mlst_st, "") || !normalizeTypingLabel(record.serotype_result, "")).length;
  const missingDate = selectedRecords.filter((record) => !String(record.collection_date || "").trim()).length;
  const summaryTitle = usesFilteredSelection ? `将按当前筛选更新 ${formatNumber(selectedCount)} 个匹配样本` : `将更新 ${selectedRecords.length} 个样本`;
  const summaryBody = usesFilteredSelection
    ? treeFilteredSelectionSummary()
    : `${selectedRecords.slice(0, 5).map((record) => record.sample_name || record.sample_key).join("、")}${selectedRecords.length > 5 ? ` 等 ${selectedRecords.length} 个` : ""}`;
  $("#database-batch-complete-summary").innerHTML = `
    <div class="database-batch-complete-summary-main">
      <strong>${escapeHtml(summaryTitle)}</strong>
      <span>${escapeHtml(summaryBody)}</span>
    </div>
    <div class="database-batch-complete-kpis">
      <article><span>更新范围</span><strong>${usesFilteredSelection ? "全部匹配" : "勾选样本"}</strong></article>
      <article><span>缺关键字段</span><strong>${usesFilteredSelection ? "-" : missingRequired}</strong></article>
      <article><span>缺分型</span><strong>${usesFilteredSelection ? "-" : missingTyping}</strong></article>
      <article><span>缺日期</span><strong>${usesFilteredSelection ? "-" : missingDate}</strong></article>
    </div>
  `;
  openModal($("#database-batch-complete-modal"));
}

async function submitBatchCompleteForm(event) {
  event.preventDefault();
  const usesFilteredSelection = Boolean(state.selectedAllMatching);
  const selectedRecords = usesFilteredSelection ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.can_edit);
  const selectedCount = usesFilteredSelection ? Number(state.tableTotal || 0) : selectedRecords.length;
  if (!selectedCount) {
    renderOperationError("批量补齐失败", "请先选择至少一个可编辑样本。");
    return;
  }
  const fields = {
    sample_source: value("database_batch_complete_sample_source"),
    collection_date: value("database_batch_complete_collection_date"),
    serotype_result: value("database_batch_complete_serotype"),
    mlst_st: value("database_batch_complete_mlst"),
    country: value("database_batch_complete_country"),
    host_info: value("database_batch_complete_host_info"),
    sequencing_method: value("database_batch_complete_sequencing_method"),
    note: value("database_batch_complete_note"),
  };
  const metadataItems = batchCompleteMetadataItems();
  const hasFields = Object.values(fields).some((item) => String(item || "").trim());
  if (!hasFields && !metadataItems.length) {
    renderOperationError("批量补齐失败", "请至少填写一个要批量更新的字段。");
    return;
  }
  const result = await requestJson("/api/database/samples/batch-update", {
    method: "POST",
    body: {
      ...(usesFilteredSelection
        ? buildSampleQueryPayload({ page: 1, selection_scope: "filtered", sample_keys: [] })
        : { sample_keys: selectedRecords.map((record) => record.sample_key), selection_scope: "explicit" }),
      fields,
      custom_metadata_json: metadataItems,
    },
  });
  closeModal($("#database-batch-complete-modal"));
  renderOperationResult(
    "批量补齐完成",
    `已更新 ${result.updated_count || 0} / ${result.selected_count || selectedCount} 个样本。`,
  );
  await loadRecords({ preserveScroll: true });
}

function batchCompleteMetadataItems() {
  const items = [
    metadataBatchItem("case_id", "病例 / 患者编号", "text", value("database_batch_complete_case_id")),
    metadataBatchItem("ward_department", "科室 / 病区", "text", value("database_batch_complete_ward")),
    metadataBatchItem("surveillance_source", "监测来源", "text", value("database_batch_complete_surveillance")),
    metadataBatchItem("suspected_syndrome", "疑似症候群", "text", value("database_batch_complete_syndrome")),
    metadataBatchItem("sampling_site", "采样地点", "text", value("database_batch_complete_site")),
  ].filter(Boolean);
  return items;
}

function metadataBatchItem(key, label, type, itemValue) {
  const text = String(itemValue || "").trim();
  if (!text) return null;
  return { key, label, type, value: text, options: [] };
}

async function exportResearchCohortPackage() {
  if (!state.selectedAllMatching && !state.selectedSampleKeys.size && !Number(state.tableTotal || 0)) {
    renderOperationError("科研导出失败", "请先筛选或选择至少一个样本。");
    return;
  }
  const payload = buildSampleQueryPayload({
    page: 1,
    selected_sample_keys: state.selectedAllMatching ? [] : [...state.selectedSampleKeys],
  });
  const job = await requestJson("/api/database/exports", { method: "POST", body: payload });
  renderOperationResult("科研导出任务已创建", "后端正在按当前筛选条件生成 zip，完成后会自动下载。");
  pollDatabaseExportJob(job.job_id);
}

function pollDatabaseExportJob(jobId) {
  if (!jobId) return;
  if (state.exportJobPoller) window.clearInterval(state.exportJobPoller);
  const tick = async () => {
    const job = await requestJson(`/api/database/exports/${encodeURIComponent(jobId)}`);
    if (job.status === "completed") {
      window.clearInterval(state.exportJobPoller);
      state.exportJobPoller = null;
      renderOperationResult("科研导出完成", job.filename ? `已生成 ${job.filename}，正在下载。` : "导出文件已生成，正在下载。");
      window.open(job.download_url || `/api/database/exports/${encodeURIComponent(jobId)}/download`, "_blank", "noopener");
      return;
    }
    if (job.status === "failed") {
      window.clearInterval(state.exportJobPoller);
      state.exportJobPoller = null;
      renderOperationError("科研导出失败", job.error || job.message || "后端导出任务失败。");
    }
  };
  tick();
  state.exportJobPoller = window.setInterval(tick, 1500);
}

function researchCohortTable(records) {
  const metadataTemplates = state.templates.filter((template) => ["required", "recommended"].includes(template.requirement));
  const baseKeys = [
    "sample_name", "genome_id", "sample_alias", "species_name", "pathogen_type", "mlst_st", "serotype_result",
    "sample_source", "collection_date", "country", "gender", "host_info", "sample_type", "sequencing_method",
    "genome_length", "total_length", "completeness", "contamination", "contig_count", "plasmid_count",
    "resistance_gene_hits_export", "amr_mutation_hits_export", "virulence_gene_hits_export", "metadata_completion_label",
    "metadata_missing_summary", "analysis_status", "analysis_time", "final_fasta_path", "imported_at", "updated_at",
  ];
  const baseLabels = [
    "样本名称", "Genome ID", "样本别名", "物种", "病原类型", "MLST ST", "血清型",
    "样本来源", "采样日期", "国家/地区", "性别", "宿主/背景", "样本类型", "测序/组装方法",
    "基因组长度", "总长度", "完整性", "污染率", "Contig 数", "质粒数",
    "耐药基因检出列表", "耐药突变检出列表", "毒力基因检出列表", "主档状态",
    "缺失提示", "分析状态", "分析时间", "FASTA 路径", "导入时间", "更新时间",
  ];
  const metadataKeys = metadataTemplates.map((template) => `metadata_${template.key}`);
  const rows = records.map((record) => {
    const metadataItems = parseArray(record.custom_metadata_json);
    const row = {
      ...record,
      pathogen_type: pathogenLabel(record.pathogen_type),
      analysis_status: metadataValue(metadataItems, "analysis_status"),
      analysis_time: metadataValue(metadataItems, "analysis_time"),
      resistance_gene_hits_export: researchGeneValue(record.resistance_gene_hits || metadataValue(metadataItems, "analysis_resistance_genes"), metadataItems, "analysis_resistance_genes_json"),
      amr_mutation_hits_export: researchMutationValue(record.amr_mutation_hits || metadataValue(metadataItems, "analysis_amr_mutations"), metadataItems),
      virulence_gene_hits_export: researchGeneValue(record.virulence_gene_hits || metadataValue(metadataItems, "analysis_virulence_genes"), metadataItems, "analysis_virulence_genes_json"),
    };
    metadataTemplates.forEach((template) => {
      row[`metadata_${template.key}`] = metadataValue(metadataItems, template.key);
    });
    return row;
  });
  return {
    keys: [...baseKeys, ...metadataKeys],
    labels: [...baseLabels, ...metadataTemplates.map((template) => template.label || template.key)],
    rows,
    file: "sample_master.csv",
  };
}

function researchFastaManifest(records) {
  return {
    keys: ["sample_name", "sample_key", "final_fasta_path", "analysis_status", "analysis_output_dir", "analysis_log_path"],
    labels: ["样本名称", "样本键", "FASTA 路径", "分析状态", "分析输出目录", "分析日志"],
    rows: records.map((record) => {
      const metadataItems = parseArray(record.custom_metadata_json);
      return {
        sample_name: record.sample_name || "",
        sample_key: record.sample_key || "",
        final_fasta_path: record.final_fasta_path || "",
        analysis_status: metadataValue(metadataItems, "analysis_status"),
        analysis_output_dir: metadataValue(metadataItems, "analysis_output_dir"),
        analysis_log_path: metadataValue(metadataItems, "analysis_log_path"),
      };
    }),
    file: "fasta_manifest.csv",
  };
}

function researchGeneHitsLongTable(records) {
  const rows = [];
  records.forEach((record) => {
    const metadataItems = parseArray(record.custom_metadata_json);
    const base = researchLongBase(record);
    researchGeneList(record.resistance_gene_hits || metadataValue(metadataItems, "analysis_resistance_genes"), metadataItems, "analysis_resistance_genes_json")
      .forEach((gene) => rows.push({ ...base, gene_type: "resistance", gene_name: gene }));
    researchGeneList(record.virulence_gene_hits || metadataValue(metadataItems, "analysis_virulence_genes"), metadataItems, "analysis_virulence_genes_json")
      .forEach((gene) => rows.push({ ...base, gene_type: "virulence", gene_name: gene }));
  });
  return {
    keys: ["sample_name", "sample_key", "gene_type", "gene_name", "mlst_st", "serotype_result", "sample_source", "collection_date", "country"],
    labels: ["样本名称", "样本键", "基因类型", "基因名称", "MLST ST", "血清型", "样本来源", "采样日期", "国家/地区"],
    rows,
    file: "gene_hits_long.csv",
  };
}

function researchAmrMutationsLongTable(records) {
  const rows = [];
  records.forEach((record) => {
    const metadataItems = parseArray(record.custom_metadata_json);
    const base = researchLongBase(record);
    const mutationRows = parseArray(metadataValue(metadataItems, "analysis_amr_mutation_hits_json"));
    if (mutationRows.length) {
      mutationRows.forEach((row) => rows.push({
        ...base,
        gene: row.gene || "",
        protein_change: row.protein_change || "",
        nucleotide_change: row.nucleotide_change || "",
        drug_class: row.drug_class || "",
        drug: row.drug || "",
        association: row.association || "",
        evidence_strength: row.evidence_strength || "",
        confidence: row.confidence || "",
        status: row.status || "",
      }));
      return;
    }
    splitResearchList(record.amr_mutation_hits || metadataValue(metadataItems, "analysis_amr_mutations")).forEach((label) => rows.push({ ...base, gene: "", protein_change: label }));
  });
  return {
    keys: ["sample_name", "sample_key", "gene", "protein_change", "nucleotide_change", "drug_class", "drug", "association", "evidence_strength", "confidence", "status", "mlst_st", "serotype_result", "sample_source", "collection_date", "country"],
    labels: ["样本名称", "样本键", "基因", "蛋白变化", "核苷酸变化", "药物类别", "药物", "关联", "证据强度", "置信度", "状态", "MLST ST", "血清型", "样本来源", "采样日期", "国家/地区"],
    rows,
    file: "amr_mutations_long.csv",
  };
}

function researchLongBase(record) {
  return {
    sample_name: record.sample_name || "",
    sample_key: record.sample_key || "",
    mlst_st: record.mlst_st || "",
    serotype_result: record.serotype_result || "",
    sample_source: record.sample_source || "",
    collection_date: record.collection_date || "",
    country: record.country || "",
  };
}

function researchGroupComparisonTables(records) {
  const groupConfigs = [
    { key: "mlst", label: "MLST ST", file: "group_compare_mlst.csv", picker: (record) => normalizeTypingLabel(record.mlst_st, "未分型") },
    { key: "serotype", label: "血清型", file: "group_compare_serotype.csv", picker: (record) => normalizeTypingLabel(record.serotype_result, "未判定") },
    { key: "source", label: "样本来源", file: "group_compare_source.csv", picker: (record) => record.sample_source || "未填写" },
    { key: "year", label: "采样年份", file: "group_compare_year.csv", picker: (record) => sampleCollectionYear(record.collection_date) },
  ];
  return groupConfigs.map((config) => {
    const groups = unique(records.map(config.picker).filter(Boolean)).sort((a, b) => a.localeCompare(b, "zh-CN", { numeric: true }));
    const rows = groups.map((group) => {
      const inGroup = records.filter((record) => config.picker(record) === group);
      const resistanceTop = researchTopItemsForRecords(inGroup, "resistance", 5);
      const virulenceTop = researchTopItemsForRecords(inGroup, "virulence", 5);
      const mutationTop = researchTopMutationsForRecords(inGroup, 5);
      return {
        group_variable: config.label,
        group_value: group,
        sample_count: inGroup.length,
        percent_of_cohort: records.length ? `${((inGroup.length / records.length) * 100).toFixed(1)}%` : "0.0%",
        resistance_gene_top: resistanceTop.join("、"),
        virulence_gene_top: virulenceTop.join("、"),
        amr_mutation_top: mutationTop.join("、"),
        candidate_signal: researchCandidateSignal(group, inGroup, records, resistanceTop, virulenceTop, mutationTop),
      };
    });
    return {
      file: config.file,
      keys: ["group_variable", "group_value", "sample_count", "percent_of_cohort", "resistance_gene_top", "virulence_gene_top", "amr_mutation_top", "candidate_signal"],
      labels: ["分组变量", "分组值", "样本数", "队列占比", "耐药基因 Top", "毒力基因 Top", "耐药突变 Top", "候选信号"],
      rows,
    };
  });
}

function researchTopItemsForRecords(records, geneType, limit = 5) {
  const counts = {};
  records.forEach((record) => {
    const metadataItems = parseArray(record.custom_metadata_json);
    const values = geneType === "resistance"
      ? researchGeneList(record.resistance_gene_hits || metadataValue(metadataItems, "analysis_resistance_genes"), metadataItems, "analysis_resistance_genes_json")
      : researchGeneList(record.virulence_gene_hits || metadataValue(metadataItems, "analysis_virulence_genes"), metadataItems, "analysis_virulence_genes_json");
    values.forEach((value) => {
      counts[value] = (counts[value] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN", { numeric: true }))
    .slice(0, limit)
    .map(([label, count]) => `${label} (${count})`);
}

function researchTopMutationsForRecords(records, limit = 5) {
  const counts = {};
  records.forEach((record) => {
    const metadataItems = parseArray(record.custom_metadata_json);
    researchMutationList(record.amr_mutation_hits || metadataValue(metadataItems, "analysis_amr_mutations"), metadataItems).forEach((value) => {
      counts[value] = (counts[value] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN", { numeric: true }))
    .slice(0, limit)
    .map(([label, count]) => `${label} (${count})`);
}

function researchCandidateSignal(group, inGroup, allRecords, resistanceTop, virulenceTop, mutationTop) {
  if (!inGroup.length) return "";
  const notes = [];
  if (allRecords.length && inGroup.length / allRecords.length >= 0.5 && allRecords.length > 1) notes.push("该组占队列一半以上，可作为主要描述对象");
  if (resistanceTop.length) notes.push(`关注耐药：${resistanceTop.slice(0, 2).join("、")}`);
  if (virulenceTop.length) notes.push(`关注毒力：${virulenceTop.slice(0, 2).join("、")}`);
  if (mutationTop.length) notes.push(`关注突变：${mutationTop.slice(0, 2).join("、")}`);
  return notes.join("；");
}

function sampleCollectionYear(value) {
  const match = String(value || "").match(/\d{4}/);
  return match ? match[0] : "未填写年份";
}

function researchCohortReadme(records, sourceLabel, groupTables = []) {
  const analyzed = records.filter(hasFastaAnalysis).length;
  const complete = records.filter((record) => record.metadata_completion_status === "complete").length;
  const missingRequired = records.filter((record) => record.metadata_completion_status === "missing_required").length;
  const speciesCounts = Object.entries(countBy(records, (record) => record.species_name || record.mlst_species_name || "未填写")).sort((a, b) => b[1] - a[1]);
  const filters = tableActiveFilters().map((item) => item.label).join("；") || "无";
  return [
    "科研队列导出说明",
    "",
    `生成时间：${formatDateTime(new Date().toISOString())}`,
    `导出范围：${sourceLabel}`,
    `样本数量：${records.length}`,
    `当前筛选条件：${filters}`,
    `主档完整：${complete}`,
    `缺关键字段：${missingRequired}`,
    `已完成 FASTA 分析：${analyzed}`,
    "",
    "物种构成：",
    ...(speciesCounts.length ? speciesCounts.map(([label, count]) => `- ${label}: ${count}`) : ["- 无"]),
    "",
    "文件说明：",
    "- sample_master.csv：用于论文表格、课题汇总和队列描述的样本主档表。",
    "- fasta_manifest.csv：用于复跑分析或交给合作方的 FASTA 路径清单。",
    "- gene_hits_long.csv：一行一个样本-基因关系，适合统计耐药/毒力基因频率和绘图。",
    "- amr_mutations_long.csv：一行一个样本-耐药突变关系，适合按突变、药物或基因分组统计。",
    "- group_compare_*.csv：按 ST、血清型、样本来源、采样年份生成的队列对比表，用于快速寻找论文结果部分的候选信号。",
    "- variable_dictionary.csv：变量说明表，解释每列含义、来源、科研用途和缺失值解释。",
    "",
    "分组对比文件：",
    ...(groupTables.length ? groupTables.map((table) => `- ${table.file}: ${table.rows.length} 个分组`) : ["- 无"]),
    "",
    "建议：",
    "投稿或课题结题前，请核对缺关键字段样本、FASTA 分析状态、数据库版本与分析日志路径。",
  ].join("\n");
}

function researchVariableDictionary(...tables) {
  const rows = tables.flatMap((table) => table.keys.map((key, index) => ({
    file: table.file || "",
    variable: key,
    label: table.labels[index] || key,
    source: variableSource(key, table.file),
    research_use: variableResearchUse(key, table.file),
    missing_note: variableMissingNote(key),
  })));
  return {
    keys: ["file", "variable", "label", "source", "research_use", "missing_note"],
    labels: ["文件", "变量名", "中文列名", "数据来源", "科研用途", "缺失值解释"],
    rows,
  };
}

function variableSource(key, file) {
  if (key.startsWith("metadata_")) return "样本主档 Metadata";
  if (["analysis_status", "analysis_time", "analysis_output_dir", "analysis_log_path"].includes(key)) return "FASTA 分析回填";
  if (["resistance_gene_hits_export", "virulence_gene_hits_export", "gene_type", "gene_name", "gene", "protein_change", "nucleotide_change", "drug_class", "drug", "association", "evidence_strength", "confidence", "status"].includes(key)) return "分析结果";
  if (["final_fasta_path"].includes(key) || file === "fasta_manifest.csv") return "导入记录 / 文件路径";
  if (["imported_at", "updated_at"].includes(key)) return "系统记录";
  return "样本主档";
}

function variableResearchUse(key, file) {
  if (["sample_name", "sample_key", "genome_id", "sample_alias"].includes(key)) return "样本识别，不建议作为统计分组变量";
  if (["mlst_st", "serotype_result", "species_name", "pathogen_type", "sample_source", "collection_date", "country", "gender", "sample_type", "sequencing_method"].includes(key) || key.startsWith("metadata_")) return "队列描述、分层分析或分组比较";
  if (["resistance_gene_hits_export", "virulence_gene_hits_export"].includes(key)) return "样本层面的检出概览，正式频率统计建议使用 gene_hits_long.csv";
  if (file === "gene_hits_long.csv") return "基因检出频率、热图、按基因分组统计";
  if (file === "amr_mutations_long.csv") return "耐药突变频率、药物/基因分组统计";
  if (["completeness", "contamination", "contig_count", "plasmid_count", "genome_length", "total_length"].includes(key)) return "测序/组装质量控制与纳入排除说明";
  if (["analysis_status", "analysis_time", "final_fasta_path", "analysis_output_dir", "analysis_log_path"].includes(key)) return "复现分析和证据链追溯";
  return "描述性汇总";
}

function variableMissingNote(key) {
  if (["sample_name", "sample_key"].includes(key)) return "关键识别字段，不应为空";
  if (["final_fasta_path"].includes(key)) return "为空表示无法直接复跑 FASTA 分析";
  if (["analysis_status", "analysis_time"].includes(key)) return "为空通常表示尚未完成 FASTA 分析回填";
  if (["resistance_gene_hits_export", "virulence_gene_hits_export", "gene_name", "gene", "protein_change"].includes(key)) return "为空表示未检出、未分析或结果未回填，需结合分析状态判断";
  if (key.startsWith("metadata_")) return "为空表示该主档字段未填写";
  return "为空表示未填写、未检出或不适用";
}

function metadataValue(metadataItems, key) {
  const item = (metadataItems || []).find((entry) => entry?.key === key);
  const value = item?.value;
  if (value && typeof value === "object" && !Array.isArray(value)) return locationToText(value);
  return String(value || "");
}

function researchHitListValue(value) {
  return stripUiSummarySuffix(value).replace(/\s*等\s*\d+\s*项\s*$/u, "").trim();
}

function researchGeneValue(value, metadataItems, jsonKey) {
  return researchGeneList(value, metadataItems, jsonKey).join("、");
}

function researchGeneList(value, metadataItems, jsonKey) {
  const genes = parseArray(metadataValue(metadataItems, jsonKey)).map((item) => String(item || "").trim()).filter(Boolean);
  if (genes.length) return unique(genes);
  return splitResearchList(researchHitListValue(value));
}

function researchMutationValue(value, metadataItems) {
  return researchMutationList(value, metadataItems).join("、");
}

function researchMutationList(value, metadataItems) {
  const mutationRows = parseArray(metadataValue(metadataItems, "analysis_amr_mutation_hits_json"));
  if (mutationRows.length) {
    return mutationRows.map((row) => {
      const gene = row.gene || "";
      const change = row.protein_change || row.nucleotide_change || "";
      const drug = row.drug || row.drug_class || "";
      return [gene, change, drug].filter(Boolean).join(" ");
    }).filter(Boolean);
  }
  return splitResearchList(researchHitListValue(value));
}

function stripUiSummarySuffix(value) {
  return String(value || "").replace(/\s*等\s*\d+\s*项\s*$/u, "").trim();
}

function splitResearchList(value) {
  return unique(String(value || "")
    .split(/、|,|，|;|；|\n|\r/)
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item) => !/^等\s*\d+\s*项$/u.test(item)));
}

function openTreeModalForSelection() {
  const usesFilteredSelection = Boolean(state.selectedAllMatching);
  const selectedRecords = usesFilteredSelection ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.final_fasta_path);
  const sampleCount = usesFilteredSelection ? Number(state.tableTotal || 0) : selectedRecords.length;
  if (sampleCount < 3) {
    renderOperationError("构建树失败", "构建进化树至少需要 3 个有 fasta 的样本。");
    return;
  }
  state.treeBuildUsesFilteredSelection = usesFilteredSelection;
  const summary = $("#database-tree-selected-summary");
  if (summary) {
    if (usesFilteredSelection) {
      summary.innerHTML = `
        <strong>当前筛选匹配 ${formatNumber(sampleCount)} 个样本</strong>
        <span>${escapeHtml(treeFilteredSelectionSummary())}</span>
      `;
    } else {
      const names = selectedRecords.map((record) => record.sample_name);
      summary.innerHTML = `
        <strong>已选择 ${selectedRecords.length} 个样本</strong>
        <span>${escapeHtml(names.slice(0, 5).join("、"))}${selectedRecords.length > 5 ? ` 等 ${selectedRecords.length} 个` : ""}</span>
        ${selectedRecords.length > 5 ? `<details><summary>展开查看全部样本</summary><p>${escapeHtml(names.join("、"))}</p></details>` : ""}
      `;
    }
  }
  resetTreeParameters();
  openModal($("#database-tree-modal"));
}

function treeFilteredSelectionSummary() {
  const filters = tableActiveFilters().map((item) => item.label);
  return filters.length ? filters.join("；") : "全部当前可见样本；后端会自动排除没有 final fasta 的样本。";
}

function resetTreeParameters() {
  setValue("database_tree_locus", "abcZ");
  setValue("database_tree_note", "");
  setValue("database_tree_model", "GTR+G");
  setValue("database_tree_bootstrap", "0");
  setValue("database_tree_threads", "AUTO");
  setValue("database_tree_seed", "");
  setValue("database_tree_mst_distance", "snp_distance_matrix");
  setValue("database_tree_mst_algorithm", "MSTreeV2");
  setValue("database_tree_mst_threads", "AUTO");
  setValue("database_tree_mst_seed", "");
  renderTreeLocusSuggestions();
  const locusMode = document.querySelector('input[name="database_tree_data_mode"][value="locus"]');
  if (locusMode) locusMode.checked = true;
  const mlMethod = document.querySelector('input[name="database_tree_method"][value="ml"]');
  if (mlMethod) mlMethod.checked = true;
  setValue("database_tree_label", defaultTreeLabel());
  state.treeAnnotationFields = defaultTreeAnnotationFields();
  renderTreeAnnotationControls();
  updateTreeModeUI();
}

function defaultTreeAnnotationFields() {
  return [
    { key: "mlst_st", label: "ST" },
    { key: "serotype", label: "血清型" },
    { key: "source", label: "来源" },
  ];
}

function treeAnnotationCatalog() {
  const treeOnlyFields = [
    { key: "mlst_st", label: "ST" },
    { key: "serotype", label: "血清型" },
    { key: "source", label: "来源" },
    { key: "sample", label: "样本名称" },
    { key: "genome_id", label: "基因组编号" },
  ];
  const fields = [...treeOnlyFields, ...advancedFilterFields(), ...treeGeneAnnotationFields()];
  const seen = new Set();
  return fields.filter((field) => {
    const key = String(field?.key || "").trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).map((field) => ({ key: field.key, label: field.label || field.key }));
}

function treeGeneAnnotationFields() {
  const records = treeAnnotationSourceRecords();
  const counts = new Map();
  records.forEach((record) => {
    treeRecordGenes(record).forEach((gene) => counts.set(gene, (counts.get(gene) || 0) + 1));
  });
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-Hans-CN"))
    .map(([gene]) => ({ key: `gene:${gene}`, label: `基因 ${gene}` }));
}

function treeAnnotationSourceRecords() {
  const selected = state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
  return selected.length ? selected : (state.currentVisibleRecords?.length ? state.currentVisibleRecords : state.records);
}

function treeRecordGenes(record) {
  const metadataItems = parseArray(record.custom_metadata_json);
  const genes = [
    ...researchGeneList(record.resistance_gene_hits, metadataItems, "analysis_resistance_genes_json"),
    ...researchGeneList(record.virulence_gene_hits, metadataItems, "analysis_virulence_genes_json"),
    ...pubmlstAlleleSummaryGenes(metadataValue(metadataItems, "analysis_pubmlst_allele_hits")),
  ];
  return unique(genes.map((gene) => String(gene || "").trim()).filter(Boolean));
}

function pubmlstAlleleSummaryGenes(value) {
  return splitResearchList(stripUiSummarySuffix(value))
    .map((item) => String(item || "").split(":", 1)[0].replace(/^'/, "").trim())
    .filter(Boolean);
}

function normalizeTreeAnnotationFields(items, { allowEmpty = false } = {}) {
  const catalog = new Map(treeAnnotationCatalog().map((item) => [item.key, item]));
  const selected = [];
  const seen = new Set();
  (Array.isArray(items) ? items : []).forEach((item) => {
    const key = String(item?.key || item || "").trim();
    if (!key || seen.has(key) || !catalog.has(key)) return;
    selected.push({ key, label: catalog.get(key).label || key });
    seen.add(key);
  });
  if (selected.length) return selected.slice(0, 12);
  return allowEmpty ? [] : defaultTreeAnnotationFields();
}

function renderTreeAnnotationControls() {
  state.treeAnnotationFields = normalizeTreeAnnotationFields(state.treeAnnotationFields);
  const picker = $("#database_tree_annotation_picker");
  const list = $("#database-tree-annotation-list");
  const selectedKeys = new Set(state.treeAnnotationFields.map((item) => item.key));
  if (list) {
    list.innerHTML = state.treeAnnotationFields.map((item) => `
      <span class="database-tree-annotation-chip">
        ${escapeHtml(item.label)}
        <button type="button" title="移除 ${escapeAttr(item.label)}" data-tree-annotation-remove="${escapeAttr(item.key)}">×</button>
      </span>
    `).join("") || `<span class="database-tree-annotation-empty">不展示注释字段</span>`;
  }
  if (picker) {
    const available = treeAnnotationCatalog().filter((item) => !selectedKeys.has(item.key));
    picker.innerHTML = `<option value="">追加注释字段...</option>${available.map((item) => `<option value="${escapeAttr(item.key)}">${escapeHtml(item.label)}</option>`).join("")}`;
    picker.disabled = state.treeAnnotationFields.length >= 12 || !available.length;
    picker.value = "";
  }
}

function handleTreeAnnotationPickerChange(event) {
  const key = String(event.target.value || "").trim();
  if (!key) return;
  const item = treeAnnotationCatalog().find((field) => field.key === key);
  if (item) {
    state.treeAnnotationFields = normalizeTreeAnnotationFields([...state.treeAnnotationFields, item], { allowEmpty: true });
    renderTreeAnnotationControls();
  }
  event.target.value = "";
}

function handleTreeAnnotationListClick(event) {
  const button = event.target.closest("[data-tree-annotation-remove]");
  if (!button) return;
  state.treeAnnotationFields = normalizeTreeAnnotationFields(
    state.treeAnnotationFields.filter((item) => item.key !== button.dataset.treeAnnotationRemove),
    { allowEmpty: true },
  );
  renderTreeAnnotationControls();
}

function currentTreeSelection() {
  const treeDataMode = document.querySelector('input[name="database_tree_data_mode"]:checked')?.value || "locus";
  const treeMethod = document.querySelector('input[name="database_tree_method"]:checked')?.value || "ml";
  const locus = value("database_tree_locus") || "abcZ";
  return { treeDataMode, treeMethod, locus };
}

function defaultTreeLabel(treeDataMode, treeMethod, locus) {
  const selection = currentTreeSelection();
  const dataMode = treeDataMode || selection.treeDataMode;
  const method = treeMethod || selection.treeMethod;
  const locusName = safeTreeNamePart(locus || selection.locus || "abcZ");
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  if (dataMode === "locus" && method === "mst") return `${locusName}_MST_${date}`;
  if (dataMode === "locus") return `${locusName}_ML_tree_${date}`;
  if (method === "mst") return `whole_genome_MST_${date}`;
  return `whole_genome_ML_tree_${date}`;
}

function safeTreeNamePart(value) {
  return String(value || "tree").trim().replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "") || "tree";
}

function treeCombinationLabel(treeDataMode, treeMethod) {
  const dataLabel = treeDataMode === "locus" ? "Locus" : "全基因组";
  const methodLabel = treeMethod === "mst" ? "最小生成树" : "最大似然树";
  return `${dataLabel} ${methodLabel}`;
}

async function submitTreeForm(event) {
  event.preventDefault();
  const usesFilteredSelection = Boolean(state.treeBuildUsesFilteredSelection || state.selectedAllMatching);
  const selectedRecords = usesFilteredSelection ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.final_fasta_path);
  const sampleCount = usesFilteredSelection ? Number(state.tableTotal || 0) : selectedRecords.length;
  if (sampleCount < 3) {
    closeModal($("#database-tree-modal"));
    renderOperationError("构建树失败", "构建进化树至少需要 3 个有 fasta 的样本。");
    return;
  }
  const treeDataMode = document.querySelector('input[name="database_tree_data_mode"]:checked')?.value || "locus";
  const treeMethod = document.querySelector('input[name="database_tree_method"]:checked')?.value || "ml";
  const locus = value("database_tree_locus");
  const label = value("database_tree_label") || defaultTreeLabel(treeDataMode, treeMethod, locus);
  const note = value("database_tree_note");
  const model = value("database_tree_model") || "GTR+G";
  const bootstrap = Number(value("database_tree_bootstrap") || 0);
  const threads = treeMethod === "mst" ? (value("database_tree_mst_threads") || "AUTO") : (value("database_tree_threads") || "AUTO");
  const seed = treeMethod === "mst" ? value("database_tree_mst_seed") : value("database_tree_seed");
  const mstDistanceSource = treeDataMode === "locus" ? "locus_sequence" : (value("database_tree_mst_distance") || "snp_distance_matrix");
  const mstAlgorithm = value("database_tree_mst_algorithm") || "MSTreeV2";
  const annotationFields = normalizeTreeAnnotationFields(state.treeAnnotationFields, { allowEmpty: true });
  if (treeDataMode === "locus" && !locus) {
    renderOperationError("构建树失败", "按 locus 建树必须填写 locus 名称。");
    return;
  }
  const confirmed = await confirmTreeBuild({
    sampleCount,
    selectionScopeLabel: usesFilteredSelection ? "当前筛选匹配" : "已勾选样本",
    treeDataMode,
    treeMethod,
    locus,
    label,
    model,
    bootstrap,
    threads,
    seed,
    mstDistanceSource,
    mstAlgorithm,
    annotationFields,
  });
  if (!confirmed) return;
  const submitButton = $("#submit-database-tree");
  clearDatabaseOperationResult();
  if (submitButton) submitButton.disabled = true;
  try {
    const selectionPayload = usesFilteredSelection
      ? buildSampleQueryPayload({ page: 1, selection_scope: "filtered", sample_keys: [] })
      : { sample_keys: selectedRecords.map((record) => record.sample_key), selection_scope: "explicit" };
    const job = await requestJson("/api/database/tree", {
      method: "POST",
      body: {
        ...selectionPayload,
        tree_data_mode: treeDataMode,
        tree_method: treeMethod,
        locus_name: locus,
        mode: treeDataMode,
        locus,
        label,
        tree_name: label,
        note,
        model,
        bootstrap,
        threads,
        seed,
        mst_distance_source: mstDistanceSource,
        mst_algorithm: mstAlgorithm,
        annotation_fields: annotationFields,
      },
    });
    closeModal($("#database-tree-modal"));
    state.treeJob = job;
    activateMainTab("phylogeny-tab", { skipLoad: true });
    renderTreeJobProgress(job);
    await loadTreeRuns({ force: true });
    startTreeJobPolling(job.job_id);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

function confirmTreeBuild(config) {
  const modal = $("#database-tree-confirm-modal");
  const summary = $("#database-tree-confirm-summary");
  const confirmButton = $("#confirm-database-tree-submit");
  if (!modal || !summary || !confirmButton) return Promise.resolve(true);
  const dataSource = config.treeDataMode === "locus" ? `Locus ${config.locus || "-"}` : "全基因组 fasta";
  const method = config.treeMethod === "mst" ? "最小生成树" : "最大似然树";
  const methodDetail = config.treeMethod === "mst"
    ? `${mstDistanceSourceLabel(config.mstDistanceSource, config.treeDataMode)} · ${config.mstAlgorithm || "MSTreeV2"}`
    : `${config.model || "GTR+G"} · Bootstrap ${config.bootstrap || "不计算"}`;
  const output = config.treeMethod === "mst"
    ? (config.treeDataMode === "locus" ? "MST 图、Newick、locus alignment、GrapeTree 日志" : "MST 图、Newick、alignment、GrapeTree 日志")
    : "Newick 树文件、alignment、IQ-TREE 日志、元数据";
  const annotationText = (config.annotationFields || []).length
    ? config.annotationFields.map((item) => item.label || item.key).join("、")
    : "不展示";
  summary.innerHTML = `
    <dl>
      <div><dt>样本范围</dt><dd>${escapeHtml(config.selectionScopeLabel || "已勾选样本")}</dd></div>
      <div><dt>样本数</dt><dd>${escapeHtml(String(config.sampleCount || 0))} 个</dd></div>
      <div><dt>数据来源</dt><dd>${escapeHtml(dataSource)}</dd></div>
      <div><dt>构树方法</dt><dd>${escapeHtml(method)}</dd></div>
      <div><dt>方法参数</dt><dd>${escapeHtml(methodDetail)}</dd></div>
      <div><dt>线程</dt><dd>${escapeHtml(config.threads || "AUTO")}</dd></div>
      <div><dt>注释字段</dt><dd>${escapeHtml(annotationText)}</dd></div>
      <div><dt>树名称</dt><dd>${escapeHtml(config.label || "-")}</dd></div>
      <div><dt>结果文件</dt><dd>${escapeHtml(output)}</dd></div>
    </dl>
  `;
  confirmButton.textContent = `确认构建${treeCombinationLabel(config.treeDataMode, config.treeMethod)}`;
  openModal(modal);
  return new Promise((resolve) => {
    state.treeBuildConfirmResolve = resolve;
  });
}

function resolveTreeBuildConfirmation(confirmed) {
  if (typeof state.treeBuildConfirmResolve === "function") {
    const resolve = state.treeBuildConfirmResolve;
    state.treeBuildConfirmResolve = null;
    resolve(Boolean(confirmed));
  }
  closeModal($("#database-tree-confirm-modal"));
}

function mstDistanceSourceLabel(value, treeDataMode) {
  if (treeDataMode === "locus" || value === "locus_sequence") return "locus best-hit 序列距离";
  return ({
    snp_distance_matrix: "SNP distance matrix",
    pairwise_distance: "pairwise distance",
  }[value] || "SNP distance matrix");
}

function openGeneNeighborhoodModalForSelection() {
  const selectedRecords = state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
  if (!selectedRecords.length) {
    renderOperationError("基因邻域失败", "请先选择至少一个样本。");
    return;
  }
  state.geneNeighborhoodSelectedRecords = selectedRecords;
  const summary = $("#database-gene-neighborhood-selected-summary");
  if (summary) {
    summary.innerHTML = `
      <strong>已选择 ${selectedRecords.length} 个样本</strong>
      <span>${escapeHtml(selectedRecords.slice(0, 6).map((record) => record.sample_name).join("、"))}${selectedRecords.length > 6 ? ` 等 ${selectedRecords.length} 个` : ""}</span>
    `;
  }
  setValue("database_gene_neighborhood_center", "");
  setValue("database_gene_neighborhood_title", "");
  const titleInput = $("#database_gene_neighborhood_title");
  if (titleInput) titleInput.dataset.autoTitle = "true";
  setValue("database_gene_neighborhood_flank", "10000");
  setValue("database_gene_neighborhood_sort", "selection");
  setValue("database_gene_neighborhood_identity", "80");
  state.geneNeighborhoodGenes = [];
  state.geneNeighborhood = null;
  const modalStatus = $("#database-gene-neighborhood-modal-status");
  if (modalStatus) modalStatus.textContent = "正在读取已选样本的基因注释候选...";
  renderGeneNeighborhoodSuggestions();
  loadGeneNeighborhoodGeneOptions(selectedRecords);
  toggleGeneNeighborhoodExport(false);
  openModal($("#database-gene-neighborhood-modal"));
}

async function loadGeneNeighborhoodGeneOptions(selectedRecords) {
  try {
    const result = await requestJson("/api/database/gene-neighborhood/genes", {
      method: "POST",
      body: { sample_keys: selectedRecords.map((record) => record.sample_key) },
    });
    state.geneNeighborhoodGenes = Array.isArray(result.items) ? result.items : [];
    applyDefaultGeneNeighborhoodCenter();
    renderGeneNeighborhoodSuggestions();
    const modalStatus = $("#database-gene-neighborhood-modal-status");
    if (modalStatus) modalStatus.textContent = state.geneNeighborhoodGenes.length
      ? "已读取基因候选。确认中心基因和范围后提交，结果会进入基因邻域结果页。"
      : "没有读取到可用基因候选，仍可手动输入中心基因。";
  } catch (error) {
    state.geneNeighborhoodGenes = [];
    renderGeneNeighborhoodSuggestions();
    const modalStatus = $("#database-gene-neighborhood-modal-status");
    if (modalStatus) modalStatus.textContent = "基因候选读取失败，仍可手动输入中心基因。";
  }
}

async function submitGeneNeighborhoodForm(event) {
  event.preventDefault();
  const selectedRecords = state.geneNeighborhoodSelectedRecords.length
    ? state.geneNeighborhoodSelectedRecords
    : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
  if (!selectedRecords.length) {
    const modalStatus = $("#database-gene-neighborhood-modal-status");
    if (modalStatus) modalStatus.textContent = "请先选择至少一个样本。";
    return;
  }
  const centerGene = value("database_gene_neighborhood_center");
  const title = value("database_gene_neighborhood_title") || defaultGeneNeighborhoodTitle(centerGene);
  const flankBp = Number(value("database_gene_neighborhood_flank") || 10000);
  const identityThreshold = Math.max(50, Math.min(100, Number(value("database_gene_neighborhood_identity") || 80)));
  if (!centerGene) {
    const modalStatus = $("#database-gene-neighborhood-modal-status");
    if (modalStatus) modalStatus.textContent = "请输入中心基因名称。";
    return;
  }
  const submitButton = $("#submit-database-gene-neighborhood");
  const previousLabel = submitButton?.textContent || "生成图";
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "生成中...";
  }
  toggleGeneNeighborhoodExport(false);
  closeModal($("#database-gene-neighborhood-modal"));
  activateMainTab("gene-neighborhood-tab");
  window.history.replaceState(null, "", "#gene-neighborhood-tab");
  renderGeneNeighborhoodMessage("正在生成基因邻域图", `正在读取 ${selectedRecords.length} 个样本的 GFF 注释，并按 ${centerGene} ±${humanReadableBp(flankBp)} 抽取 CDS。`, "loading");
  const run = createGeneNeighborhoodRun({
    status: "running",
    title,
    centerGene,
    flankBp,
    sortMode: value("database_gene_neighborhood_sort") || "selection",
    identityThreshold,
    sampleNames: selectedRecords.map((record) => record.sample_name),
    message: "正在读取 GFF 注释并绘图",
  });
  upsertGeneNeighborhoodRun(run);
  try {
    const result = await requestJson("/api/database/gene-neighborhood", {
      method: "POST",
      body: {
        sample_keys: selectedRecords.map((record) => record.sample_key),
        center_gene: centerGene,
        flank_bp: flankBp,
        blast_identity_threshold: identityThreshold,
      },
    });
    state.geneNeighborhood = result;
    result.title = title;
    run.status = "completed";
    run.message = "已完成";
    run.result = result;
    run.completedAt = new Date().toISOString();
    upsertGeneNeighborhoodRun(run);
    renderGeneNeighborhood(result);
    toggleGeneNeighborhoodExport(Boolean(result.rows?.some((row) => row.status === "ok")));
  } catch (error) {
    run.status = "failed";
    run.message = error.message || "请求失败";
    run.completedAt = new Date().toISOString();
    upsertGeneNeighborhoodRun(run);
    renderGeneNeighborhoodMessage("基因邻域生成失败", error.message || "请求失败，请检查中心基因或样本注释。", "error");
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = previousLabel;
    }
  }
}

function renderGeneNeighborhoodMessage(title, message, tone = "loading") {
  const target = $("#database-gene-neighborhood-result");
  if (!target) return;
  target.innerHTML = `
    <div class="gene-neighborhood-status is-${escapeAttr(tone)}">
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(message)}</p>
    </div>
  `;
}

function renderGeneNeighborhood(result, options = {}) {
  const target = $("#database-gene-neighborhood-result");
  if (!target) return;
  try {
    const okRows = sortedGeneNeighborhoodRows((result.rows || []).filter((row) => row.status === "ok" && row.genes?.length));
    const failedRows = (result.rows || []).filter((row) => row.status !== "ok");
    if (!okRows.length) {
      renderGeneNeighborhoodMessage("未能绘制基因邻域", failedRows.map((row) => `${row.sample_name}: ${row.message}`).join("；") || "没有找到可绘制的 CDS 注释。", "error");
      return;
    }
    syncGeneNeighborhoodFlipState(result, okRows);
    const products = uniqueGeneProducts(okRows);
    const colorMap = new Map(products.map((product, index) => [product, GENE_CLUSTER_PALETTE[index % GENE_CLUSTER_PALETTE.length]]));
    const availableWidth = Math.max(760, Math.floor(target.getBoundingClientRect().width || target.clientWidth || 1120));
    const svg = buildGeneNeighborhoodSvg(okRows, result, colorMap, { availableWidth });
    const title = geneNeighborhoodDisplayTitle(result);
    target.innerHTML = `
      <div class="gene-neighborhood-toolbar">
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(okRows.length)} / ${escapeHtml(result.rows?.length || 0)} 个样本可绘制 · ±${humanReadableBp(result.flank_bp)} · 连接带仅显示 BLAST identity ≥ ${formatBlastIdentity(geneNeighborhoodIdentityThreshold(result))}</span>
      </div>
      ${renderGeneNeighborhoodRowActionBar(okRows)}
      <div class="gene-neighborhood-canvas">${svg}</div>
      ${failedRows.length ? `<div class="database-empty-state compact">${escapeHtml(failedRows.map((row) => `${row.sample_name}: ${row.message}`).join("；"))}</div>` : ""}
      ${renderGeneClusterLegend(products, colorMap)}
    `;
    const canvas = target.querySelector(".gene-neighborhood-canvas");
    if (canvas && options.resetCanvasScroll !== false) canvas.scrollLeft = 0;
    bindGeneNeighborhoodRowActions(target);
    bindGeneNeighborhoodTooltip(target);
  } catch (error) {
    renderGeneNeighborhoodMessage("基因邻域渲染失败", error.message || "图形渲染异常。", "error");
  }
}

function rerenderGeneNeighborhoodInPlace() {
  if (!state.geneNeighborhood) return;
  const scrollRoot = document.scrollingElement || document.documentElement;
  const pageLeft = window.scrollX || scrollRoot.scrollLeft || 0;
  const pageTop = window.scrollY || scrollRoot.scrollTop || 0;
  const oldCanvas = $("#database-gene-neighborhood-result .gene-neighborhood-canvas");
  const canvasLeft = oldCanvas?.scrollLeft || 0;
  const canvasTop = oldCanvas?.scrollTop || 0;
  renderGeneNeighborhood(state.geneNeighborhood, { resetCanvasScroll: false });
  requestAnimationFrame(() => {
    const nextCanvas = $("#database-gene-neighborhood-result .gene-neighborhood-canvas");
    if (nextCanvas) {
      nextCanvas.scrollLeft = canvasLeft;
      nextCanvas.scrollTop = canvasTop;
    }
    window.scrollTo(pageLeft, pageTop);
  });
}

function geneNeighborhoodFlipKey(result, rows) {
  const samplePart = rows.map((row) => row.sample_name || row.sample_id || "").join("|");
  return [result?.title || "", result?.center_gene || "", result?.flank_bp || "", samplePart].join("::");
}

function geneNeighborhoodRowKey(row) {
  return String(row?.sample_name || row?.sample_id || "").trim();
}

function syncGeneNeighborhoodFlipState(result, rows) {
  const key = geneNeighborhoodFlipKey(result, rows);
  if (state.geneNeighborhoodFlipKey !== key) {
    state.geneNeighborhoodFlipKey = key;
    state.geneNeighborhoodFlippedRows = new Set();
    state.geneNeighborhoodRowAliases = {};
    state.geneNeighborhoodActiveRowKey = "";
  }
  const valid = new Set(rows.map(geneNeighborhoodRowKey).filter(Boolean));
  state.geneNeighborhoodFlippedRows = new Set([...state.geneNeighborhoodFlippedRows].filter((item) => valid.has(item)));
  state.geneNeighborhoodRowAliases = Object.fromEntries(Object.entries(state.geneNeighborhoodRowAliases || {}).filter(([item]) => valid.has(item)));
  if (state.geneNeighborhoodActiveRowKey && !valid.has(state.geneNeighborhoodActiveRowKey)) {
    state.geneNeighborhoodActiveRowKey = "";
  }
}

function geneNeighborhoodRowDisplayName(row) {
  const key = geneNeighborhoodRowKey(row);
  return String(state.geneNeighborhoodRowAliases?.[key] || row?.sample_name || key || "样本").trim();
}

function renderGeneNeighborhoodRowActionBar(rows) {
  const activeKey = state.geneNeighborhoodActiveRowKey;
  const row = rows.find((item) => geneNeighborhoodRowKey(item) === activeKey);
  if (!row) {
    return `
      <div class="gene-neighborhood-row-hint">
        <strong>行操作</strong>
        <span>点击图左侧样本名称，可翻转该行方向或修改显示名称。</span>
      </div>
    `;
  }
  const flipped = state.geneNeighborhoodFlippedRows.has(activeKey);
  const displayName = geneNeighborhoodRowDisplayName(row);
  return `
    <div class="gene-neighborhood-row-actionbar" aria-label="样本行操作">
      <div>
        <strong>${escapeHtml(row.sample_name || activeKey)}</strong>
        <span>${flipped ? "当前行已翻转" : "当前行保持原始方向"}</span>
      </div>
      <label>
        <span>显示名称</span>
        <input id="gene-neighborhood-row-alias-input" value="${escapeAttr(displayName)}" data-gene-row-alias="${escapeAttr(activeKey)}">
      </label>
      <div class="gene-neighborhood-row-actions">
        <button class="${flipped ? "is-flipped" : ""}" type="button" data-gene-row-flip="${escapeAttr(activeKey)}">${flipped ? "恢复方向" : "翻转方向"}</button>
        <button type="button" data-gene-row-alias-apply="${escapeAttr(activeKey)}">应用名称</button>
        <button type="button" data-gene-row-alias-clear="${escapeAttr(activeKey)}">清除名称</button>
        <button type="button" data-gene-row-close>关闭</button>
      </div>
    </div>
  `;
}

function bindGeneNeighborhoodRowActions(container) {
  container.querySelector(".gene-neighborhood-canvas")?.addEventListener("click", (event) => {
    const label = event.target.closest("[data-gene-row-action]");
    if (!label) return;
    state.geneNeighborhoodActiveRowKey = label.dataset.geneRowAction || "";
    rerenderGeneNeighborhoodInPlace();
  });
  container.querySelector(".gene-neighborhood-canvas")?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const label = event.target.closest("[data-gene-row-action]");
    if (!label) return;
    event.preventDefault();
    state.geneNeighborhoodActiveRowKey = label.dataset.geneRowAction || "";
    rerenderGeneNeighborhoodInPlace();
  });
  container.querySelector(".gene-neighborhood-row-actionbar")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gene-row-flip]");
    if (button) {
      const key = button.dataset.geneRowFlip || "";
      if (!key) return;
      if (state.geneNeighborhoodFlippedRows.has(key)) {
        state.geneNeighborhoodFlippedRows.delete(key);
      } else {
        state.geneNeighborhoodFlippedRows.add(key);
      }
      state.geneNeighborhoodActiveRowKey = key;
      rerenderGeneNeighborhoodInPlace();
      return;
    }
    const apply = event.target.closest("[data-gene-row-alias-apply]");
    if (apply) {
      applyGeneNeighborhoodRowAlias(apply.dataset.geneRowAliasApply || "");
      return;
    }
    const clear = event.target.closest("[data-gene-row-alias-clear]");
    if (clear) {
      const key = clear.dataset.geneRowAliasClear || "";
      delete state.geneNeighborhoodRowAliases[key];
      state.geneNeighborhoodActiveRowKey = key;
      rerenderGeneNeighborhoodInPlace();
      return;
    }
    if (event.target.closest("[data-gene-row-close]")) {
      state.geneNeighborhoodActiveRowKey = "";
      rerenderGeneNeighborhoodInPlace();
    }
  });
  container.querySelector("[data-gene-row-alias]")?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    applyGeneNeighborhoodRowAlias(event.currentTarget.dataset.geneRowAlias || "");
  });
}

function applyGeneNeighborhoodRowAlias(key) {
  if (!key) return;
  const input = $("#gene-neighborhood-row-alias-input");
  const nextName = String(input?.value || "").trim();
  if (nextName) {
    state.geneNeighborhoodRowAliases[key] = nextName;
  } else {
    delete state.geneNeighborhoodRowAliases[key];
  }
  state.geneNeighborhoodActiveRowKey = key;
  rerenderGeneNeighborhoodInPlace();
}

function createGeneNeighborhoodRun(partial) {
  return {
    id: `gene_${Date.now()}_${Math.random().toString(16).slice(2)}`,
    createdAt: new Date().toISOString(),
    ...partial,
  };
}

function upsertGeneNeighborhoodRun(run) {
  const index = state.geneNeighborhoodRuns.findIndex((item) => item.id === run.id);
  if (index >= 0) {
    state.geneNeighborhoodRuns.splice(index, 1, { ...run });
  } else {
    state.geneNeighborhoodRuns.unshift({ ...run });
  }
  state.geneNeighborhoodRuns = state.geneNeighborhoodRuns.slice(0, 30);
  saveGeneNeighborhoodRuns();
  renderGeneNeighborhoodRuns();
}

function renderGeneNeighborhoodRuns() {
  const target = $("#database-gene-neighborhood-history-list");
  if (!target) return;
  const runs = state.geneNeighborhoodRuns || [];
  if (!runs.length) {
    target.innerHTML = `<div class="database-tree-history-empty">还没有基因邻域结果。</div>`;
    return;
  }
  const filteredRuns = filterGeneNeighborhoodRuns(runs);
  if (!filteredRuns.length) {
    target.innerHTML = `<div class="database-tree-history-empty">没有匹配的基因邻域结果。</div>`;
    return;
  }
  target.innerHTML = filteredRuns.map((run) => {
    const statusLabelText = run.status === "completed" ? "完成" : run.status === "failed" ? "失败" : "运行中";
    const actions = [
      run.status === "completed" ? `<button class="primary" type="button" data-gene-run-open="${escapeAttr(run.id)}">打开</button>` : "",
      `<button class="danger" type="button" data-gene-run-delete="${escapeAttr(run.id)}">删除</button>`,
    ].filter(Boolean).join("");
    const sampleCount = (run.sampleNames || []).length;
    const displayTitle = run.title || defaultGeneNeighborhoodTitle(run.centerGene);
    const parameterText = [
      run.centerGene ? `中心基因 ${run.centerGene}` : "",
      run.flankBp ? `范围 ±${humanReadableBp(run.flankBp)}` : "",
      run.identityThreshold ? `BLAST identity ≥ ${run.identityThreshold}%` : "",
      run.sortMode ? `排序 ${geneNeighborhoodSortLabel(run.sortMode)}` : "",
    ].filter(Boolean).join(" · ");
    return `
      <article class="database-tree-history-card gene-neighborhood-run-card is-${escapeAttr(run.status || "running")}">
        <div>
          <strong>${escapeHtml(displayTitle)}</strong>
          <span>${escapeHtml([statusLabelText, `${sampleCount} 个样本`, formatDateTime(run.createdAt)].filter(Boolean).join(" · "))}</span>
          ${parameterText ? `<span class="database-tree-history-params">${escapeHtml(parameterText)}</span>` : ""}
          ${run.message ? `<p>${escapeHtml(run.message)}</p>` : ""}
        </div>
        <div class="database-tree-history-actions">${actions}</div>
      </article>
    `;
  }).join("");
}

function filterGeneNeighborhoodRuns(runs) {
  const query = String(state.geneRunSearch || "").trim().toLowerCase();
  const status = state.geneRunStatusFilter || "all";
  return runs.filter((run) => {
    if (status !== "all" && (run.status || "running") !== status) return false;
    if (!query) return true;
    const haystack = [
      run.title,
      run.centerGene,
      run.message,
      run.status,
      ...(run.sampleNames || []),
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  });
}

async function deleteGeneNeighborhoodRun(runId) {
  if (!runId) return;
  const run = state.geneNeighborhoodRuns.find((item) => item.id === runId);
  const label = run?.title || run?.centerGene || "该基因邻域结果";
  if (!(await appConfirm({
    title: "删除基因邻域结果",
    message: "此操作只删除本机保存的结果记录。",
    subject: label,
    detail: "原始样本与当前数据库不会受影响。",
    confirmText: "删除结果",
  }))) return;
  state.geneNeighborhoodRuns = state.geneNeighborhoodRuns.filter((item) => item.id !== runId);
  if (state.geneNeighborhood === run?.result) {
    state.geneNeighborhood = null;
    renderGeneNeighborhoodMessage("已删除当前基因邻域结果", "可从样本列表重新生成。", "loading");
    toggleGeneNeighborhoodExport(false);
  }
  saveGeneNeighborhoodRuns();
  renderGeneNeighborhoodRuns();
  showToast("基因邻域结果已删除");
}

function geneNeighborhoodSortLabel(value) {
  return ({ selection: "当前选择顺序", center: "中心基因坐标", sample: "样本名称" }[value] || value || "-");
}

function applyDefaultGeneNeighborhoodCenter() {
  const input = $("#database_gene_neighborhood_center");
  if (!input || input.value.trim()) return;
  const candidates = state.geneNeighborhoodGenes || [];
  const preferred = ["accD", "aroC", "abcZ", "adk", "porA", "penA"];
  const selected = preferred
    .map((name) => candidates.find((item) => String(item.value || "").toLowerCase() === name.toLowerCase()))
    .find(Boolean)
    || candidates.find((item) => item.kind === "gene" && item.value)
    || candidates.find((item) => item.value);
  if (!selected?.value) return;
  setValue("database_gene_neighborhood_center", selected.value);
  syncGeneNeighborhoodTitleFromCenter(true);
}

function loadGeneNeighborhoodRuns() {
  try {
    const parsed = JSON.parse(localStorage.getItem("databaseGeneNeighborhoodRuns") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveGeneNeighborhoodRuns() {
  try {
    localStorage.setItem("databaseGeneNeighborhoodRuns", JSON.stringify(state.geneNeighborhoodRuns || []));
  } catch {
    // Local storage can be unavailable in private contexts; task UI still works for the current session.
  }
}

function defaultGeneNeighborhoodTitle(centerGene) {
  return `${String(centerGene || "gene").trim() || "gene"} cluster`;
}

function geneNeighborhoodDisplayTitle(result) {
  return String(result?.title || defaultGeneNeighborhoodTitle(result?.center_gene)).trim();
}

function syncGeneNeighborhoodTitleFromCenter(force = false) {
  const input = $("#database_gene_neighborhood_title");
  if (!input) return;
  const shouldSync = force || input.dataset.autoTitle !== "false" || !input.value.trim();
  if (!shouldSync) return;
  input.value = defaultGeneNeighborhoodTitle(value("database_gene_neighborhood_center") || "gene");
  input.dataset.autoTitle = "true";
}

function sortedGeneNeighborhoodRows(rows) {
  const mode = value("database_gene_neighborhood_sort") || "selection";
  const copy = rows.slice();
  if (mode === "sample") {
    return copy.sort((a, b) => String(a.sample_name || "").localeCompare(String(b.sample_name || ""), "zh-Hans-CN"));
  }
  if (mode === "center") {
    return copy.sort((a, b) => Number(a.center_start || 0) - Number(b.center_start || 0) || String(a.sample_name || "").localeCompare(String(b.sample_name || ""), "zh-Hans-CN"));
  }
  return copy;
}

const GENE_CLUSTER_PALETTE = ["#4e79a7", "#59a14f", "#f28e2b", "#b07aa1", "#76b7b2", "#edc948", "#e15759", "#9c755f", "#86bc86", "#8cd17d", "#a0cbe8", "#ffbe7d"];
function buildGeneNeighborhoodSvg(rows, result, colorMap, options = {}) {
  const longestSampleName = rows.reduce((max, row) => Math.max(max, String(row.sample_name || "").length), 0);
  const sampleLabelWidth = Math.min(320, Math.max(212, 28 + longestSampleName * 7.8));
  const left = sampleLabelWidth + 20;
  const right = 24;
  const top = 56;
  const rowGap = 64;
  const trackWidth = Math.max(760, Math.min(960, Math.max(1, Number(options.availableWidth) || 1120) - left - right));
  const width = left + trackWidth + right;
  const plotInset = 10;
  const plotLeft = left + plotInset;
  const plotWidth = trackWidth - plotInset * 2;
  const arrowHeight = 18;
  const height = top + rows.length * rowGap + 34;
  const centerGene = String(result.center_gene || "").toLowerCase();
  const domainPadding = geneNeighborhoodDomainPadding(rows);
  const parts = [`<svg id="gene-neighborhood-svg" class="gene-neighborhood-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="基因邻域图">`];
  parts.push(`<text class="gene-cluster-title" x="${plotLeft + plotWidth / 2}" y="28" text-anchor="middle">${escapeHtml(geneNeighborhoodDisplayTitle(result))}</text>`);
  const rowLayouts = rows.map((row, rowIndex) => {
    const y = top + rowIndex * rowGap;
    const domainStart = Number(row.window_start) - domainPadding.left;
    const domainEnd = Number(row.window_end) + domainPadding.right;
    const scale = plotWidth / Math.max(1, domainEnd - domainStart);
    const flipped = state.geneNeighborhoodFlippedRows.has(geneNeighborhoodRowKey(row));
    const genes = (row.genes || []).map((gene) => {
      const rawX1 = plotLeft + (Number(gene.start) - domainStart) * scale;
      const rawX2 = plotLeft + (Number(gene.end) - domainStart) * scale;
      const baseX1 = Math.min(rawX1, rawX2);
      const baseX2 = Math.max(rawX1, rawX2);
      const x1 = flipped ? plotLeft + plotWidth - (baseX2 - plotLeft) : baseX1;
      const x2 = flipped ? plotLeft + plotWidth - (baseX1 - plotLeft) : baseX2;
      return { gene, x1, x2, width: Math.max(8, x2 - x1), flipped };
    });
    return { row, y, scale, domainStart, genes, flipped };
  });
  parts.push(renderGeneNeighborhoodLinks(rowLayouts, colorMap, result));
  rows.forEach((row, rowIndex) => {
    const layout = rowLayouts[rowIndex];
    const y = layout.y;
    parts.push(`<line class="gene-cluster-baseline" x1="${plotLeft}" y1="${y}" x2="${plotLeft + plotWidth}" y2="${y}"></line>`);
    layout.genes.forEach(({ gene, x1, width: w, flipped }) => {
      const isCenter = [gene.gene, gene.label, gene.locus_tag].some((item) => String(item || "").toLowerCase() === centerGene)
        || (Number(gene.start) === Number(row.center_start) && Number(gene.end) === Number(row.center_end));
      const color = colorMap.get(gene.product || "hypothetical protein") || "#dbe4ef";
      const nativeDirection = gene.strand === "-" ? "left" : "right";
      const direction = flipped ? (nativeDirection === "left" ? "right" : "left") : nativeDirection;
      parts.push(arrowPath(x1, y - arrowHeight / 2, w, arrowHeight, direction, color, isCenter, gene, row.sample_name, flipped));
    });
    const rawCx1 = plotLeft + (Number(row.center_start) - layout.domainStart) * layout.scale;
    const rawCx2 = plotLeft + (Number(row.center_end) - layout.domainStart) * layout.scale;
    const baseCx1 = Math.min(rawCx1, rawCx2);
    const baseCx2 = Math.max(rawCx1, rawCx2);
    const cx1 = layout.flipped ? plotLeft + plotWidth - (baseCx2 - plotLeft) : baseCx1;
    const cx2 = layout.flipped ? plotLeft + plotWidth - (baseCx1 - plotLeft) : baseCx2;
    parts.push(`<rect class="gene-cluster-focus" x="${Math.min(cx1, cx2) - 6}" y="${y - 26}" width="${Math.max(12, Math.abs(cx2 - cx1) + 12)}" height="52"></rect>`);
  });
  rows.forEach((row, rowIndex) => {
    const y = top + rowIndex * rowGap;
    const rowKey = geneNeighborhoodRowKey(row);
    const isActive = state.geneNeighborhoodActiveRowKey === rowKey;
    const sampleClass = ["gene-cluster-sample", isActive ? "is-active" : ""].filter(Boolean).join(" ");
    parts.push(`<text class="${sampleClass}" x="${sampleLabelWidth}" y="${y + 5}" text-anchor="end" tabindex="0" role="button" data-gene-row-action="${escapeAttr(rowKey)}"><title>${escapeHtml(row.sample_name || rowKey)} · 点击调整该行</title>${escapeHtml(geneNeighborhoodRowDisplayName(row))}</text>`);
    if (state.geneNeighborhoodFlippedRows.has(rowKey)) {
      parts.push(`<text class="gene-cluster-flip-label" x="${sampleLabelWidth}" y="${y + 21}" text-anchor="end">已翻转</text>`);
    }
  });
  parts.push("</svg>");
  return parts.join("");
}

function geneNeighborhoodDomainPadding(rows) {
  return rows.reduce((padding, row) => {
    const windowStart = Number(row.window_start);
    const windowEnd = Number(row.window_end);
    (row.genes || []).forEach((gene) => {
      const geneStart = Math.min(Number(gene.start), Number(gene.end));
      const geneEnd = Math.max(Number(gene.start), Number(gene.end));
      if (Number.isFinite(geneStart) && Number.isFinite(windowStart)) {
        padding.left = Math.max(padding.left, Math.max(0, windowStart - geneStart));
      }
      if (Number.isFinite(geneEnd) && Number.isFinite(windowEnd)) {
        padding.right = Math.max(padding.right, Math.max(0, geneEnd - windowEnd));
      }
    });
    return padding;
  }, { left: 0, right: 0 });
}

function renderGeneNeighborhoodLinks(rowLayouts, colorMap, result = {}) {
  const parts = [];
  const explicitLinks = geneNeighborhoodExplicitBlastLinkMap(result);
  const identityThreshold = geneNeighborhoodIdentityThreshold(result);
  for (let index = 0; index < rowLayouts.length - 1; index += 1) {
    const upper = rowLayouts[index];
    const lower = rowLayouts[index + 1];
    const lowerByProduct = new Map();
    lower.genes.forEach((item) => {
      const product = String(item.gene.product || "").trim();
      if (!product || isGenericGeneProduct(product) || !colorMap.has(product)) return;
      if (!lowerByProduct.has(product)) lowerByProduct.set(product, []);
      lowerByProduct.get(product).push(item);
    });
    upper.genes.forEach((topItem) => {
      const product = String(topItem.gene.product || "").trim();
      const matches = lowerByProduct.get(product);
      if (!matches?.length) return;
      const topMid = (topItem.x1 + topItem.x2) / 2;
      const supportedMatches = matches
        .map((bottomItem) => ({
          item: bottomItem,
          evidence: geneNeighborhoodBlastEvidence(topItem, bottomItem, upper.row, lower.row, explicitLinks),
        }))
        .filter(({ evidence }) => evidence && evidence.identity >= identityThreshold);
      if (!supportedMatches.length) return;
      const { item: bottomItem, evidence } = supportedMatches
        .sort((a, b) => Math.abs(((a.item.x1 + a.item.x2) / 2) - topMid) - Math.abs(((b.item.x1 + b.item.x2) / 2) - topMid))[0];
      const color = colorMap.get(product) || "#64748b";
      parts.push(`<polygon class="gene-cluster-link" points="${topItem.x1},${upper.y + 11} ${topItem.x2},${upper.y + 11} ${bottomItem.x2},${lower.y - 11} ${bottomItem.x1},${lower.y - 11}" fill="${escapeAttr(color)}"><title>${escapeHtml(`${product} · BLAST identity ${formatBlastIdentity(evidence.identity)}`)}</title></polygon>`);
    });
  }
  return parts.join("");
}

function geneNeighborhoodExplicitBlastLinkMap(result = {}) {
  const map = new Map();
  const links = [
    ...(Array.isArray(result.blast_links) ? result.blast_links : []),
    ...(Array.isArray(result.homology_links) ? result.homology_links : []),
    ...(Array.isArray(result.links) ? result.links : []),
  ];
  links.forEach((link) => {
    const identity = parseNumericPercent(link.identity ?? link.pident ?? link.percent_identity ?? link.blast_identity);
    if (identity === null) return;
    const sourceSample = link.source_sample || link.sample_a || link.query_sample || link.from_sample;
    const targetSample = link.target_sample || link.sample_b || link.subject_sample || link.to_sample;
    const sourceGene = link.source_gene || link.gene_a || link.query_gene || link.from_gene || link.source_locus_tag || link.query_locus_tag;
    const targetGene = link.target_gene || link.gene_b || link.subject_gene || link.to_gene || link.target_locus_tag || link.subject_locus_tag;
    const sourceKeys = geneNeighborhoodExplicitLinkKeys(sourceSample, sourceGene, link.source_product || link.product);
    const targetKeys = geneNeighborhoodExplicitLinkKeys(targetSample, targetGene, link.target_product || link.product);
    sourceKeys.forEach((sourceKey) => {
      targetKeys.forEach((targetKey) => {
        map.set(`${sourceKey}=>${targetKey}`, { identity, source: "blast" });
        map.set(`${targetKey}=>${sourceKey}`, { identity, source: "blast" });
      });
    });
  });
  return map;
}

function geneNeighborhoodExplicitLinkKeys(sample, gene, product) {
  const sampleText = String(sample || "").trim();
  return [gene, product]
    .map((item) => String(item || "").trim())
    .filter(Boolean)
    .flatMap((item) => {
      const keys = [`gene:${item.toLowerCase()}`];
      if (sampleText) keys.push(`sample:${sampleText.toLowerCase()}|gene:${item.toLowerCase()}`);
      return keys;
    });
}

function geneNeighborhoodBlastEvidence(topItem, bottomItem, upperRow, lowerRow, explicitLinks) {
  const explicit = geneNeighborhoodExplicitEvidence(topItem.gene, bottomItem.gene, upperRow, lowerRow, explicitLinks);
  if (explicit) return explicit;
  const hit = geneNeighborhoodHitEvidence(topItem.gene, bottomItem.gene, upperRow, lowerRow);
  if (hit) return hit;
  return null;
}

function geneNeighborhoodExplicitEvidence(topGene, bottomGene, upperRow, lowerRow, explicitLinks) {
  const topKeys = geneNeighborhoodGeneLinkKeys(upperRow, topGene);
  const bottomKeys = geneNeighborhoodGeneLinkKeys(lowerRow, bottomGene);
  for (const topKey of topKeys) {
    for (const bottomKey of bottomKeys) {
      const evidence = explicitLinks.get(`${topKey}=>${bottomKey}`);
      if (evidence) return evidence;
    }
  }
  return null;
}

function geneNeighborhoodGeneLinkKeys(row, gene) {
  const sample = String(row?.sample_name || row?.sample_key || "").trim().toLowerCase();
  const values = [gene?.id, gene?.locus_tag, gene?.gene, gene?.label, gene?.product]
    .map((item) => String(item || "").trim().toLowerCase())
    .filter(Boolean);
  return values.flatMap((value) => {
    const keys = [`gene:${value}`];
    if (sample) keys.push(`sample:${sample}|gene:${value}`);
    return keys;
  });
}

function geneNeighborhoodHitEvidence(topGene, bottomGene, upperRow, lowerRow) {
  const topHit = geneNeighborhoodBestHitForGene(topGene, bottomGene, lowerRow);
  if (topHit) return topHit;
  const bottomHit = geneNeighborhoodBestHitForGene(bottomGene, topGene, upperRow);
  if (bottomHit) return bottomHit;
  return null;
}

function geneNeighborhoodBestHitForGene(sourceGene, targetGene, targetRow) {
  const hits = [
    ...(Array.isArray(sourceGene?.blast_hits) ? sourceGene.blast_hits : []),
    ...(Array.isArray(sourceGene?.homology_hits) ? sourceGene.homology_hits : []),
    ...(Array.isArray(sourceGene?.links) ? sourceGene.links : []),
  ];
  const targetKeys = new Set(geneNeighborhoodGeneLinkKeys(targetRow, targetGene));
  for (const hit of hits) {
    const identity = parseNumericPercent(hit.identity ?? hit.pident ?? hit.percent_identity ?? hit.blast_identity);
    if (identity === null) continue;
    const hitKeys = geneNeighborhoodExplicitLinkKeys(
      hit.sample || hit.sample_name || hit.target_sample || hit.subject_sample,
      hit.gene || hit.target_gene || hit.subject_gene || hit.locus_tag || hit.target_locus_tag || hit.subject_locus_tag,
      hit.product || hit.target_product || hit.subject_product,
    );
    if (hitKeys.some((key) => targetKeys.has(key))) return { identity, source: "blast" };
  }
  return null;
}

function parseNumericPercent(value) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return null;
    return value > 0 && value <= 1 ? value * 100 : value;
  }
  const match = String(value).replace("%", "").trim().match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const number = Number(match[0]);
  if (!Number.isFinite(number)) return null;
  return number > 0 && number <= 1 ? number * 100 : number;
}

function formatBlastIdentity(value) {
  const number = parseNumericPercent(value);
  if (number === null) return "-";
  return `${Number(number.toFixed(number >= 99.95 ? 0 : 1))}%`;
}

function geneNeighborhoodIdentityThreshold(result = {}) {
  return parseNumericPercent(result.blast_identity_threshold) ?? 80;
}

function arrowPath(x, y, width, height, direction, fill, highlighted, gene, sampleName, flipped = false) {
  const head = Math.min(14, Math.max(7, width * 0.28));
  const points = direction === "left"
    ? [[x + width, y], [x + head, y], [x, y + height / 2], [x + head, y + height], [x + width, y + height]]
    : [[x, y], [x + width - head, y], [x + width, y + height / 2], [x + width - head, y + height], [x, y + height]];
  const geneName = gene?.label || gene?.gene || gene?.locus_tag || "CDS";
  const product = gene?.product || "未注释产物";
  const start = formatNumber(gene?.start);
  const end = formatNumber(gene?.end);
  const strand = gene?.strand === "-" ? "反向链 (-)" : "正向链 (+)";
  const title = [highlighted ? "中心基因" : "", flipped ? "该行已翻转" : "", geneName, product].filter(Boolean).join(" · ");
  return `<polygon class="gene-arrow ${highlighted ? "is-center" : ""}" tabindex="0" role="img" aria-label="${escapeAttr(title)}" points="${points.map((point) => point.join(",")).join(" ")}" fill="${escapeAttr(fill)}" data-gene-name="${escapeAttr(geneName)}" data-gene-product="${escapeAttr(product)}" data-gene-sample="${escapeAttr(sampleName || "-")}" data-gene-location="${escapeAttr(`${start}-${end} bp`)}" data-gene-strand="${escapeAttr(strand)}" data-gene-flipped="${flipped ? "已翻转" : "原始方向"}" data-gene-locus="${escapeAttr(gene?.locus_tag || "")}"><title>${escapeHtml(title)}</title></polygon>`;
}

function bindGeneNeighborhoodTooltip(container) {
  const tooltip = ensureGeneNeighborhoodTooltip();
  const nodes = Array.from(container.querySelectorAll("[data-gene-name]"));
  const hide = () => tooltip.classList.add("hidden");
  nodes.forEach((node) => {
    node.addEventListener("mouseenter", (event) => {
      showGeneNeighborhoodTooltip(tooltip, node);
      moveGeneNeighborhoodTooltip(tooltip, event);
    });
    node.addEventListener("mousemove", (event) => moveGeneNeighborhoodTooltip(tooltip, event));
    node.addEventListener("mouseleave", hide);
    node.addEventListener("focus", () => {
      showGeneNeighborhoodTooltip(tooltip, node);
      const rect = node.getBoundingClientRect();
      moveGeneNeighborhoodTooltip(tooltip, { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 });
    });
    node.addEventListener("blur", hide);
  });
}

function ensureGeneNeighborhoodTooltip() {
  let tooltip = document.getElementById("gene-neighborhood-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "gene-neighborhood-tooltip";
    tooltip.className = "gene-neighborhood-tooltip hidden";
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

function showGeneNeighborhoodTooltip(tooltip, node) {
  const locus = node.dataset.geneLocus ? `<span>locus tag: ${escapeHtml(node.dataset.geneLocus)}</span>` : "";
  tooltip.innerHTML = `
    <strong>${escapeHtml(node.dataset.geneName || "CDS")}</strong>
    <span>${escapeHtml(node.dataset.geneProduct || "未注释产物")}</span>
    ${locus}
    <dl>
      <div><dt>样本</dt><dd>${escapeHtml(node.dataset.geneSample || "-")}</dd></div>
      <div><dt>位置</dt><dd>${escapeHtml(node.dataset.geneLocation || "-")}</dd></div>
      <div><dt>方向</dt><dd>${escapeHtml(node.dataset.geneStrand || "-")}</dd></div>
      <div><dt>显示</dt><dd>${escapeHtml(node.dataset.geneFlipped || "原始方向")}</dd></div>
    </dl>
  `;
  tooltip.classList.remove("hidden");
}

function moveGeneNeighborhoodTooltip(tooltip, event) {
  const margin = 14;
  const rect = tooltip.getBoundingClientRect();
  let x = Number(event.clientX || 0) + 14;
  let y = Number(event.clientY || 0) + 14;
  const maxX = Math.max(margin, window.innerWidth - rect.width - margin);
  const maxY = Math.max(margin, window.innerHeight - rect.height - margin);
  x = Math.min(maxX, Math.max(margin, x));
  y = Math.min(maxY, Math.max(margin, y));
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

function uniqueGeneProducts(rows) {
  const counts = new Map();
  rows.forEach((row) => (row.genes || []).forEach((gene) => {
    const product = gene.product || gene.label || "hypothetical protein";
    counts.set(product, (counts.get(product) || 0) + 1);
  }));
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-Hans-CN")).map(([product]) => product).slice(0, 36);
}

function isGenericGeneProduct(product) {
  const lowered = String(product || "").trim().toLowerCase();
  return ["hypothetical protein", "putative protein", "uncharacterized protein"].includes(lowered)
    || lowered.startsWith("hypothetical ")
    || lowered.startsWith("putative ");
}

function renderGeneClusterLegend(products, colorMap) {
  return `
    <div class="gene-cluster-legend">
      ${products.map((product) => `<span><i style="background:${escapeAttr(colorMap.get(product) || "#dbe4ef")}"></i>${escapeHtml(product)}</span>`).join("")}
    </div>
  `;
}

function renderGeneNeighborhoodSuggestions() {
  const datalist = $("#database-gene-neighborhood-options");
  const suggestions = $("#database-gene-neighborhood-suggestions");
  const query = value("database_gene_neighborhood_center").toLowerCase();
  const options = geneNeighborhoodOptions();
  if (datalist) {
    datalist.innerHTML = options.slice(0, 500).map((item) => `<option value="${escapeAttr(item.value)}">${escapeHtml(item.meta)}</option>`).join("");
  }
  if (!suggestions) return;
  if (!options.length) {
    suggestions.innerHTML = `<span class="database-tree-locus-empty">正在读取已选样本的 GFF 注释...</span>`;
    return;
  }
  const matches = filterGeneNeighborhoodOptions(options, query).slice(0, 10);
  suggestions.innerHTML = matches.length
    ? matches.map((item) => `
      <button type="button" data-gene-neighborhood-suggestion="${escapeAttr(item.value)}">
        <strong>${escapeHtml(item.value)}</strong>
        <span>${escapeHtml(item.meta)}</span>
      </button>
    `).join("")
    : `<span class="database-tree-locus-empty">没有匹配的基因：${escapeHtml(value("database_gene_neighborhood_center"))}</span>`;
}

function geneNeighborhoodOptions() {
  return (state.geneNeighborhoodGenes || []).map((item) => ({
    value: String(item.value || "").trim(),
    kind: String(item.kind || "gene"),
    count: Number(item.count || 0),
    sampleCount: Number(item.sample_count || 0),
    product: String(item.product || "").trim(),
    meta: [
      item.kind === "product" ? "产物" : "基因",
      item.sample_count ? `${item.sample_count} 个样本` : "",
      item.count ? `${item.count} 个 CDS` : "",
      item.product && item.product !== item.value ? item.product : "",
    ].filter(Boolean).join(" · "),
  })).filter((item) => item.value);
}

function filterGeneNeighborhoodOptions(options, query) {
  const normalized = String(query || "").trim().toLowerCase();
  const preferred = normalized
    ? options.filter((item) => [item.value, item.product].some((value) => String(value || "").toLowerCase().includes(normalized)))
    : options;
  return preferred.sort((a, b) => {
    const aValue = a.value.toLowerCase();
    const bValue = b.value.toLowerCase();
    const aStarts = normalized && aValue.startsWith(normalized) ? 0 : 1;
    const bStarts = normalized && bValue.startsWith(normalized) ? 0 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;
    if (b.sampleCount !== a.sampleCount) return b.sampleCount - a.sampleCount;
    if (b.count !== a.count) return b.count - a.count;
    return aValue.localeCompare(bValue, "zh-Hans-CN");
  });
}

function toggleGeneNeighborhoodExport(enabled) {
  $("#export-gene-neighborhood-svg")?.toggleAttribute("disabled", !enabled);
  $("#export-gene-neighborhood-png")?.toggleAttribute("disabled", !enabled);
}

function exportGeneNeighborhood(type) {
  const svg = $("#gene-neighborhood-svg");
  if (!svg) return;
  const clone = buildGeneNeighborhoodExportSvg(svg);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
  style.textContent = `.gene-cluster-title{font:700 24px serif;fill:#111827}.gene-cluster-sample{font:700 12px sans-serif;fill:#17233a}.gene-cluster-sample.is-active{fill:#355c94}.gene-cluster-flip-label{font:800 10px sans-serif;fill:#355c94}.gene-cluster-baseline{stroke:#334155;stroke-width:1}.gene-cluster-link{opacity:.18;stroke:rgba(23,35,58,.26);stroke-width:.6}.gene-arrow{stroke:#17233a;stroke-width:.7}.gene-arrow.is-center{stroke:#0f2f5f;stroke-width:2}.gene-cluster-focus{fill:none;stroke:#16325c;stroke-width:3;stroke-dasharray:8 7}.gene-export-legend-title{font:800 14px sans-serif;fill:#17233a}.gene-export-legend-note{font:700 11px sans-serif;fill:#64748b}.gene-export-legend-label{font:700 11px sans-serif;fill:#334155}`;
  clone.insertBefore(style, clone.firstChild);
  const svgText = new XMLSerializer().serializeToString(clone);
  const filename = `${safeDownloadName(geneNeighborhoodDisplayTitle(state.geneNeighborhood) || value("database_gene_neighborhood_center") || "gene_cluster")}.${type}`;
  if (type === "svg") {
    downloadClientBlob(new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }), filename);
    return;
  }
  const image = new Image();
  const url = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }));
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth || image.width;
    canvas.height = image.naturalHeight || image.height;
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => blob && downloadClientBlob(blob, filename), "image/png");
  };
  image.onerror = () => URL.revokeObjectURL(url);
  image.src = url;
}

function buildGeneNeighborhoodExportSvg(svg) {
  const clone = svg.cloneNode(true);
  const legend = geneNeighborhoodExportLegend();
  if (!legend.products.length) return clone;
  const width = Number(clone.getAttribute("width") || clone.viewBox.baseVal.width || 1120);
  const originalHeight = Number(clone.getAttribute("height") || clone.viewBox.baseVal.height || 640);
  const sampleLabel = clone.querySelector(".gene-cluster-sample");
  const trackLine = clone.querySelector(".gene-cluster-baseline");
  const legendLeft = Number(trackLine?.getAttribute("x1") || 168);
  const trackRight = Number(trackLine?.getAttribute("x2") || (width - 24));
  const sampleLeft = Number(sampleLabel?.getAttribute("x") || 12);
  const legendWidth = Math.max(360, trackRight - legendLeft);
  const legendTop = originalHeight + 22;
  const columns = legendWidth >= 980 ? 3 : 2;
  const columnWidth = legendWidth / columns;
  const rowHeight = 22;
  const rows = Math.ceil(legend.products.length / columns);
  const legendHeight = 54 + rows * rowHeight;
  const nextHeight = originalHeight + legendHeight;
  clone.setAttribute("height", String(nextHeight));
  clone.setAttribute("viewBox", `0 0 ${width} ${nextHeight}`);

  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.setAttribute("class", "gene-export-legend");
  group.setAttribute("transform", `translate(${sampleLeft}, ${legendTop})`);
  group.appendChild(svgTextNode("text", { class: "gene-export-legend-title", x: 0, y: 0 }, "图例"));
  group.appendChild(svgTextNode("text", { class: "gene-export-legend-note", x: 0, y: 20 }, "箭头颜色对应基因产物；中心基因以虚线框标记。"));
  const itemGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  itemGroup.setAttribute("transform", `translate(${legendLeft - sampleLeft}, 0)`);
  legend.products.forEach((product, index) => {
    const column = Math.floor(index / rows);
    const row = index % rows;
    const x = column * columnWidth;
    const y = 42 + row * rowHeight;
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", String(x));
    rect.setAttribute("y", String(y - 10));
    rect.setAttribute("width", "12");
    rect.setAttribute("height", "12");
    rect.setAttribute("rx", "2");
    rect.setAttribute("fill", legend.colorMap.get(product) || "#dbe4ef");
    rect.setAttribute("stroke", "rgba(23,35,58,.28)");
    itemGroup.appendChild(rect);
    itemGroup.appendChild(svgTextNode("text", { class: "gene-export-legend-label", x: x + 18, y }, truncateMiddle(product, Math.max(24, Math.floor(columnWidth / 8.5)))));
  });
  group.appendChild(itemGroup);
  clone.appendChild(group);
  return clone;
}

function geneNeighborhoodExportLegend() {
  const result = state.geneNeighborhood;
  if (result?.rows?.length) {
    const okRows = sortedGeneNeighborhoodRows((result.rows || []).filter((row) => row.status === "ok" && row.genes?.length));
    const products = uniqueGeneProducts(okRows);
    return {
      products,
      colorMap: new Map(products.map((product, index) => [product, GENE_CLUSTER_PALETTE[index % GENE_CLUSTER_PALETTE.length]])),
    };
  }
  const items = Array.from(document.querySelectorAll(".gene-cluster-legend span")).map((item) => {
    const swatch = item.querySelector("i");
    return {
      product: item.textContent.trim(),
      color: swatch?.style?.background || "#dbe4ef",
    };
  }).filter((item) => item.product);
  return { products: items.map((item) => item.product), colorMap: new Map(items.map((item) => [item.product, item.color])) };
}

function svgTextNode(tagName, attributes, text) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tagName);
  Object.entries(attributes || {}).forEach(([key, val]) => node.setAttribute(key, String(val)));
  node.textContent = text;
  return node;
}

function truncateMiddle(value, maxLength) {
  const text = String(value || "");
  if (text.length <= maxLength) return text;
  const head = Math.ceil((maxLength - 1) * 0.62);
  const tail = Math.max(4, maxLength - head - 1);
  return `${text.slice(0, head)}…${text.slice(-tail)}`;
}

function truncateText(value, maxLength) {
  const text = String(value || "");
  if (!maxLength || text.length <= maxLength) return text;
  return `${text.slice(0, Math.max(0, maxLength - 3))}...`;
}

function startTreeJobPolling(jobId) {
  stopTreeJobPolling();
  state.treeJobPoller = window.setInterval(() => pollTreeJob(jobId), 1800);
  pollTreeJob(jobId);
}

function stopTreeJobPolling() {
  if (!state.treeJobPoller) return;
  window.clearInterval(state.treeJobPoller);
  state.treeJobPoller = null;
}

async function pollTreeJob(jobId) {
  const job = await requestJson(`/api/database/tree-jobs/${encodeURIComponent(jobId)}`);
  state.treeJob = job;
  renderTreeJobProgress(job);
  if (!isTreeJobActive(job)) {
    stopTreeJobPolling();
    if (job.status === "completed") {
      await loadTreeRuns({ force: true });
      const parameters = job.parameters || {};
      showToast(`${treeCombinationLabel(parameters.tree_data_mode || parameters.mode, parameters.tree_method || "ml")}已生成`);
    }
  }
}

function isTreeJobActive(job) {
  return job && ["queued", "running", "cancelling"].includes(job.status);
}

async function loadActiveTreeJob() {
  try {
    const data = await requestJson("/api/database/tree-jobs/active");
    const job = data.job || null;
    if (!job) return;
    state.treeJob = job;
    renderTreeJobProgress(job);
    if (isTreeJobActive(job)) startTreeJobPolling(job.job_id);
  } catch {
    // Active-job recovery is opportunistic; history loading still carries the page.
  }
}

async function cancelTreeJob(jobId) {
  if (!jobId) return;
  const button = $(`[data-tree-job-cancel="${CSS.escape(jobId)}"]`);
  if (button) {
    button.disabled = true;
    button.textContent = "停止中";
  }
  try {
    const job = await requestJson(`/api/database/tree-jobs/${encodeURIComponent(jobId)}/cancel`, { method: "POST", body: {} });
    state.treeJob = job;
    renderTreeJobProgress(job);
    if (isTreeJobActive(job)) startTreeJobPolling(job.job_id);
  } catch (error) {
    showToast(error.message || "停止进化树任务失败");
    if (button) {
      button.disabled = false;
      button.textContent = "停止任务";
    }
  }
}

function renderTreeJobProgress(job) {
  const target = $("#database-tree-job-list");
  if (!target) return;
  if (!job) {
    target.classList.add("hidden");
    target.innerHTML = "";
    return;
  }
  const parameters = job.parameters || {};
  const result = job.result || {};
  const treeDataMode = parameters.tree_data_mode || parameters.mode || "whole_genome";
  const treeMethod = parameters.tree_method || (parameters.method === "minimum_spanning_tree" ? "mst" : "ml");
  const comboLabel = treeCombinationLabel(treeDataMode, treeMethod);
  const parameterText = [
    treeDataMode === "locus" ? `locus: ${parameters.locus || parameters.locus_name || "-"}` : "全基因组",
    treeMethod === "ml" && parameters.model ? `模型 ${parameters.model}` : "",
    treeMethod === "ml" ? (parameters.bootstrap ? `Bootstrap ${parameters.bootstrap}` : "无 Bootstrap") : "",
    treeMethod === "mst" ? `GrapeTree ${parameters.mst_algorithm || "MSTreeV2"}` : "",
    treeMethod === "mst" && parameters.mst_distance_source ? `距离来源 ${mstDistanceSourceLabel(parameters.mst_distance_source, treeDataMode)}` : "",
    parameters.threads ? `线程 ${parameters.threads}` : "",
  ].filter(Boolean).join("，");
  if (isTreeJobActive(job)) {
    target.className = "database-tree-job-list";
    target.innerHTML = renderTreeJobCard("running", `${comboLabel}后台构建中`, `${job.message || "任务进行中"}。${parameterText}`, job, []);
    return;
  }
  if (job.status === "cancelled") {
    target.className = "database-tree-job-list";
    target.innerHTML = renderTreeJobCard("cancelled", `${comboLabel}已停止`, job.message || "任务已停止，没有生成结果。", job, []);
    return;
  }
  if (job.status === "failed") {
    target.className = "database-tree-job-list";
    target.innerHTML = renderTreeJobCard("failed", `${comboLabel}构建失败`, job.error || job.message || "请检查样本、locus、IQ-TREE 或 GrapeTree 参数。", job, []);
    return;
  }
  const resultParameters = result.parameters || parameters;
  target.className = "database-tree-job-list";
  target.innerHTML = renderTreeJobCard(
    "completed",
    `${treeCombinationLabel(result.tree_data_mode || result.mode || treeDataMode, result.tree_method || treeMethod)}已生成`,
    treeMethod === "mst"
      ? `纳入 ${result.sample_count || job.sample_count || 0} 个样本。GrapeTree ${resultParameters.mst_algorithm || parameters.mst_algorithm || "MSTreeV2"}，距离来源 ${mstDistanceSourceLabel(resultParameters.mst_distance_source || parameters.mst_distance_source, result.tree_data_mode || result.mode || treeDataMode)}，线程 ${resultParameters.threads || parameters.threads || "AUTO"}。`
      : `纳入 ${result.sample_count || job.sample_count || 0} 个样本。模型 ${resultParameters.model || parameters.model || "GTR+G"}，Bootstrap ${resultParameters.bootstrap || "不计算"}，线程 ${resultParameters.threads || parameters.threads || "AUTO"}。`,
    [
      result.grapetree_url ? { label: "打开树预览", href: result.grapetree_url, primary: true } : null,
      result.newick_url ? { label: "下载 Newick", href: result.newick_url, newTab: true } : null,
      result.metadata_url ? { label: "下载元数据", href: result.metadata_url, newTab: true } : null,
    ].filter(Boolean),
    job,
  );
}

function renderTreeJobCard(status, title, message, actionsOrJob, maybeActions) {
  const job = Array.isArray(actionsOrJob) ? maybeActions : actionsOrJob;
  const actions = Array.isArray(actionsOrJob) ? actionsOrJob : (maybeActions || []);
  const statusLabel = status === "running" ? (job?.status === "cancelling" ? "停止中" : "运行中") : status === "failed" ? "失败" : status === "cancelled" ? "已停止" : "已完成";
  const progress = status === "completed" ? 100 : Math.max(0, Math.min(100, Number(job?.progress || 0)));
  const bootstrapCurrent = Number(job?.bootstrap_current || 0);
  const bootstrapTotal = Number(job?.bootstrap_total || 0);
  const progressMeta = bootstrapTotal && bootstrapCurrent
    ? `Bootstrap ${bootstrapCurrent}/${bootstrapTotal}`
    : stageLabel(job?.stage || status);
  return `
    <article class="database-tree-job-card is-${escapeAttr(status)}">
      <div>
        <div class="database-tree-job-head">
          <strong>${escapeHtml(title)}</strong>
          <b>${escapeHtml(statusLabel)}</b>
        </div>
        <p>${escapeHtml(message || "")}</p>
        <div class="database-tree-job-progress" aria-label="建树进度">
          <div><span>${escapeHtml(progressMeta)}</span><b>${progress}%</b></div>
          <i><em style="width:${progress}%"></em></i>
        </div>
        ${job?.log_line ? `<code>${escapeHtml(job.log_line)}</code>` : ""}
        ${job?.sample_count ? `<span>${escapeHtml(`样本 ${job.sample_count} 个 · 任务 ${job.job_id || ""}`)}</span>` : ""}
      </div>
      ${status === "running" && job?.job_id ? `<div class="database-tree-history-actions"><button class="danger" type="button" data-tree-job-cancel="${escapeAttr(job.job_id)}"${job.status === "cancelling" ? " disabled" : ""}>${job.status === "cancelling" ? "停止中" : "停止任务"}</button></div>` : ""}
      ${actions.length ? `<div class="database-tree-history-actions">${actions.map((action) => `<a class="${action.primary ? "primary" : ""}" href="${escapeAttr(action.href)}"${action.newTab ? ` target="_blank" rel="noopener"` : ""}>${escapeHtml(action.label)}</a>`).join("")}</div>` : ""}
    </article>
  `;
}

function stageLabel(stage) {
  return ({
    queued: "等待开始",
    preparing: "准备样本",
    alignment: "序列比对",
    profile: "生成 profile",
    grapetree: "运行 GrapeTree",
    snippy: "运行 snippy",
    snippy_core: "生成核心 SNP",
    iqtree: "启动 IQ-TREE",
    model: "模型评估",
    tree_search: "树搜索",
    bootstrap: "Bootstrap",
    finalizing: "整理结果",
    completed: "已完成",
    cancelling: "停止中",
    cancelled: "已停止",
    failed: "失败",
  }[stage] || "运行中");
}

const TREE_RUNS_CACHE_KEY = "databaseTreeRunsCache";

function restoreCachedTreeRuns() {
  if (state.treeRunsLoaded) return;
  try {
    const cached = JSON.parse(sessionStorage.getItem(TREE_RUNS_CACHE_KEY) || "null");
    if (Array.isArray(cached?.items)) {
      state.treeRuns = cached.items;
      state.treeRunsLoaded = true;
      renderTreeRuns();
    }
  } catch {}
}

function cacheTreeRuns(items) {
  try {
    sessionStorage.setItem(TREE_RUNS_CACHE_KEY, JSON.stringify({ items, cached_at: new Date().toISOString() }));
  } catch {}
}

function renderTreeRuns(message = "") {
  const target = $("#database-tree-history-list");
  if (!target) return;
  const items = state.treeRuns || [];
  const filteredItems = filterTreeRuns(items);
  target.innerHTML = filteredItems.length
    ? filteredItems.map(renderTreeRunCard).join("")
    : `<div class="database-tree-history-empty">${escapeHtml(items.length ? "没有匹配的进化树结果。" : (message || "还没有历史树结果。"))}</div>`;
}

function filterTreeRuns(items) {
  const query = String(state.treeRunSearch || "").trim().toLowerCase();
  const filter = state.treeRunFilter || "all";
  return items.filter((item) => {
    const treeDataMode = item.tree_data_mode || item.mode || "whole_genome";
    const treeMethod = item.tree_method || (item.method === "minimum_spanning_tree" ? "mst" : "ml");
    if (filter !== "all" && filter !== treeDataMode && filter !== treeMethod) return false;
    if (!query) return true;
    const parameters = item.parameters || {};
    const haystack = [
      item.label,
      item.locus,
      item.note,
      treeDataMode,
      treeMethod,
      parameters.model,
      parameters.mst_algorithm,
      parameters.mst_distance_source,
      item.tree_id,
    ].join(" ").toLowerCase();
    return haystack.includes(query);
  });
}

async function loadTreeRuns(options = {}) {
  const { force = false, showLoading = false } = options;
  const target = $("#database-tree-history-list");
  if (!target) return;
  restoreCachedTreeRuns();
  renderTreeJobProgress(state.treeJob);
  if (state.treeRunsLoading && !force) return;
  if (showLoading && !state.treeRunsLoaded) {
    target.innerHTML = `<div class="database-tree-history-empty">正在加载历史结果...</div>`;
  } else if (state.treeRunsLoaded) {
    renderTreeRuns();
  }
  state.treeRunsLoading = true;
  try {
    const data = await requestJson("/api/database/tree-runs");
    const items = data.items || [];
    state.treeRuns = items;
    state.treeRunsLoaded = true;
    cacheTreeRuns(items);
    renderTreeRuns();
  } catch (error) {
    if (!state.treeRunsLoaded) {
      target.innerHTML = `<div class="database-tree-history-empty is-error">${escapeHtml(error.message || "历史结果加载失败")}</div>`;
    } else {
      showToast(error.message || "历史结果刷新失败");
    }
  } finally {
    state.treeRunsLoading = false;
  }
}

function renderTreeRunCard(item) {
  const treeDataMode = item.tree_data_mode || item.mode || "whole_genome";
  const treeMethod = item.tree_method || (item.method === "minimum_spanning_tree" ? "mst" : "ml");
  const fallbackTitle = treeDataMode === "locus"
    ? `Locus ${item.locus || "-"} ${treeMethod === "mst" ? "最小生成树" : "最大似然树"}`
    : `全基因组${treeMethod === "mst" ? "最小生成树" : "最大似然树"}`;
  const title = item.label || fallbackTitle;
  const parameters = item.parameters || {};
  const parameterText = [
    treeMethod === "ml" && parameters.model ? `模型 ${parameters.model}` : "",
    treeMethod === "ml" ? (parameters.bootstrap ? `Bootstrap ${parameters.bootstrap}` : "无 Bootstrap") : "",
    treeMethod === "mst" ? `GrapeTree ${parameters.mst_algorithm || "MSTreeV2"}` : "",
    treeMethod === "mst" && parameters.mst_distance_source ? `距离来源 ${mstDistanceSourceLabel(parameters.mst_distance_source, treeDataMode)}` : "",
    parameters.threads ? `线程 ${parameters.threads}` : "",
    parameters.seed ? `seed ${parameters.seed}` : "",
  ].filter(Boolean).join(" · ");
  return `
    <article class="database-tree-history-card">
      <div>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml([fallbackTitle, `${item.sample_count || 0} 个样本`, formatTreeRunTime(item.created_at)].filter(Boolean).join(" · "))}</span>
        ${parameterText ? `<span class="database-tree-history-params">${escapeHtml(parameterText)}</span>` : ""}
        ${item.note ? `<p>${escapeHtml(item.note)}</p>` : ""}
      </div>
      <div class="database-tree-history-actions">
        <a class="primary" href="${escapeAttr(item.grapetree_url)}" data-tree-run-open="${escapeAttr(item.tree_id)}">打开</a>
        <a href="${escapeAttr(item.newick_url)}" target="_blank" rel="noopener">Newick</a>
        <a href="${escapeAttr(item.metadata_url)}" target="_blank" rel="noopener">元数据</a>
        <button class="danger" type="button" data-tree-run-delete="${escapeAttr(item.tree_id)}">删除</button>
      </div>
    </article>
  `;
}

async function deleteTreeRun(treeId) {
  if (!treeId) return;
  const item = state.treeRuns.find((run) => run.tree_id === treeId);
  const label = item?.label || item?.tree_id || "该进化树结果";
  if (!(await appConfirm({
    title: "删除进化树结果",
    message: "此操作会删除服务器上的结果文件。",
    subject: label,
    detail: "删除后需要重新生成才能再次查看。",
    confirmText: "删除结果",
  }))) return;
  await requestJson(`/api/database/tree-runs/${encodeURIComponent(treeId)}`, { method: "DELETE", body: {} });
  state.treeRuns = state.treeRuns.filter((run) => run.tree_id !== treeId);
  cacheTreeRuns(state.treeRuns);
  renderTreeRuns();
  showToast("进化树结果已删除");
}

function formatTreeRunTime(value) {
  const text = String(value || "");
  const match = text.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/);
  if (!match) return text;
  return `${match[1]}-${match[2]}-${match[3]} ${match[4]}:${match[5]}:${match[6]} UTC`;
}

function updateTreeModeUI() {
  const { treeDataMode, treeMethod, locus } = currentTreeSelection();
  $("#database-tree-locus-field")?.classList.toggle("hidden", treeDataMode !== "locus");
  $("#database-tree-ml-parameters")?.classList.toggle("hidden", treeMethod !== "ml");
  $("#database-tree-mst-parameters")?.classList.toggle("hidden", treeMethod !== "mst");
  $("#database-tree-mst-distance-field")?.classList.toggle("hidden", treeMethod !== "mst" || treeDataMode === "locus");
  const modeNote = $("#database-tree-mode-note");
  if (modeNote) {
    const sourceText = treeDataMode === "locus"
      ? `Locus 模式将使用 ${escapeHtml(locus || "指定 locus")} 的 allele best-hit 序列；ML 输出 Newick 树文件，MST 输出 GrapeTree Newick、locus alignment 和任务日志。`
      : "全基因组模式将使用样本 fasta；ML 会执行序列比对与 IQ-TREE，MST 会将对齐 FASTA 交给 GrapeTree 生成最小生成树。";
    const methodText = treeMethod === "mst"
      ? "当前选择最小生成树：隐藏 Bootstrap 和替换模型，优先使用 nm_fasta_pipeline 环境中的 grapetree。"
      : "当前选择最大似然树：使用替换模型、Bootstrap、线程和随机种子参数。";
    modeNote.innerHTML = `<strong>${escapeHtml(treeCombinationLabel(treeDataMode, treeMethod))}</strong><span>${sourceText} ${methodText}</span>`;
  }
  const submitButton = $("#submit-database-tree");
  if (submitButton) submitButton.textContent = `构建${treeCombinationLabel(treeDataMode, treeMethod)}`;
  const labelInput = $("#database_tree_label");
  if (labelInput && (!labelInput.value || /^([A-Za-z0-9_.-]+_)?(ML_tree|MST)_\d{8}$|^whole_genome_(ML_tree|MST)_\d{8}$/.test(labelInput.value))) {
    labelInput.value = defaultTreeLabel(treeDataMode, treeMethod, locus);
  }
}

function renderTreeLocusSuggestions() {
  const datalist = $("#database-tree-locus-options");
  const suggestions = $("#database-tree-locus-suggestions");
  const loci = treeLocusOptions();
  const query = value("database_tree_locus").toLowerCase();
  if (datalist) {
    datalist.innerHTML = loci.slice(0, 800).map((item) => `<option value="${escapeAttr(item.locus)}">${escapeHtml(item.meta)}</option>`).join("");
  }
  if (!suggestions) return;
  const matches = query ? filterTreeLoci(loci, query).slice(0, 10) : recommendedTreeLoci(loci);
  suggestions.innerHTML = matches.length
    ? matches.map((item) => `
      <button type="button" data-tree-locus-suggestion="${escapeAttr(item.locus)}">
        <strong>${escapeHtml(item.locus)}</strong>
        <span>${escapeHtml(item.meta)}</span>
      </button>
    `).join("")
    : `<span class="database-tree-locus-empty">没有匹配的 locus：${escapeHtml(value("database_tree_locus"))}</span>`;
}

function treeLocusOptions() {
  const loci = Array.isArray(state.knowledge?.loci) ? state.knowledge.loci : [];
  return loci
    .map((item) => {
      const locus = String(item.locus || item.safe_name || "").trim();
      if (!locus) return null;
      return {
        locus,
        safeName: String(item.safe_name || locus).trim(),
        alleleCount: Number(item.allele_count || 0),
        meta: [item.safe_name && item.safe_name !== locus ? item.safe_name : "", item.allele_count ? `${item.allele_count} alleles` : "", item.data_type || ""].filter(Boolean).join(" · "),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.locus.localeCompare(b.locus, "en", { sensitivity: "base" }));
}

function recommendedTreeLoci(loci) {
  const preferred = ["abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm", "porA", "fetA", "penA"];
  const byLower = new Map(loci.map((item) => [item.locus.toLowerCase(), item]));
  const result = preferred.map((name) => byLower.get(name.toLowerCase())).filter(Boolean);
  if (result.length >= 8) return result.slice(0, 10);
  const seen = new Set(result.map((item) => item.locus.toLowerCase()));
  loci
    .slice()
    .sort((a, b) => b.alleleCount - a.alleleCount)
    .forEach((item) => {
      if (result.length >= 10 || seen.has(item.locus.toLowerCase())) return;
      result.push(item);
      seen.add(item.locus.toLowerCase());
    });
  return result;
}

function filterTreeLoci(loci, query) {
  const normalized = String(query || "").trim().toLowerCase();
  if (!normalized) return recommendedTreeLoci(loci);
  return loci
    .filter((item) => [item.locus, item.safeName].some((value) => String(value || "").toLowerCase().includes(normalized)))
    .sort((a, b) => {
      const aValue = a.locus.toLowerCase();
      const bValue = b.locus.toLowerCase();
      const aStarts = aValue.startsWith(normalized) ? 0 : 1;
      const bStarts = bValue.startsWith(normalized) ? 0 : 1;
      if (aStarts !== bStarts) return aStarts - bStarts;
      return aValue.localeCompare(bValue, "en", { sensitivity: "base" });
    });
}

async function loadLatestAnalysisJob() {
  const data = await requestJson(`/api/database/analysis-jobs/latest?scope=${encodeURIComponent(state.scope)}`);
  state.analysisJob = data.job || null;
  state.batchAnalyzing = isAnalysisJobActive(state.analysisJob);
  state.analysisJobCompletedSeen = Number(state.analysisJob?.completed || 0);
  renderRecords();
  if (state.analysisJob) {
    renderAnalysisJobProgress(state.analysisJob);
  }
  if (isAnalysisJobActive(state.analysisJob)) {
    startAnalysisJobPolling(state.analysisJob.job_id);
  } else {
    stopAnalysisJobPolling();
  }
}

function startAnalysisJobPolling(jobId) {
  stopAnalysisJobPolling();
  state.analysisJobPoller = window.setInterval(() => pollAnalysisJob(jobId), 1800);
  pollAnalysisJob(jobId);
}

function stopAnalysisJobPolling() {
  if (!state.analysisJobPoller) return;
  window.clearInterval(state.analysisJobPoller);
  state.analysisJobPoller = null;
}

async function pollAnalysisJob(jobId) {
  const job = await requestJson(`/api/database/analysis-jobs/${encodeURIComponent(jobId)}`);
  const completed = Number(job.completed || 0);
  const shouldRefreshRecords = completed > state.analysisJobCompletedSeen;
  state.analysisJob = job;
  state.batchAnalyzing = isAnalysisJobActive(job);
  state.analysisJobCompletedSeen = completed;
  if (shouldRefreshRecords) {
    await loadRecords({ preserveScroll: true });
  } else {
    updateAnalysisJobInline(job);
  }
  renderAnalysisJobProgress(job);
  if (!isAnalysisJobActive(job)) {
    stopAnalysisJobPolling();
    if (!shouldRefreshRecords) {
      await loadRecords({ preserveScroll: true });
    }
    renderAnalysisJobProgress(job);
    showToast(job.failed ? "批量分析完成，存在失败项" : "批量分析完成");
  }
}

function isAnalysisJobActive(job) {
  return job && ["queued", "running", "pausing", "paused", "stopping"].includes(job.status);
}

function renderTaskCenterCard(job) {
  const isActive = isAnalysisJobActive(job);
  const total = Number(job.total || 0);
  const completed = Number(job.completed || 0);
  const failed = Number(job.failed || 0);
  const percent = total ? Math.round((completed / total) * 100) : 0;
  const isPaused = job.status === "paused";
  const isStopping = job.status === "stopping";
  const pendingAction = state.analysisJobControlPending;
  const isControlPending = Boolean(pendingAction);
  const dismissKey = buildTaskCenterKey(job);
  state.dismissedTaskCenterKey = readStoredDismissedKey(DISMISSED_TASK_CENTER_STORAGE_KEY);
  if (!isActive && state.dismissedTaskCenterKey === dismissKey) {
    return "";
  }
  if (isActive) {
    state.dismissedTaskCenterKey = "";
    clearStoredDismissedKey(DISMISSED_TASK_CENTER_STORAGE_KEY);
  }
  const tone = job.status === "failed" || failed ? "queue-progress-danger" : isPaused ? "queue-progress-paused" : isActive ? "" : "queue-progress-success";
  const statusTitle = isPaused ? "FASTA 批量分析已暂停" : isStopping ? "FASTA 批量分析停止中" : isActive ? "FASTA 批量分析进行中" : "FASTA 批量分析已结束";
  const currentText = job.current_sample_name ? `当前样本：${job.current_sample_name}` : (job.message || "等待任务状态");
  return `
    <section class="database-task-center-card ${tone}" aria-label="后台任务中心" data-task-center-key="${escapeAttr(dismissKey)}">
      <div class="queue-progress-copy">
        <span>后台任务</span>
        <strong>${escapeHtml(statusTitle)}</strong>
        <p>${escapeHtml(currentText)}</p>
      </div>
      <div class="queue-progress-item">
        <div class="queue-progress-label"><span>${completed}/${total}</span><b>${percent}%</b></div>
        <div class="queue-progress-track"><div class="queue-progress-fill" style="width:${Math.max(2, percent)}%"></div></div>
      </div>
      ${isActive ? `
        <div class="queue-progress-controls">
          ${isPaused ? `
            <button class="database-action-button database-action-button-primary ${pendingAction === "resume" ? "is-submitting" : ""}" type="button" data-analysis-job-control="resume" data-analysis-job-id="${escapeAttr(job.job_id || "")}" ${isControlPending ? "disabled" : ""}>${pendingAction === "resume" ? "继续中..." : "继续"}</button>
          ` : `
            <button class="database-action-button database-action-button-subtle ${pendingAction === "pause" ? "is-submitting" : ""}" type="button" data-analysis-job-control="pause" data-analysis-job-id="${escapeAttr(job.job_id || "")}" ${isStopping || isControlPending ? "disabled" : ""}>${pendingAction === "pause" ? "暂停中..." : "暂停"}</button>
          `}
          <button class="database-action-button database-action-button-subtle is-danger ${pendingAction === "stop" ? "is-submitting" : ""}" type="button" data-analysis-job-control="stop" data-analysis-job-id="${escapeAttr(job.job_id || "")}" ${isStopping || isControlPending ? "disabled" : ""}>${pendingAction === "stop" ? "停止中..." : "停止"}</button>
        </div>
      ` : `
        <div class="queue-progress-controls">
          <button class="operation-result-dismiss" type="button" data-dismiss-task-center>关闭</button>
        </div>
      `}
    </section>
  `;
}

function bindAnalysisJobControlButtons(root = document) {
  root.querySelectorAll("[data-analysis-job-control]").forEach((button) => {
    if (button.dataset.analysisJobControlBound === "true") return;
    button.dataset.analysisJobControlBound = "true";
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      controlAnalysisJob(button.dataset.analysisJobControl, button.dataset.analysisJobId);
    });
  });
}

async function controlAnalysisJob(action, jobId = "") {
  const activeJobId = String(jobId || state.analysisJob?.job_id || "").trim();
  if (!activeJobId || !action || state.analysisJobControlPending) return;
  const previousJob = state.analysisJob ? { ...state.analysisJob } : null;
  state.analysisJobControlPending = action;
  if (state.analysisJob?.job_id === activeJobId) {
    const optimisticStatus = action === "pause" ? "pausing" : action === "stop" ? "stopping" : "running";
    const optimisticMessage = action === "pause"
      ? "已请求暂停，当前样本完成后暂停"
      : action === "stop"
        ? "已请求停止，当前样本完成后终止剩余队列"
        : "已继续批量分析";
    state.analysisJob = { ...state.analysisJob, status: optimisticStatus, message: optimisticMessage };
    state.batchAnalyzing = isAnalysisJobActive(state.analysisJob);
    renderRecords();
    renderAnalysisJobProgress(state.analysisJob);
  }
  try {
    const job = await requestJson(`/api/database/analysis-jobs/${encodeURIComponent(activeJobId)}/control`, {
      method: "POST",
      body: { action },
    });
    state.analysisJob = job;
    state.batchAnalyzing = isAnalysisJobActive(job);
    state.analysisJobControlPending = "";
    renderRecords();
    renderAnalysisJobProgress(job);
    if (isAnalysisJobActive(job)) {
      startAnalysisJobPolling(job.job_id);
    } else {
      stopAnalysisJobPolling();
    }
  } catch (error) {
    state.analysisJobControlPending = "";
    if (previousJob) {
      state.analysisJob = previousJob;
      state.batchAnalyzing = isAnalysisJobActive(previousJob);
    }
    renderRecords();
    showToast(error.message || "任务控制失败");
  }
}

function updateAnalysisJobInline(job) {
  const progress = $(".database-task-center-card");
  const markup = renderTaskCenterCard(job);
  if (progress) {
    progress.outerHTML = markup;
    bindAnalysisJobControlButtons(document);
    return;
  }
  if (!markup) return;
  renderRecords();
}

function renderAnalysisJobProgress(job) {
  if (!job) return;
  const total = Number(job.total || 0);
  const completed = Number(job.completed || 0);
  const failed = Number(job.failed || 0);
  const runningText = job.current_sample_name ? `当前：${job.current_sample_name}` : (job.message || "等待任务状态");
  const details = (job.items || [])
    .filter((item) => item.status === "failed")
    .map((item) => ({ sample_name: item.sample_name, reason: item.reason || "分析失败" }));
  const skipped = (job.items || []).filter((item) => item.status === "completed" && item.reason).length;
  if (isAnalysisJobActive(job)) {
    const title = job.status === "paused" ? "FASTA 批量分析已暂停" : job.status === "stopping" ? "FASTA 批量分析停止中" : "FASTA 批量分析中";
    renderOperationResult(title, `${runningText}。进度 ${completed}/${total}，失败 ${failed} 个。`);
    return;
  }
  if (job.status === "stopped") {
    renderOperationResult("FASTA 批量分析已停止", job.message || `已停止在 ${completed}/${total}。`, details);
    return;
  }
  renderOperationResult(
    failed ? "FASTA 批量分析完成，有失败项" : "FASTA 批量分析完成",
    failed ? `完成 ${completed - failed} 个，失败 ${failed} 个。` : `已完成 ${completed} 个样本分析${skipped ? `，其中 ${skipped} 个因未变化跳过` : "并回填结果"}。`,
    details,
  );
}

async function handleRecordAction(event) {
  const button = event.currentTarget;
  const key = button.dataset.key;
  if (button.dataset.action === "edit") {
    const record = await requestJson(`/api/database/samples/${encodeURIComponent(key)}`);
    openSampleEditor(record);
    return;
  }
  if (button.dataset.action === "results") {
    openSampleAnalysisResult(key);
    return;
  }
  if (button.dataset.action === "submit") {
    await requestJson(`/api/database/samples/${encodeURIComponent(key)}/submit`, { method: "POST", body: {} });
    renderOperationResult("已提交主数据库审核", "管理员审核通过后会发布到主数据库。");
    await loadGovernance();
    await loadRecords();
    return;
  }
  if (button.dataset.action === "analyze") {
    button.disabled = true;
    const originalText = button.textContent;
    const alreadyConfirmed = state.pendingAnalysisConfirmKey === key;
    button.textContent = alreadyConfirmed ? "分析中..." : "预检中...";
    try {
      if (!alreadyConfirmed) {
        const preview = await requestJson(`/api/database/samples/${encodeURIComponent(key)}/analysis-preview`, {
          method: "POST",
          body: { skip_serotype: false },
        });
        renderAnalysisPreviewResult(preview);
        if (preview.decision === "blocked") return;
        if (preview.will_run) {
          state.pendingAnalysisConfirmKey = key;
          button.disabled = false;
          button.textContent = "确认重跑";
          showToast("预检提示：再次点击确认重跑");
          return;
        }
        button.textContent = "跳过确认中...";
      }
      state.pendingAnalysisConfirmKey = "";
      const result = await requestJson(`/api/database/samples/${encodeURIComponent(key)}/analyze`, {
        method: "POST",
        body: { thread: 6, run_pipeline: true },
      });
      const analysis = result.analysis || {};
      const warning = analysis.status === "pipeline_failed"
        ? "流程执行失败，已回填 FASTA 基础统计；请查看样本 meta 中的分析日志。"
        : analysis.status === "skipped_unchanged"
          ? "脚本、输入 FASTA、数据库索引与关键软件版本未变化，本次已跳过重复分析。"
          : "MLST、血清型、耐药毒力与 FASTA 摘要已回填到样本信息。";
      renderOperationResult(analysis.status === "skipped_unchanged" ? "FASTA 分析已跳过" : "FASTA 分析完成", warning);
      showToast(analysis.status === "skipped_unchanged" ? "未变化，已跳过" : "分析结果已回填");
      await loadRecords();
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
    return;
  }
  if (button.dataset.action === "delete") {
    openDeleteSampleModal(key);
  }
}

function renderAnalysisPreviewResult(preview) {
  const title = preview.will_skip ? "FASTA 分析预检：预计跳过" : preview.decision === "blocked" ? "FASTA 分析预检：无法分析" : "FASTA 分析预检：预计重跑";
  const suffix = preview.will_run ? "请再次点击“分析 FASTA”确认重跑。" : "";
  const message = [preview.reason || (preview.will_skip ? "检测到可复用结果，本次会跳过重复分析。" : "未检测到可复用结果，本次会重新运行 pipeline。"), suffix].filter(Boolean).join(" ");
  const details = (preview.details || []).map((reason) => ({
    sample_name: preview.sample_name || "",
    reason,
  }));
  if (preview.decision === "blocked") {
    renderOperationError(title, message);
    return;
  }
  renderOperationResult(title, message, details);
}

function openDeleteSampleModal(sampleKey) {
  const record = state.records.find((item) => item.sample_key === sampleKey) || { sample_key: sampleKey };
  state.pendingDeleteSample = record;
  const title = $("#database-delete-sample-title");
  const meta = $("#database-delete-sample-meta");
  const scope = $("#database-delete-sample-scope");
  if (title) title.textContent = record.sample_name || record.genome_id || record.sample_key || "-";
  if (meta) {
    meta.textContent = [
      record.species_name || record.mlst_species_name,
      record.mlst_st ? `ST ${record.mlst_st}` : "",
      record.collection_date,
    ].filter(Boolean).join(" · ") || "样本记录";
  }
  if (scope) {
    scope.textContent = record.library_scope === "main"
      ? "将从主数据库中删除；如该样本属于已发布版本，历史版本快照仍可用于回退。"
      : "将从个人数据库中删除；已提交的审核记录不会自动删除。";
  }
  openModal($("#database-delete-modal"));
}

async function confirmDeleteSample(event) {
  event.preventDefault();
  const record = state.pendingDeleteSample;
  if (!record?.sample_key) return;
  const button = $("#confirm-database-delete");
  if (button) button.disabled = true;
  try {
    await requestJson(`/api/database/samples/${encodeURIComponent(record.sample_key)}`, { method: "DELETE" });
    closeModal($("#database-delete-modal"));
    state.pendingDeleteSample = null;
    renderOperationResult("样本已删除", "记录已从当前样本数据库移除。");
    showToast("样本已删除");
    await loadRecords();
  } finally {
    if (button) button.disabled = false;
  }
}

async function openSampleAnalysisResult(sampleKey) {
  const inline = $("#database-analysis-detail-inline");
  const content = $("#database-analysis-detail-content") || $("#database-analysis-result-content");
  const modal = $("#database-analysis-result-modal");
  if (!content) return;
  state.sampleAnalysisDetailKey = sampleKey;
  openSampleAnalysisDetail();
  content.innerHTML = `<div class="database-empty-state compact">正在读取 fasta-only 分析结果...</div>`;
  if (!inline && modal) openModal(modal);
  try {
    const result = await requestJson(`/api/database/samples/${encodeURIComponent(sampleKey)}/analysis-result`);
    state.sampleAnalysisResult = result;
    renderSampleAnalysisResult(result, content);
  } catch (error) {
    state.sampleAnalysisResult = null;
    content.innerHTML = `
      <div class="database-empty-state compact is-error">
        <strong>分析结果读取失败</strong>
        <span>${escapeHtml(error.message || "无法读取样本分析结果。")}</span>
      </div>
    `;
  }
}

function openSampleAnalysisDetail() {
  const inline = $("#database-analysis-detail-inline");
  if (!inline) return;
  state.sampleAnalysisPreviousView = $(".database-sample-view-tab.active")?.dataset.databaseSampleView || "business";
  inline.classList.remove("hidden");
  $$(".database-sample-view-panel").forEach((panel) => {
    panel.classList.remove("active");
    panel.classList.add("hidden");
  });
  $(".database-sample-view-tabs")?.classList.add("hidden");
  inline.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeSampleAnalysisDetail() {
  const inline = $("#database-analysis-detail-inline");
  if (!inline || inline.classList.contains("hidden")) return;
  state.sampleAnalysisDetailKey = "";
  state.sampleAnalysisResult = null;
  inline.classList.add("hidden");
  $(".database-sample-view-tabs")?.classList.remove("hidden");
  const activeView = state.sampleAnalysisPreviousView || "business";
  $$(".database-sample-view-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.databaseSampleView === activeView));
  $$(".database-sample-view-panel").forEach((panel) => {
    const isActive = panel.id === `database-sample-view-${activeView}`;
    panel.classList.toggle("active", isActive);
    panel.classList.toggle("hidden", !isActive);
  });
  if (activeView === "governance") renderSubmissionsInline();
}

function renderSampleAnalysisResult(result, targetContent = null) {
  const content = targetContent || $("#database-analysis-detail-content") || $("#database-analysis-result-content");
  if (!content) return;
  const sample = result.sample || {};
  if (result.status !== "ok") {
    state.sampleAnalysisResult = result;
    content.innerHTML = `
      <section class="sample-result-hero">
        <div>
          <span>样本</span>
          <h3>${escapeHtml(sample.sample_name || "-")}</h3>
          <p>${escapeHtml(result.message || "未找到分析结果。")}</p>
        </div>
      </section>
    `;
    return;
  }
  const metrics = result.metrics || {};
  const mlst = result.typing?.mlst || {};
  const serotype = result.typing?.serotype || {};
  const serotypeSummary = result.typing?.serotype_summary || {};
  const serogroupDisplay = serotypeSummary.serogroup_display || metrics.serogroup || "";
  const amr = result.amr || {};
  const virulence = result.virulence || {};
  const mge = result.mge || {};
  const evidenceFiles = sampleResultFileRows(result.files || []);
  const locusRows = sampleResultLocusRows(result.typing?.pubmlst_alleles || [], mlst.loci || []);
  const sections = [
    ["overview", "概览"],
    ["typing", "分型"],
    ["amr", "耐药"],
    ["virulence", "毒力"],
    ["mge", "MGE"],
    ["assembly", "组装文件"],
  ];
  content.innerHTML = `
    <div class="sample-result-shell">
      <aside class="sample-result-nav" aria-label="分析结果分区">
        ${sections.map(([key, label], index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-sample-result-section="${escapeAttr(key)}">${escapeHtml(label)}</button>`).join("")}
        <button class="sample-result-back-button" type="button" data-sample-result-back>返回样本列表</button>
      </aside>
      <div class="sample-result-main">
        <section id="sample-result-overview" class="sample-result-section">
          <div class="sample-result-hero">
            <div>
              <span>${escapeHtml(sample.species_name || "Neisseria meningitidis")}</span>
              <h3>${escapeHtml(sample.sample_name || "-")}</h3>
              <p>${escapeHtml([sample.genome_id, sample.sample_source, sample.collection_date].filter(Boolean).join(" · ") || "最新 fasta-only 分析结果")}</p>
            </div>
            <div class="sample-result-run">
              <strong>${escapeHtml(result.run?.run_id || "-")}</strong>
              <span title="${escapeAttr(result.run?.sample_dir || "")}">${escapeHtml(result.run?.sample_dir || "")}</span>
              <button class="sample-result-export-button" type="button" data-sample-result-export="all">导出完整结果 JSON</button>
            </div>
          </div>
          <div class="sample-result-metrics">
            ${renderSampleMetric("基因组长度", sampleResultReadableBp(metrics.total_length) || metrics.total_length || "-")}
            ${renderSampleMetric("Contig / N50", `${metrics.contigs || "-"} / ${sampleResultReadableBp(metrics.n50) || metrics.n50 || "-"}`)}
            ${renderSampleMetric("GC%", metrics.gc_percent || "-")}
            ${renderSampleMetric("MLST / 血清群", [metrics.mlst_st && `ST${metrics.mlst_st}`, serogroupDisplay].filter(Boolean).join(" / ") || "-")}
            ${renderSampleMetric("耐药突变", `${formatNumber(metrics.amr_mutation_count)} 条`)}
            ${renderSampleMetric("CARD / VFDB", `${formatNumber(metrics.card_count)} / ${formatNumber(metrics.vfdb_count)}`)}
          </div>
          ${renderSampleResultInsightCards(result)}
        </section>
        <section id="sample-result-typing" class="sample-result-section">
          <article class="sample-result-card">
        <div class="sample-result-card-head"><h4>分型画像</h4><span>MLST 与血清型</span></div>
        <div class="sample-result-typing">
          <strong>ST${escapeHtml(mlst.st || metrics.mlst_st || "-")}</strong>
          <span>${escapeHtml([serogroupDisplay && `血清群 ${serogroupDisplay}`, serotypeSummary.porA && `PorA ${serotypeSummary.porA}`, serotypeSummary.fetA && `FetA ${serotypeSummary.fetA}`, serotypeSummary.fHbp && `fHbp ${serotypeSummary.fHbp}`].filter(Boolean).join(" · ") || "未检出血清型字段")}</span>
        </div>
        ${renderSerotypeIssue(serotypeSummary)}
        ${renderTypingEvidenceSummary(locusRows, result.typing || {})}
        ${renderAlleleStrip(mlst.loci || [])}
        <div class="sample-result-card-head sample-result-subhead"><h4>Locus 分型结果</h4><span>关键 locus 与完整 PubMLST allele 命中</span></div>
        ${renderLocusTypingCards(locusRows)}
        ${renderResultTable("pubmlst_alleles", locusRows, ["source", "locus_display", "allele_display", "evidence_label", "pident_display", "allele_coverage_display", "query_display"], ["来源", "位点", "等位基因", "证据", "一致性", "覆盖", "序列"], 10)}
          </article>
        </section>
        <section id="sample-result-amr" class="sample-result-section sample-result-grid">
          <article class="sample-result-card">
        <div class="sample-result-card-head"><h4>耐药证据</h4><span>突变与 CARD 命中</span></div>
        ${renderMiniBars(amr.drug_classes || [])}
        ${renderResultTable("amr_mutations", amr.mutations || [], ["gene", "drug", "protein_change", "evidence_strength"], ["基因", "药物", "蛋白变化", "证据"], 7)}
          </article>
          <article class="sample-result-card">
            <div class="sample-result-card-head"><h4>耐药基因</h4><span>CARD 同源命中</span></div>
            ${renderResultTable("card_genes", amr.genes || [], ["基因名称", "覆盖度%", "一致性%", "耐药药物"], ["基因", "覆盖", "一致性", "药物"], 8)}
          </article>
        </section>
        <section id="sample-result-virulence" class="sample-result-section">
          <article class="sample-result-card">
            <div class="sample-result-card-head"><h4>毒力基因</h4><span>VFDB 同源命中</span></div>
            ${renderResultTable("vfdb_genes", virulence.genes || [], ["基因名称", "覆盖度%", "一致性%", "VFID"], ["基因", "覆盖", "一致性", "VFID"], 8)}
          </article>
        </section>
        <section id="sample-result-mge" class="sample-result-section">
          <article class="sample-result-card">
        <div class="sample-result-card-head"><h4>MGE 风险</h4><span>耐药/毒力基因与移动元件边界关系</span></div>
        <div class="sample-result-split">
          ${renderMiniBars(mge.by_type || [])}
          ${renderMiniBars(mge.by_risk || [])}
        </div>
        ${renderResultTable("mge_risk", mge.rows || [], ["gene_type", "gene_name", "risk_level", "within_mge_boundary", "risk_statement"], ["类型", "基因", "风险", "位于边界", "说明"], 8)}
          </article>
        </section>
        <section id="sample-result-assembly" class="sample-result-section">
          <article class="sample-result-card">
        <div class="sample-result-card-head"><h4>组装与证据文件</h4><span>输出目录可用于追溯</span></div>
        ${renderResultTable("assembly_contigs", result.assembly?.contigs || [], ["序列名称", "序列长度", "基因组/质粒", "毒力基因数量", "耐药基因数量"], ["序列", "长度", "类型", "毒力", "耐药"], 6)}
        ${renderResultTable("evidence_files", evidenceFiles, ["label", "filename", "exists_label", "size_label", "updated_at"], ["文件", "文件名", "状态", "大小", "更新时间"], 12)}
          </article>
        </section>
      </div>
    </div>
  `;
}

function renderSampleMetric(label, value) {
  return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></article>`;
}

function renderSerotypeIssue(summary) {
  if (!summary || summary.status !== "error") return "";
  return `
    <div class="sample-result-warning">
      <strong>血清群检测异常</strong>
      <span>${escapeHtml(summary.message || "血清群工具未返回可用结果。")}</span>
    </div>
  `;
}

function renderSampleResultInsightCards(result) {
  const metrics = result.metrics || {};
  const mgeRows = result.mge?.rows || [];
  const strongAmr = (result.amr?.mutations || []).filter((row) => String(row.evidence_strength || "").toLowerCase() === "strong").length;
  const boundaryMge = mgeRows.filter((row) => /yes|true|是/i.test(String(row.within_mge_boundary || ""))).length;
  const missingFiles = (result.files || []).filter((file) => !file.exists).length;
  const cards = [
    {
      tone: strongAmr ? "is-warning" : "is-neutral",
      badge: strongAmr ? "需关注" : "常规",
      label: "耐药关注",
      value: `${formatNumber(strongAmr)} 条强证据`,
      note: `${formatNumber(metrics.amr_mutation_count)} 条突变，${formatNumber(metrics.card_count)} 个 CARD 命中`,
    },
    {
      tone: boundaryMge ? "is-danger" : "is-success",
      badge: boundaryMge ? "高风险" : "通过",
      label: "移动元件风险",
      value: boundaryMge ? `${formatNumber(boundaryMge)} 条位于边界` : "未见边界命中",
      note: `共 ${formatNumber(metrics.mge_risk_count)} 条 MGE 风险记录`,
    },
    {
      tone: missingFiles ? "is-warning" : "is-success",
      badge: missingFiles ? "缺文件" : "齐全",
      label: "证据完整度",
      value: missingFiles ? `${formatNumber(missingFiles)} 个文件缺失` : "证据文件齐全",
      note: "文件清单可逐表导出追溯",
    },
  ];
  return `<div class="sample-result-insights">${cards.map((card) => `
    <article class="${card.tone}">
      <div class="sample-result-insight-head">
        <span>${escapeHtml(card.label)}</span>
        ${renderSampleStatusBadge(card.badge, card.tone)}
      </div>
      <strong>${escapeHtml(card.value)}</strong>
      <p>${escapeHtml(card.note)}</p>
    </article>
  `).join("")}</div>`;
}

function renderSampleStatusBadge(label, tone = "is-neutral") {
  if (!label) return "";
  return `<span class="sample-status-badge ${escapeAttr(tone)}">${escapeHtml(label)}</span>`;
}

function sampleResultReadableBp(value) {
  const number = Number(value || 0);
  if (!Number.isFinite(number) || number <= 0) return "";
  if (number >= 1_000_000) return `${(number / 1_000_000).toFixed(2)} Mb`;
  if (number >= 1_000) return `${(number / 1_000).toFixed(1)} kb`;
  return `${formatNumber(number)} bp`;
}

function renderAlleleStrip(loci) {
  if (!loci.length) return `<div class="database-empty-state compact">暂无 MLST allele 明细。</div>`;
  return `<div class="sample-result-alleles">${loci.map((item) => `<span><b>${escapeHtml(item.locus)}</b>${escapeHtml(item.allele)}</span>`).join("")}</div>`;
}

function renderTypingEvidenceSummary(rows, typing = {}) {
  const mlstLoci = ["abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm"];
  const byLocus = new Map(rows.map((row) => [row.locus_display, row]));
  const present = mlstLoci.map((locus) => byLocus.get(locus)).filter(Boolean);
  const summary = typing.mlst_evidence_summary || {};
  const expected = Number(summary.expected || 7);
  const presentCount = Number(summary.present || present.length);
  const strong = Number(summary.strong || present.filter((row) => row.evidence_level === "strong").length);
  const weak = Number(summary.needs_attention || present.filter((row) => row.evidence_level === "weak" || row.evidence_level === "missing").length);
  const strongThreshold = Number(typing.evidence_thresholds?.strong || 95);
  const tone = summary.all_strong || (presentCount === expected && strong === expected) ? "is-success" : weak ? "is-warning" : "is-neutral";
  return `
    <div class="sample-result-evidence-summary ${tone}">
      <article>
        <div class="sample-result-evidence-head">
          <span>MLST 位点证据</span>
          ${renderSampleStatusBadge(tone === "is-success" ? "强证据" : "需复核", tone)}
        </div>
        <strong>${formatNumber(presentCount)} / ${formatNumber(expected)}</strong>
        <p>${strong === expected && presentCount === expected ? "七个位点均有强证据支持" : `强证据 ${formatNumber(strong)} 个 · 需关注 ${formatNumber(weak)} 个`}</p>
      </article>
      <article>
        <div class="sample-result-evidence-head">
          <span>判定阈值</span>
          ${renderSampleStatusBadge("规则", "is-neutral")}
        </div>
        <strong>≥${formatNumber(strongThreshold)}%</strong>
        <p>一致性与覆盖率均达到阈值记为强证据</p>
      </article>
    </div>
  `;
}

function sampleResultLocusRows(rows, mlstLoci = []) {
  const merged = [];
  const seen = new Set();
  mlstLoci.forEach((item) => {
    const locus = cleanLocusValue(item.locus);
    if (!locus || seen.has(locus)) return;
    seen.add(locus);
    merged.push({
      ...item,
      locus,
      allele: item.allele,
      locus_display: locus,
      allele_display: cleanAlleleValue(item.allele, locus),
      locus_category: "MLST",
      source: item.source || "MLST 汇总",
      pident_display: item.pident_display || item.pident || "未记录",
      allele_coverage_display: sampleResultCoverageDisplay(item.allele_coverage_display || item.allele_coverage) || "未记录",
      query_display: item.query_display || item.query || (item.source === "MLST 证据" ? "mlst_Stat.txt" : "mlst.csv"),
      evidence_level: item.evidence_level,
      evidence_label: item.evidence_label,
    });
  });
  rows.forEach((row) => {
    const locus = cleanLocusValue(row.locus || row.Locus || "");
    const allele = cleanAlleleValue(row.allele || row.Allele || "", locus);
    if (locus && seen.has(locus)) return;
    if (locus) seen.add(locus);
    merged.push({
      ...row,
      locus_display: locus || "-",
      allele_display: allele || "-",
      locus_category: sampleResultLocusCategory(locus),
      source: row.source || "PubMLST allele",
      pident_display: row.pident_display || row.pident || "-",
      allele_coverage_display: sampleResultCoverageDisplay(row.allele_coverage_display || row.allele_coverage) || "-",
      query_display: row.query_display || row.query || "-",
      evidence_level: row.evidence_level,
      evidence_label: row.evidence_label,
    });
  });
  return merged.map((row) => {
    const evidence = sampleResultEvidenceLevel(row.pident_display, row.allele_coverage_display);
    return { ...row, evidence_level: evidence.level, evidence_label: evidence.label };
  });
}

function cleanLocusValue(value) {
  return String(value || "").trim().replace(/^['"`]+/, "");
}

function cleanAlleleValue(value, locus = "") {
  const text = String(value || "").trim().replace(/^['"`]+/, "");
  if (!locus) return text;
  const prefix = `${locus}_`;
  return text.startsWith(prefix) ? text.slice(prefix.length) : text;
}

function sampleResultLocusCategory(locus) {
  if (["abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm"].includes(locus)) return "MLST";
  if (["porA", "porB", "fetA", "fHbp", "nadA", "nhba"].includes(locus)) return "抗原";
  if (["penA", "mtrR", "23S_rRNA", "rplF", "gyrA", "parC", "folP"].includes(locus)) return "耐药";
  return "其他";
}

function sampleResultEvidenceLevel(identity, coverage) {
  const pident = Number.parseFloat(String(identity || "").replace("%", ""));
  let cover = Number.parseFloat(String(coverage || "").replace("%", ""));
  if (Number.isFinite(cover) && cover > 0 && cover <= 1) cover *= 100;
  if (!Number.isFinite(pident) || !Number.isFinite(cover)) return { level: "missing", label: "缺证据" };
  if (pident >= 95 && cover >= 95) return { level: "strong", label: "强证据" };
  if (pident >= 90 && cover >= 90) return { level: "moderate", label: "中等证据" };
  return { level: "weak", label: "弱证据" };
}

function sampleResultCoverageDisplay(value) {
  const number = Number.parseFloat(String(value || "").replace("%", ""));
  if (!Number.isFinite(number)) return "";
  const percent = number > 0 && number <= 1 ? number * 100 : number;
  return `${Number(percent.toFixed(2))}`;
}

function renderLocusTypingCards(rows) {
  if (!rows.length) return `<div class="database-empty-state compact">暂无 PubMLST locus 分型结果。</div>`;
  const wanted = ["abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm", "fHbp", "porA", "porB", "fetA", "penA", "mtrR", "23S_rRNA"];
  const byLocus = new Map(rows.map((row) => [row.locus_display, row]));
  const cards = wanted.map((locus) => byLocus.get(locus)).filter(Boolean);
  return `<div class="sample-result-locus-cards">${cards.map((row) => `
    <article class="${row.locus_category === "MLST" ? "is-mlst" : row.locus_category === "抗原" ? "is-antigen" : row.locus_category === "耐药" ? "is-amr" : ""} evidence-${escapeAttr(row.evidence_level)}">
      <div class="sample-result-locus-meta">
        <span>${escapeHtml(row.locus_category)}</span>
        ${renderSampleStatusBadge(row.evidence_label, sampleResultEvidenceTone(row.evidence_level))}
      </div>
      <strong>${escapeHtml(row.locus_display)}</strong>
      <b>${escapeHtml(row.allele_display)}</b>
      <small>${escapeHtml([row.pident_display && row.pident_display !== "未记录" && `${row.pident_display}%`, row.allele_coverage_display && row.allele_coverage_display !== "未记录" && `覆盖 ${row.allele_coverage_display}%`, row.source].filter(Boolean).join(" · ") || "命中")}</small>
    </article>
  `).join("")}</div>`;
}

function sampleResultEvidenceTone(level) {
  if (level === "strong") return "is-success";
  if (level === "moderate") return "is-warning";
  if (level === "weak" || level === "missing") return "is-danger";
  return "is-neutral";
}

function renderMiniBars(items) {
  if (!items.length) return `<div class="database-empty-state compact">暂无分类统计。</div>`;
  const max = Math.max(...items.map((item) => Number(item.count || 0)), 1);
  return `<div class="sample-result-bars">${items.slice(0, 8).map((item) => `
    <div>
      <span>${escapeHtml(item.label || "-")}</span>
      <b style="--bar-w:${Math.max(6, (Number(item.count || 0) / max) * 100)}%"></b>
      <strong>${formatNumber(item.count)}</strong>
    </div>
  `).join("")}</div>`;
}

function renderResultTable(exportKey, rows, keys, labels, limit = 8) {
  if (!rows.length) return `<div class="database-empty-state compact">暂无记录。</div>`;
  const shown = Math.min(rows.length, limit);
  return `
    <div class="sample-result-table-wrap" data-result-table="${escapeAttr(exportKey)}" data-visible-count="${shown}" data-total-count="${rows.length}">
      <div class="sample-result-table-actions">
        <label>
          <span>筛选</span>
          <input type="search" data-sample-result-filter="${escapeAttr(exportKey)}" placeholder="基因、风险、药物、文件名">
        </label>
        <span data-sample-result-count="${escapeAttr(exportKey)}">显示 ${formatNumber(shown)} / ${formatNumber(rows.length)} 条</span>
        <button type="button" data-sample-result-export="${escapeAttr(exportKey)}">导出 CSV</button>
      </div>
      <table class="sample-result-table">
        <thead><tr>${labels.map((label) => `<th>${escapeHtml(label)}</th>`).join("")}</tr></thead>
        <tbody>
          ${rows.map((row, index) => `<tr data-filter-text="${escapeAttr(sampleResultFilterText(row, keys))}" data-default-hidden="${index >= limit ? "true" : "false"}" ${index >= limit ? "hidden" : ""}>${keys.map((key) => `<td title="${escapeAttr(row[key] || "-")}">${sampleResultCellHtml(row, key)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function sampleResultCellHtml(row, key) {
  const value = row?.[key] ?? "-";
  const text = String(value || "-");
  if (key === "evidence_label") {
    return renderSampleStatusBadge(text, sampleResultEvidenceTone(row.evidence_level));
  }
  if (key === "exists_label") {
    return renderSampleStatusBadge(text, row.exists ? "is-success" : "is-warning");
  }
  if (key === "evidence_strength") {
    const normalized = text.toLowerCase();
    const tone = normalized === "strong" ? "is-danger" : normalized === "moderate" ? "is-warning" : "is-neutral";
    return renderSampleStatusBadge(text, tone);
  }
  return escapeHtml(text);
}

function sampleResultFilterText(row, keys) {
  return keys.map((key) => row?.[key] ?? "").join(" ").toLowerCase();
}

function sampleResultFileRows(files) {
  return files.map((file) => ({
    ...file,
    exists_label: file.exists ? "已生成" : "缺失",
    size_label: file.exists ? sampleResultReadableBytes(file.size_bytes) : "-",
  }));
}

function sampleResultReadableBytes(value) {
  const number = Number(value || 0);
  if (!Number.isFinite(number) || number <= 0) return "-";
  if (number >= 1024 * 1024) return `${(number / 1024 / 1024).toFixed(2)} MB`;
  if (number >= 1024) return `${(number / 1024).toFixed(1)} KB`;
  return `${formatNumber(number)} B`;
}

function handleSampleResultAction(event) {
  const backButton = event.target.closest("[data-sample-result-back]");
  if (backButton) {
    closeSampleAnalysisDetail();
    return;
  }
  const sectionButton = event.target.closest("[data-sample-result-section]");
  if (sectionButton) {
    const key = sectionButton.dataset.sampleResultSection;
    const section = $(`#sample-result-${CSS.escape(key)}`);
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
    sectionButton.closest(".sample-result-nav")?.querySelectorAll("[data-sample-result-section]").forEach((button) => button.classList.toggle("active", button === sectionButton));
    return;
  }
  const button = event.target.closest("[data-sample-result-export]");
  if (!button) return;
  const exportKey = button.dataset.sampleResultExport;
  if (exportKey === "all") {
    exportSampleAnalysisResultJson();
    return;
  }
  exportSampleAnalysisResultTable(exportKey);
}

function handleSampleResultFilter(event) {
  const input = event.target.closest("[data-sample-result-filter]");
  if (!input) return;
  const key = input.dataset.sampleResultFilter;
  const wrap = input.closest("[data-result-table]");
  if (!wrap) return;
  const query = input.value.trim().toLowerCase();
  let visible = 0;
  wrap.querySelectorAll("tbody tr").forEach((row) => {
    const matched = query ? row.dataset.filterText.includes(query) : row.dataset.defaultHidden !== "true";
    row.hidden = !matched;
    if (matched) visible += 1;
  });
  const count = wrap.querySelector(`[data-sample-result-count="${CSS.escape(key)}"]`);
  if (count) count.textContent = `显示 ${formatNumber(visible)} / ${formatNumber(wrap.dataset.totalCount)} 条`;
}

function exportSampleAnalysisResultJson() {
  const result = state.sampleAnalysisResult;
  if (!result) return;
  const sampleName = result.sample?.sample_name || "sample";
  const filename = `${safeDownloadName(sampleName)}_fasta_only_result.json`;
  downloadClientBlob(
    new Blob([JSON.stringify(result, null, 2)], { type: "application/json;charset=utf-8" }),
    filename,
  );
}

function exportSampleAnalysisResultTable(exportKey) {
  const table = sampleAnalysisExportTable(exportKey, state.sampleAnalysisResult);
  if (!table || !table.rows.length) return;
  const csv = rowsToCsv(table.rows, table.keys, table.labels);
  downloadClientBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), table.filename);
}

function sampleAnalysisExportTable(exportKey, result) {
  if (!result) return null;
  const sampleName = safeDownloadName(result.sample?.sample_name || "sample");
  const tables = {
    amr_mutations: {
      rows: result.amr?.mutations || [],
      keys: ["gene", "drug_class", "drug", "protein_change", "nucleotide_change", "association", "evidence_strength", "confidence", "notes"],
      labels: ["基因", "药物类别", "药物", "蛋白变化", "核酸变化", "关联", "证据", "置信度", "备注"],
      filename: `${sampleName}_amr_mutations.csv`,
    },
    pubmlst_alleles: {
      rows: sampleResultLocusRows(result.typing?.pubmlst_alleles || [], result.typing?.mlst?.loci || []),
      keys: ["source", "locus_category", "locus_display", "allele_display", "query_display", "pident_display", "allele_coverage_display", "alignment_length", "qstart", "qend", "sstart", "send", "evalue", "bitscore"],
      labels: ["来源", "分类", "位点", "等位基因", "序列", "一致性", "覆盖", "比对长度", "查询起点", "查询终点", "等位起点", "等位终点", "E-value", "Bitscore"],
      filename: `${sampleName}_pubmlst_alleles.csv`,
    },
    mge_risk: {
      rows: result.mge?.rows || [],
      keys: ["gene_type", "gene_name", "product", "sequence_id", "gene_start", "gene_end", "risk_level", "risk_statement", "within_mge_boundary"],
      labels: ["类型", "基因", "产物", "序列", "起点", "终点", "风险", "说明", "位于边界"],
      filename: `${sampleName}_mge_risk.csv`,
    },
    card_genes: {
      rows: result.amr?.genes || [],
      keys: ["Contig名称", "起始碱基", "终止碱基", "正负链", "基因名称", "覆盖度%", "一致性%", "产物", "耐药药物"],
      labels: ["Contig", "起点", "终点", "链", "基因", "覆盖度%", "一致性%", "产物", "耐药药物"],
      filename: `${sampleName}_card_genes.csv`,
    },
    vfdb_genes: {
      rows: result.virulence?.genes || [],
      keys: ["Contig名称", "起始碱基", "终止碱基", "正负链", "基因名称", "覆盖度%", "一致性%", "产物", "VFID", "VF名称", "VF分类"],
      labels: ["Contig", "起点", "终点", "链", "基因", "覆盖度%", "一致性%", "产物", "VFID", "VF名称", "VF分类"],
      filename: `${sampleName}_vfdb_genes.csv`,
    },
    assembly_contigs: {
      rows: result.assembly?.contigs || [],
      keys: ["序列名称", "序列长度", "平均深度", "是否成环", "基因组/质粒", "质粒分型", "物种名称", "毒力基因数量", "耐药基因数量", "毒力基因", "耐药基因"],
      labels: ["序列", "长度", "平均深度", "成环", "类型", "质粒分型", "物种", "毒力数量", "耐药数量", "毒力基因", "耐药基因"],
      filename: `${sampleName}_assembly_contigs.csv`,
    },
    evidence_files: {
      rows: sampleResultFileRows(result.files || []),
      keys: ["label", "filename", "exists_label", "size_label", "updated_at", "path"],
      labels: ["文件", "文件名", "状态", "大小", "更新时间", "路径"],
      filename: `${sampleName}_evidence_files.csv`,
    },
  };
  return tables[exportKey] || null;
}

function rowsToCsv(rows, keys, labels) {
  const lines = [labels.map(csvCell).join(",")];
  rows.forEach((row) => {
    lines.push(keys.map((key) => csvCell(row?.[key] ?? "")).join(","));
  });
  return `\ufeff${lines.join("\n")}\n`;
}

function csvCell(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function openSampleEditor(record) {
  setValue("database_sample_key", record.sample_key);
  setValue("database_sample_name", record.sample_name);
  setValue("database_genome_id", record.genome_id);
  setValue("database_sample_alias", record.sample_alias);
  setValue("database_taxid", record.taxid);
  setValue("database_description", record.description);
  setValue("database_sample_source", record.sample_source);
  setValue("database_collection_date", record.collection_date);
  setValue("database_gender", record.gender);
  setValue("database_country", record.country);
  setValue("database_visibility_scope", record.visibility_scope || "group");
  setValue("database_host_info", record.host_info);
  setValue("database_sample_type", record.sample_type);
  setValue("database_pathogen_type", record.pathogen_type);
  setValue("database_sequencing_method", record.sequencing_method);
  setValue("database_genome_length", record.genome_length);
  setValue("database_mlst_st", record.mlst_st);
  setValue("database_serotype_result", record.serotype_result);
  setValue("database_resistance_gene_hits", record.resistance_gene_hits);
  setValue("database_virulence_gene_hits", record.virulence_gene_hits);
  setValue("database_resistance_mge_hits", record.resistance_mge_hits);
  setValue("database_virulence_mge_hits", record.virulence_mge_hits);
  setValue("database_note", record.note);
  const metadataItems = parseArray(record.custom_metadata_json);
  state.sampleMetadataExtras = metadataItems.filter((item) => !state.templates.some((template) => template.key === item.key));
  renderAnalysisMetadata(record, metadataItems);
  renderSampleResearchInterpretation(record, metadataItems);
  renderSampleEvidenceChain(record, metadataItems);
  renderMetadataEditor("#database-metadata-rows", metadataItems);
  renderSampleStatic(record);
  openModal($("#database-sample-modal"));
}

function renderAnalysisMetadata(record, metadataItems) {
  const target = $("#database-analysis-metadata");
  if (!target) return;
  const meta = new Map((metadataItems || []).map((item) => [item.key, item]));
  const rows = [
    ["分析状态", meta.get("analysis_status")?.value],
    ["分析环境", meta.get("analysis_env")?.value],
    ["分析 Python", meta.get("analysis_python")?.value],
    ["分析时间", meta.get("analysis_time")?.value],
    ["输出目录", meta.get("analysis_output_dir")?.value],
    ["日志", meta.get("analysis_log_path")?.value],
    ["FASTA 序列数", meta.get("fasta_contig_count")?.value || record.contig_count],
    ["FASTA 总长度", meta.get("fasta_total_length")?.value || record.genome_length],
    ["FASTA N50", meta.get("fasta_n50")?.value],
    ["FASTA GC%", meta.get("fasta_gc_percent")?.value],
    ["MLST ST", record.mlst_st || meta.get("analysis_mlst_st")?.value],
    ["血清型", record.serotype_result || meta.get("analysis_serotype")?.value],
    ["耐药基因", record.resistance_gene_hits || meta.get("analysis_resistance_genes")?.value],
    ["耐药突变", record.amr_mutation_hits || meta.get("analysis_amr_mutations")?.value],
    ["毒力基因", record.virulence_gene_hits || meta.get("analysis_virulence_genes")?.value],
  ].filter(([, value]) => String(value || "").trim());

  target.innerHTML = rows.length
    ? rows.map(([label, value]) => `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "-")}</strong></article>`).join("")
    : `<div class="database-empty-state compact">还没有分析回填结果。</div>`;
}

function renderSampleResearchInterpretation(record, metadataItems) {
  const target = $("#database-sample-research-interpretation");
  if (!target) return;
  const interpretation = buildSampleResearchInterpretation(record, metadataItems);
  target.innerHTML = `
    <div class="database-research-brief">
      <div>
        <span>Research Readiness</span>
        <strong>${escapeHtml(interpretation.level)}</strong>
        <p>${escapeHtml(interpretation.summary)}</p>
      </div>
      <div class="database-research-score" aria-label="科研可用度 ${interpretation.score} 分">
        <b>${interpretation.score}</b>
        <span>科研可用度</span>
      </div>
    </div>
    <div class="database-research-interpretation-grid">
      ${interpretation.cards.map((card) => `
        <article class="${escapeAttr(card.tone)}">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(card.value)}</strong>
          <p>${escapeHtml(card.note)}</p>
        </article>
      `).join("")}
    </div>
    <div class="database-research-action-board">
      <div>
        <h4>建议动作</h4>
        <p>按科研使用优先级排列，先处理会影响结论可信度的缺口。</p>
      </div>
      <ol>
        ${interpretation.actions.map((action) => `<li>${escapeHtml(action)}</li>`).join("")}
      </ol>
    </div>
  `;
}

function buildSampleResearchInterpretation(record, metadataItems) {
  const mlst = normalizeTypingLabel(record.mlst_st || metadataValue(metadataItems, "analysis_mlst_st"), "");
  const serotype = normalizeTypingLabel(record.serotype_result || metadataValue(metadataItems, "analysis_serotype"), "");
  const resistanceGenes = researchGeneList(record.resistance_gene_hits || metadataValue(metadataItems, "analysis_resistance_genes"), metadataItems, "analysis_resistance_genes_json");
  const virulenceGenes = researchGeneList(record.virulence_gene_hits || metadataValue(metadataItems, "analysis_virulence_genes"), metadataItems, "analysis_virulence_genes_json");
  const mutations = researchMutationList(record.amr_mutation_hits || metadataValue(metadataItems, "analysis_amr_mutations"), metadataItems);
  const sameSt = mlst ? state.records.filter((item) => normalizeTypingLabel(item.mlst_st, "") === mlst).length : 0;
  const sameSerotype = serotype ? state.records.filter((item) => normalizeTypingLabel(item.serotype_result, "") === serotype).length : 0;
  const source = record.sample_source || "未填写来源";
  const sameSource = record.sample_source ? state.records.filter((item) => item.sample_source === record.sample_source).length : 0;
  const hasAnalysis = hasFastaAnalysis(record);
  const isComplete = record.metadata_completion_status === "complete";
  const hasEvidencePath = Boolean(metadataValue(metadataItems, "analysis_log_path") || metadataValue(metadataItems, "analysis_output_dir") || record.final_fasta_path);
  const score = sampleResearchReadinessScore({ hasAnalysis, isComplete, mlst, serotype, resistanceGenes, virulenceGenes, mutations, hasEvidencePath });
  const level = score >= 85 ? "可进入结果整理" : score >= 65 ? "适合纳入队列" : score >= 40 ? "需补证据后使用" : "暂不建议科研使用";
  const summaryParts = [
    mlst || "未分型",
    serotype || "血清型未判定",
    source,
    record.collection_date || "采样日期未填写",
  ];
  const actions = sampleResearchActions({ record, hasAnalysis, isComplete, mlst, serotype, resistanceGenes, virulenceGenes, mutations, hasEvidencePath });
  return {
    score,
    level,
    summary: summaryParts.join(" · "),
    actions,
    cards: [
      {
        tone: mlst || serotype ? "is-success" : "is-warning",
        label: "分型定位",
        value: [mlst, serotype].filter(Boolean).join(" / ") || "缺少分型",
        note: mlst ? `当前库内同 ST 样本 ${sameSt} 条；同血清型 ${sameSerotype || 0} 条。` : "缺少 ST 会明显削弱队列分层和流行病学解释。",
      },
      {
        tone: resistanceGenes.length || mutations.length ? "is-warning" : "is-neutral",
        label: "耐药线索",
        value: `${resistanceGenes.length} 个基因 / ${mutations.length} 条突变`,
        note: resistanceGenes.length || mutations.length ? `优先关注：${[...resistanceGenes.slice(0, 2), ...mutations.slice(0, 1)].join("、")}` : "当前未见耐药回填，需结合分析状态判断是否真正未检出。",
      },
      {
        tone: virulenceGenes.length ? "is-info" : "is-neutral",
        label: "毒力谱",
        value: `${virulenceGenes.length} 个毒力基因`,
        note: virulenceGenes.length ? `可作为表型/分型讨论辅助：${virulenceGenes.slice(0, 3).join("、")}` : "暂无毒力基因回填，建议完成 VFDB 分析后再写入结论。",
      },
      {
        tone: isComplete && hasEvidencePath ? "is-success" : "is-warning",
        label: "证据完整性",
        value: isComplete ? "主档完整" : (record.metadata_completion_label || "主档待补"),
        note: hasEvidencePath ? "已有 FASTA、日志或输出目录，可追溯分析过程。" : "缺少可追溯路径，复核和投稿时会比较被动。",
      },
      {
        tone: sameSource > 1 ? "is-info" : "is-neutral",
        label: "队列位置",
        value: source,
        note: sameSource > 1 ? `当前库内同来源样本 ${sameSource} 条，可考虑做来源分层。` : "来源样本较少，更适合作为个案或补充材料线索。",
      },
    ],
  };
}

function sampleResearchReadinessScore(context) {
  let score = 0;
  if (context.hasAnalysis) score += 22;
  if (context.isComplete) score += 24;
  if (context.mlst) score += 16;
  if (context.serotype) score += 10;
  if (context.resistanceGenes.length || context.mutations.length) score += 10;
  if (context.virulenceGenes.length) score += 8;
  if (context.hasEvidencePath) score += 10;
  return Math.min(100, score);
}

function sampleResearchActions(context) {
  const actions = [];
  if (!context.hasAnalysis) actions.push("先运行 FASTA 分析并回填结果，否则分型、耐药和毒力判断都缺少统一证据。");
  if (!context.isComplete) actions.push(`补齐主档关键字段：${context.record.metadata_missing_summary || "病例、来源、采样时间或场景信息" }。`);
  if (!context.mlst) actions.push("补充分型结果或复核 PubMLST 命中，ST 是后续队列比较的核心分层。");
  if (!context.serotype) actions.push("补充血清群/血清型信息，便于与疫苗、暴发监测和文献结果对齐。");
  if (!context.hasEvidencePath) actions.push("保留 final.fasta、分析日志或输出目录路径，保证后续复核和论文补充材料可追溯。");
  if (context.resistanceGenes.length || context.mutations.length) actions.push("把耐药基因/突变与同 ST 或同来源样本做对比，判断是个案信号还是队列特征。");
  if (context.virulenceGenes.length) actions.push("将高频毒力基因与血清型、来源和采样时间交叉查看，寻找可写入讨论的组合特征。");
  if (!actions.length) actions.push("该样本证据较完整，可进入队列比较、结果表整理或病例背景核对。");
  return actions.slice(0, 5);
}

function renderSampleEvidenceChain(record, metadataItems) {
  const target = $("#database-sample-evidence-chain");
  if (!target) return;
  const meta = new Map((metadataItems || []).map((item) => [item.key, item]));
  const logItems = state.logs.filter((item) => sampleLogMatches(record, item)).slice(0, 8);
  const releaseItems = state.releases.filter((release) => releaseContainsSample(release, record.sample_key)).slice(0, 5);
  const evidenceItems = [
    {
      tone: "is-info",
      title: "导入记录",
      time: record.imported_at,
      body: [record.library_scope === "main" ? "主数据库" : "个人数据库", record.task_name || record.task_id || "本地导入"].filter(Boolean).join(" · "),
      detail: record.final_fasta_path || record.report_dir || record.output_dir || "",
    },
    {
      tone: hasFastaAnalysis(record) ? "is-success" : "is-warning",
      title: hasFastaAnalysis(record) ? "FASTA 分析已回填" : "尚未完成 FASTA 分析",
      time: meta.get("analysis_time")?.value || record.updated_at,
      body: [meta.get("analysis_status")?.value, meta.get("analysis_env")?.value, meta.get("analysis_python")?.value].filter(Boolean).join(" · "),
      detail: meta.get("analysis_log_path")?.value || meta.get("analysis_output_dir")?.value || "",
    },
    ...logItems.map((item) => ({
      tone: item.action === "rollback" ? "is-danger" : item.action === "release" ? "is-success" : "is-warning",
      title: versionActionLabel(item.action),
      time: item.created_at,
      body: item.summary || item.version_label || "",
      detail: [item.operator, item.version_label].filter(Boolean).join(" · "),
    })),
    ...releaseItems.map((item) => ({
      tone: "is-success",
      title: "包含于发布版本",
      time: item.created_at,
      body: item.version_label || item.release_id || "",
      detail: item.summary || "",
    })),
  ].filter((item) => item.title);

  target.innerHTML = `
    <div class="database-evidence-overview">
      ${renderEvidenceMetric("导入范围", record.library_scope === "main" ? "主库" : "个人库")}
      ${renderEvidenceMetric("分析", hasFastaAnalysis(record) ? "已回填" : "未完成")}
      ${renderEvidenceMetric("治理记录", String(logItems.length))}
      ${renderEvidenceMetric("发布版本", String(releaseItems.length))}
    </div>
    <div class="database-evidence-timeline">
      ${evidenceItems.map(renderEvidenceItem).join("") || `<div class="database-empty-state compact">暂无可展示的证据链。</div>`}
    </div>
  `;
}

function renderEvidenceMetric(label, value) {
  return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "-")}</strong></article>`;
}

function renderEvidenceItem(item) {
  return `
    <article class="database-evidence-item ${escapeAttr(item.tone || "is-info")}">
      <div class="database-evidence-dot" aria-hidden="true"></div>
      <div>
        <div class="database-evidence-item-head">
          <strong>${escapeHtml(item.title || "-")}</strong>
          <span>${escapeHtml(formatDateTime(item.time))}</span>
        </div>
        ${item.body ? `<p>${escapeHtml(item.body)}</p>` : ""}
        ${item.detail ? `<code>${escapeHtml(item.detail)}</code>` : ""}
      </div>
    </article>
  `;
}

function sampleLogMatches(record, logItem) {
  const payload = parseObject(logItem.payload_json);
  const keys = [
    logItem.sample_key,
    payload.personal_sample_key,
    payload.published_sample_key,
    payload.source_submission_id,
  ].filter(Boolean);
  return keys.includes(record.sample_key)
    || (record.source_submission_id && String(logItem.request_id || "") === String(record.source_submission_id))
    || (record.sample_name && String(logItem.sample_name || "") === String(record.sample_name));
}

function releaseContainsSample(release, sampleKey) {
  const sampleKeys = parseArray(release.snapshot_sample_keys_json);
  if (sampleKeys.length) return sampleKeys.includes(sampleKey);
  const snapshot = parseArray(release.snapshot_json);
  return snapshot.some((item) => item?.sample_key === sampleKey);
}

function renderSampleStatic(record) {
  $("#database-sample-static").innerHTML = [
    ["样本键", record.sample_key],
    ["final.fasta", record.final_fasta_path],
    ["任务", record.task_name || record.task_id],
    ["导入时间", record.imported_at],
    ["更新时间", record.updated_at],
    ["所有者", [record.owner, record.owner_group].filter(Boolean).join(" · ")],
  ].map(([label, value]) => `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "-")}</strong></article>`).join("");
}

function renderMetadataEditor(selector, values) {
  const container = $(selector);
  if (!container) return;
  const valueMap = new Map(values.map((item) => [item.key, item]));
  container.innerHTML = state.templates.map((template) => {
    const current = valueMap.get(template.key) || {};
    const fixedValue = FIXED_METADATA[template.key];
    const value = fixedValue || (template.type === "location" ? locationToText(current.value) : (current.value || ""));
    const requirement = template.requirement === "required" ? "is-required" : template.requirement === "recommended" ? "is-recommended" : "";
    return `
      <div class="database-metadata-row database-metadata-row-template" data-key="${escapeAttr(template.key)}" data-type="${escapeAttr(template.type || "text")}" data-fixed="${fixedValue ? "true" : "false"}">
        <div class="database-metadata-card">
          <div class="database-metadata-card-head">
            <div class="database-metadata-card-head-main">
              <strong>${escapeHtml(template.label || template.key)}</strong>
              <span>${escapeHtml(template.help_text || template.dictionary_name || "")}</span>
            </div>
            <span class="database-metadata-badge ${requirement}">${escapeHtml(requirementLabel(template.requirement))}</span>
          </div>
          <div class="database-metadata-card-grid">
            <label class="database-metadata-text wide">
              <span>字段值</span>
              ${renderMetadataInput(template, value)}
            </label>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderMetadataInput(template, value) {
  if (FIXED_METADATA[template.key]) {
    return `<input class="database-metadata-value" value="${escapeAttr(value)}" readonly aria-readonly="true">`;
  }
  if (template.type === "select" && Array.isArray(template.options) && template.options.length) {
    return `<select class="database-metadata-value">${template.options.map((option) => `<option value="${escapeAttr(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}<option value="" ${value ? "" : "selected"}>未填写</option></select>`;
  }
  return `<input class="database-metadata-value" value="${escapeAttr(value)}" placeholder="${escapeAttr(template.placeholder || (template.type === "location" ? "省 / 市 / 区 / 详细地点" : "输入字段值"))}">`;
}

function collectMetadata(selector) {
  return $$(selector + " .database-metadata-row").map((row) => {
    const template = state.templates.find((item) => item.key === row.dataset.key) || {};
    const rawValue = row.querySelector(".database-metadata-value")?.value?.trim() || "";
    const fixedValue = FIXED_METADATA[template.key];
    return {
      key: template.key,
      label: template.label || template.key,
      type: template.type || "text",
      options: Array.isArray(template.options) ? template.options : [],
      value: fixedValue || (template.type === "location" ? textToLocation(rawValue) : rawValue),
    };
  });
}

function collectLocalImportPayload() {
  return {
    library_scope: state.scope,
    sample_name: value("database_local_sample_name"),
    genome_id: value("database_local_genome_id"),
    taxid: value("database_local_taxid"),
    final_fasta_path: value("database_local_final_fasta"),
    species_name: FIXED_SPECIES_NAME,
    pathogen_type: FIXED_PATHOGEN_TYPE,
    mlst_species_name: FIXED_SPECIES_NAME,
    mlst_st: value("database_local_mlst_st"),
    serotype_result: value("database_local_serotype_result"),
    q20_rate: "",
    q30_rate: "",
    completeness: value("database_local_completeness"),
    contamination: value("database_local_contamination"),
    contig_count: value("database_local_contig_count"),
    plasmid_count: value("database_local_plasmid_count"),
    resistance_count: value("database_local_resistance_count"),
    virulence_count: value("database_local_virulence_count"),
    resistance_gene_hits: value("database_local_resistance_gene_hits"),
    virulence_gene_hits: value("database_local_virulence_gene_hits"),
    resistance_mge_hits: value("database_local_resistance_mge_hits"),
    virulence_mge_hits: value("database_local_virulence_mge_hits"),
    sample_source: value("database_local_sample_source"),
    collection_date: value("database_local_collection_date"),
    gender: value("database_local_gender"),
    country: value("database_local_country"),
    host_info: value("database_local_host_info"),
    sample_type: FIXED_SAMPLE_TYPE,
    sequencing_method: value("database_local_sequencing_method"),
    description: value("database_local_description"),
    note: value("database_local_note"),
    custom_metadata_json: collectMetadata("#database-local-metadata-rows"),
  };
}

function collectSampleEditPayload() {
  const templateKeys = new Set(state.templates.map((item) => item.key));
  const preservedExtras = (state.sampleMetadataExtras || []).filter((item) => item?.key && !templateKeys.has(item.key));
  return {
    genome_id: value("database_genome_id"),
    pathogen_type: value("database_pathogen_type"),
    sample_alias: value("database_sample_alias"),
    taxid: value("database_taxid"),
    mlst_st: value("database_mlst_st"),
    serotype_result: value("database_serotype_result"),
    resistance_gene_hits: value("database_resistance_gene_hits"),
    virulence_gene_hits: value("database_virulence_gene_hits"),
    resistance_mge_hits: value("database_resistance_mge_hits"),
    virulence_mge_hits: value("database_virulence_mge_hits"),
    description: value("database_description"),
    sample_source: value("database_sample_source"),
    collection_date: value("database_collection_date"),
    gender: value("database_gender"),
    country: value("database_country"),
    host_info: value("database_host_info"),
    sample_type: value("database_sample_type"),
    sequencing_method: value("database_sequencing_method"),
    genome_length: value("database_genome_length"),
    note: value("database_note"),
    visibility_scope: value("database_visibility_scope") || "group",
    custom_metadata_json: [...collectMetadata("#database-metadata-rows"), ...preservedExtras],
  };
}

function renderStats() {
  const summary = state.sampleSummary || {};
  const total = Number(summary.total || 0);
  const complete = Number(summary.metadata_complete || 0);
  const missingRequired = Number(summary.missing_required || 0);
  const analyzed = Number(summary.analyzed || 0);
  const speciesCount = Number(summary.species_count || 0);
  const alerts = buildServerSummaryAlerts(summary);

  $("#database-surveillance-brief").innerHTML = `
    <article><span>当前范围</span><strong>${state.scope === "main" ? "主数据库" : "个人数据库"}</strong><p>共 ${total} 条匹配样本记录</p></article>
  `;
  $("#database-surveillance-kpis").innerHTML = [
    ["样本总数", total],
    ["已分析", analyzed],
    ["病原物种", speciesCount],
    ["主档完整", complete],
    ["缺关键字段", missingRequired],
  ].map(([label, count]) => `<article><span>${label}</span><strong>${count}</strong></article>`).join("");

  $("#database-monitor-content").innerHTML = `
    ${renderSurveillanceAlertStrip(alerts)}
    <article class="database-result-chart-card database-result-chart-card-wide">
      <div class="database-result-chart-head"><div><h4>当前筛选统计</h4><p>统计由后端按完整筛选条件聚合，不受当前页限制。</p></div></div>
      <div class="database-report-grid">
        ${renderServerTopCard("ST Top", summary.st_top)}
        ${renderServerTopCard("血清型 Top", summary.serotype_top)}
        ${renderServerTopCard("来源分布", summary.source_distribution)}
        ${renderServerTopCard("耐药 Top", summary.resistance_top)}
        ${renderServerTopCard("毒力 Top", summary.virulence_top)}
        ${renderServerTopCard("耐药突变 Top", summary.amr_mutation_top)}
      </div>
    </article>
  `;
}

function buildServerSummaryAlerts(summary) {
  const total = Number(summary.total || 0);
  if (!total) return [{ tone: "is-neutral", title: "暂无样本", body: "当前筛选条件下没有样本。" }];
  const alerts = [];
  const missingRequired = Number(summary.missing_required || 0);
  const analyzed = Number(summary.analyzed || 0);
  const topSt = summary.st_top?.[0];
  if (topSt && topSt.count >= Math.max(3, Math.ceil(total * 0.28))) {
    alerts.push({ tone: "is-info", title: "主要 ST 信号", body: `${topSt.label} 在当前筛选范围出现 ${topSt.count} 条，建议与来源、年份和耐药谱交叉查看。` });
  }
  if (missingRequired || analyzed < total) {
    alerts.push({ tone: "is-warning", title: "数据完整性", body: `${missingRequired} 条样本缺关键主档，${total - analyzed} 条尚未完成 FASTA 分析。` });
  }
  return alerts.length ? alerts : [{ tone: "is-success", title: "范围可用", body: "当前筛选范围的主档与分析状态适合继续做队列查看。" }];
}

function renderServerTopCard(title, rows = []) {
  const items = Array.isArray(rows) ? rows : [];
  return `
    <article class="database-report-card">
      <h5>${escapeHtml(title)}</h5>
      <ul class="database-report-list">
        ${items.length ? items.slice(0, 8).map((item) => `<li>${escapeHtml(item.label || item.value || "-")} · ${formatNumber(item.count || 0)}</li>`).join("") : "<li>暂无数据</li>"}
      </ul>
    </article>
  `;
}

function renderResearchQuestionPanel(records, resistanceGenes, amrMutations, virulenceGenes) {
  const questions = buildResearchQuestions(records, resistanceGenes, amrMutations, virulenceGenes);
  return `
    <article class="database-result-chart-card database-result-chart-card-wide database-research-question-panel">
      <div class="database-result-chart-head">
        <div>
          <h4>候选研究问题</h4>
          <p>根据当前筛选范围自动整理可继续追踪的科研切入点，适合用于课题讨论、组会汇报或结果部分草拟。</p>
        </div>
      </div>
      <div class="database-research-question-list">
        ${questions.map((question, index) => `
          <article class="${escapeAttr(question.tone)}">
            <b>${index + 1}</b>
            <div>
              <strong>${escapeHtml(question.title)}</strong>
              <p>${escapeHtml(question.body)}</p>
            </div>
          </article>
        `).join("")}
      </div>
    </article>
  `;
}

function buildResearchQuestions(records, resistanceGenes, amrMutations, virulenceGenes) {
  if (!records.length) {
    return [{ tone: "is-neutral", title: "先形成可分析队列", body: "当前范围没有样本。导入样本并完成 FASTA 分析后，系统会自动生成候选研究问题。" }];
  }
  const questions = [];
  const stCounts = Object.entries(countValues(records.map((record) => normalizeTypingLabel(record.mlst_st, "")).filter(Boolean))).sort((a, b) => b[1] - a[1]);
  const sourceCounts = Object.entries(countValues(records.map((record) => record.sample_source || "").filter(Boolean))).sort((a, b) => b[1] - a[1]);
  const yearCounts = Object.entries(countValues(records.map((record) => sampleCollectionYear(record.collection_date)).filter((value) => value !== "未填写年份"))).sort((a, b) => b[1] - a[1]);
  const missingRequired = records.filter((record) => record.metadata_completion_status === "missing_required").length;
  const analyzed = records.filter(hasFastaAnalysis).length;
  const topSt = stCounts[0];
  const topSource = sourceCounts[0];
  const topYear = yearCounts[0];
  if (topSt && topSt[1] >= 2) {
    questions.push({
      tone: "is-info",
      title: `${topSt[0]} 是否构成主要研究亚群？`,
      body: `${topSt[0]} 在当前范围出现 ${topSt[1]} 条，占 ${((topSt[1] / records.length) * 100).toFixed(1)}%。建议与血清型、来源、耐药谱交叉比较。`,
    });
  }
  if (resistanceGenes.length || amrMutations.length) {
    questions.push({
      tone: "is-warning",
      title: "耐药信号是否集中在特定分型或来源？",
      body: `当前高频耐药线索包括 ${[...resistanceGenes.slice(0, 2), ...amrMutations.slice(0, 2)].join("、")}。建议按 ST、来源和年份查看是否存在聚集。`,
    });
  }
  if (virulenceGenes.length) {
    questions.push({
      tone: "is-info",
      title: "毒力谱是否能解释队列差异？",
      body: `当前高频毒力基因包括 ${virulenceGenes.slice(0, 3).join("、")}。建议与血清型、病例背景和采样时间做组合描述。`,
    });
  }
  if (topSource && topSource[1] >= 2) {
    questions.push({
      tone: "is-neutral",
      title: `${topSource[0]} 来源样本是否值得单独成组？`,
      body: `${topSource[0]} 来源共有 ${topSource[1]} 条样本${topYear ? `，${topYear[0]} 年样本最多` : ""}。可作为来源分层或病例场景讨论入口。`,
    });
  }
  if (missingRequired || analyzed < records.length) {
    questions.push({
      tone: "is-warning",
      title: "哪些样本会拖慢科研整理？",
      body: `${missingRequired} 条样本缺关键主档，${records.length - analyzed} 条尚未完成 FASTA 分析。建议先补这些缺口，再做正式队列结论。`,
    });
  }
  if (!questions.length) {
    questions.push({
      tone: "is-success",
      title: "当前队列适合进入结果整理",
      body: "样本主档和分析回填较完整。建议围绕分型构成、耐药/毒力谱和来源时间分层组织结果部分。",
    });
  }
  return questions.slice(0, 5);
}

function renderCohortQcPanel(records) {
  const issues = buildCohortQcIssues(records);
  state.currentQcIssues = issues;
  const totalIssueSamples = unique(issues.flatMap((issue) => issue.sampleKeys)).length;
  const highCount = issues.filter((issue) => issue.tone === "is-danger").length;
  return `
    <article class="database-result-chart-card database-result-chart-card-wide database-cohort-qc-panel">
      <div class="database-result-chart-head">
        <div>
          <h4>队列质控清单</h4>
          <p>优先处理会影响队列解释、结果表和投稿复核的问题。点击“定位样本”会回到样本列表并勾选对应记录。</p>
        </div>
        <div class="database-cohort-qc-summary">
          <strong>${totalIssueSamples}</strong>
          <span>需关注样本</span>
          <b>${highCount} 项高优先级</b>
        </div>
      </div>
      <div class="database-cohort-qc-grid">
        ${issues.length ? issues.map(renderCohortQcIssueCard).join("") : `
          <article class="database-cohort-qc-empty">
            <strong>当前队列质控良好</strong>
            <p>未发现缺关键日期、分型、FASTA 或分析回填等明显问题，可以继续做队列对比和结果整理。</p>
          </article>
        `}
      </div>
    </article>
  `;
}

function renderCohortQcIssueCard(issue) {
  return `
    <article class="database-cohort-qc-card ${escapeAttr(issue.tone)}">
      <div class="database-cohort-qc-card-head">
        <span>${escapeHtml(issue.priority)}</span>
        <strong>${escapeHtml(issue.title)}</strong>
      </div>
      <p>${escapeHtml(issue.body)}</p>
      <div class="database-cohort-qc-samples">
        ${issue.samples.slice(0, 5).map((sample) => `<span title="${escapeAttr(sample)}">${escapeHtml(sample)}</span>`).join("")}
        ${issue.samples.length > 5 ? `<span>+${issue.samples.length - 5}</span>` : ""}
      </div>
      <button class="database-action-button database-action-button-subtle" type="button" data-qc-issue-focus="${escapeAttr(issue.key)}">定位样本</button>
    </article>
  `;
}

function buildCohortQcIssues(records) {
  if (!records.length) return [];
  const issues = [];
  const addIssue = (key, title, body, issueRecords, tone = "is-warning", priority = "建议处理") => {
    if (!issueRecords.length) return;
    issues.push({
      key,
      title,
      body,
      tone,
      priority,
      sampleKeys: issueRecords.map((record) => record.sample_key).filter(Boolean),
      samples: issueRecords.map((record) => record.sample_name || record.genome_id || record.sample_key || "-"),
      count: issueRecords.length,
    });
  };
  addIssue(
    "missing_required",
    "缺关键主档字段",
    `${records.filter((record) => record.metadata_completion_status === "missing_required").length} 条样本缺关键字段，会影响队列纳入标准和结果表完整性。`,
    records.filter((record) => record.metadata_completion_status === "missing_required"),
    "is-danger",
    "优先处理",
  );
  addIssue(
    "analysis_pending",
    "尚未完成 FASTA 分析",
    "这些样本缺少统一分析回填，分型、耐药、毒力和证据链判断都不够稳。",
    records.filter((record) => !hasFastaAnalysis(record)),
    "is-danger",
    "优先处理",
  );
  addIssue(
    "missing_fasta",
    "缺少 final.fasta 路径",
    "没有 FASTA 路径的样本难以复跑分析，也不适合直接交给合作方复核。",
    records.filter((record) => !String(record.final_fasta_path || "").trim()),
    "is-danger",
    "优先处理",
  );
  addIssue(
    "missing_date",
    "缺采样日期",
    "缺日期会削弱时间趋势、聚集性判断和论文结果部分的描述可信度。",
    records.filter((record) => !String(record.collection_date || "").trim()),
    "is-warning",
    "建议补齐",
  );
  addIssue(
    "missing_typing",
    "缺 ST 或血清型",
    "分型信息不完整会影响队列分层、疫苗相关讨论和流行病学解释。",
    records.filter((record) => !normalizeTypingLabel(record.mlst_st, "") || !normalizeTypingLabel(record.serotype_result, "")),
    "is-warning",
    "建议补齐",
  );
  addIssue(
    "missing_source",
    "缺样本来源",
    "来源缺失会影响临床场景分层，尤其不利于血液、脑脊液、呼吸道等来源对比。",
    records.filter((record) => !String(record.sample_source || "").trim()),
    "is-warning",
    "建议补齐",
  );
  duplicateSampleGroups(records).forEach((group, index) => {
    addIssue(
      `duplicate_${index}`,
      `疑似重复样本：${group.label}`,
      "样本名称、Genome ID 或 FASTA 路径重复，建议确认是否为重复导入或同一样本的不同版本。",
      group.records,
      "is-info",
      "需要复核",
    );
  });
  return issues.sort((a, b) => qcToneRank(a.tone) - qcToneRank(b.tone) || b.count - a.count).slice(0, 8);
}

function duplicateSampleGroups(records) {
  const groups = new Map();
  records.forEach((record) => {
    [
      record.sample_name && `样本名 ${record.sample_name}`,
      record.genome_id && `Genome ID ${record.genome_id}`,
      record.final_fasta_path && `FASTA ${record.final_fasta_path}`,
    ].filter(Boolean).forEach((label) => {
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(record);
    });
  });
  return Array.from(groups.entries())
    .filter(([, items]) => items.length > 1)
    .map(([label, items]) => ({ label, records: items }))
    .slice(0, 3);
}

function qcToneRank(tone) {
  return tone === "is-danger" ? 0 : tone === "is-warning" ? 1 : 2;
}

function focusCohortQcIssue(issueKey) {
  const issue = (state.currentQcIssues || []).find((item) => item.key === issueKey);
  if (!issue) return;
  state.selectedSampleKeys = new Set(issue.sampleKeys || []);
  state.selectedAllMatching = false;
  activateDatabaseSection("database-samples-panel");
  $$(".database-sample-view-tab").forEach((item) => item.classList.toggle("active", item.dataset.databaseSampleView === "business"));
  $$(".database-sample-view-panel").forEach((item) => item.classList.toggle("active", item.id === "database-sample-view-business"));
  renderRecords();
  renderOperationResult("已定位质控样本", `已勾选“${issue.title}”相关的 ${issue.sampleKeys.length} 条样本。`);
}

function renderResearchComparePanel(records) {
  const config = researchCompareConfig(state.researchCompareMode);
  const rows = buildResearchCompareRows(records, config);
  const signalRows = rows.filter((row) => row.candidateSignal).slice(0, 3);
  const sampleCount = records.length;
  return `
    <article class="database-result-chart-card database-result-chart-card-wide database-research-compare-panel">
      <div class="database-result-chart-head database-research-compare-head">
        <div>
          <h4>科研队列对比</h4>
          <p>把当前筛选范围按 ${escapeHtml(config.label)} 分组，快速找出论文结果部分值得追踪的耐药、毒力和分型差异。</p>
        </div>
        ${renderResearchCompareModeSwitch()}
      </div>
      ${sampleCount ? `
        <div class="database-research-signal-list">
          ${signalRows.map((row) => `
            <article>
              <span>${escapeHtml(config.label)}</span>
              <strong>${escapeHtml(row.group)}</strong>
              <p>${escapeHtml(row.candidateSignal)}</p>
            </article>
          `).join("") || `
            <article class="is-muted">
              <span>当前判断</span>
              <strong>暂无突出信号</strong>
              <p>当前范围未出现明显优势分组，建议调整筛选条件或补齐分析结果后再比较。</p>
            </article>
          `}
        </div>
        <div class="database-research-table-wrap">
          <table class="database-research-compare-table">
            <thead>
              <tr>
                <th>${escapeHtml(config.label)}</th>
                <th>样本数</th>
                <th>占比</th>
                <th>耐药基因 Top</th>
                <th>毒力基因 Top</th>
                <th>耐药突变 Top</th>
              </tr>
            </thead>
            <tbody>
              ${rows.slice(0, 10).map((row) => `
                <tr>
                  <td><strong>${escapeHtml(row.group)}</strong></td>
                  <td>${row.sampleCount}</td>
                  <td>${escapeHtml(row.percent)}</td>
                  <td>${renderResearchCompareTags(row.resistanceTop)}</td>
                  <td>${renderResearchCompareTags(row.virulenceTop)}</td>
                  <td>${renderResearchCompareTags(row.mutationTop)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `<p class="database-result-empty">暂无样本。导入或调整筛选后可生成科研队列对比。</p>`}
    </article>
  `;
}

function researchCompareConfig(mode) {
  const configs = {
    mlst: { key: "mlst", label: "MLST ST", picker: (record) => normalizeTypingLabel(record.mlst_st, "未分型") },
    serotype: { key: "serotype", label: "血清型", picker: (record) => normalizeTypingLabel(record.serotype_result, "未判定") },
    source: { key: "source", label: "样本来源", picker: (record) => record.sample_source || "未填写" },
    year: { key: "year", label: "采样年份", picker: (record) => sampleCollectionYear(record.collection_date) },
  };
  return configs[mode] || configs.mlst;
}

function buildResearchCompareRows(records, config) {
  const groups = unique(records.map(config.picker).filter(Boolean));
  return groups.map((group) => {
    const inGroup = records.filter((record) => config.picker(record) === group);
    const resistanceTop = researchTopItemsForRecords(inGroup, "resistance", 4);
    const virulenceTop = researchTopItemsForRecords(inGroup, "virulence", 4);
    const mutationTop = researchTopMutationsForRecords(inGroup, 4);
    return {
      group,
      sampleCount: inGroup.length,
      percent: records.length ? `${((inGroup.length / records.length) * 100).toFixed(1)}%` : "0.0%",
      resistanceTop,
      virulenceTop,
      mutationTop,
      candidateSignal: researchCandidateSignal(group, inGroup, records, resistanceTop, virulenceTop, mutationTop),
    };
  }).sort((a, b) => b.sampleCount - a.sampleCount || a.group.localeCompare(b.group, "zh-CN", { numeric: true }));
}

function renderResearchCompareModeSwitch() {
  const modes = [
    ["mlst", "MLST"],
    ["serotype", "血清型"],
    ["source", "来源"],
    ["year", "年份"],
  ];
  return `
    <div class="database-research-mode-switch" role="tablist" aria-label="科研队列分组方式">
      ${modes.map(([mode, label]) => `<button class="${state.researchCompareMode === mode ? "active" : ""}" type="button" data-research-compare-mode="${escapeAttr(mode)}">${escapeHtml(label)}</button>`).join("")}
    </div>
  `;
}

function renderResearchCompareTags(items) {
  if (!items.length) return `<span class="database-research-empty-tag">暂无</span>`;
  return `
    <div class="database-research-tag-list">
      ${items.map((item) => `<span title="${escapeAttr(item)}">${escapeHtml(item)}</span>`).join("")}
    </div>
  `;
}

function buildSurveillanceAlerts(records, missingRequired, resistanceGenes, virulenceGenes) {
  if (!records.length) {
    return [{ tone: "neutral", title: "暂无样本", body: "导入样本后再生成分型、耐药和主档完整性判断。" }];
  }
  const alerts = [];
  const stCounts = countValues(records.map((item) => normalizeTypingLabel(item.mlst_st, "")).filter(Boolean));
  const topSt = Object.entries(stCounts).sort((a, b) => b[1] - a[1])[0];
  if (topSt && topSt[1] >= Math.max(3, Math.ceil(records.length * 0.28))) {
    alerts.push({ tone: "warning", title: "分型集中", body: `${topSt[0]} 出现 ${topSt[1]} 次，建议按科室/时间复核是否存在聚集。` });
  }
  if (missingRequired) {
    alerts.push({ tone: "danger", title: "主档缺项", body: `${missingRequired} 条样本缺关键字段，统计和发布前应优先补齐。` });
  }
  if (resistanceGenes.length) {
    alerts.push({ tone: "info", title: "耐药关注", body: `高频耐药基因：${resistanceGenes.slice(0, 3).join("、")}。` });
  }
  if (!alerts.length && virulenceGenes.length) {
    alerts.push({ tone: "info", title: "毒力谱可追踪", body: `当前高频毒力基因：${virulenceGenes.slice(0, 3).join("、")}。` });
  }
  if (!alerts.length) {
    alerts.push({ tone: "success", title: "当前范围稳定", body: "未见明显分型集中或关键主档缺项。" });
  }
  return alerts.slice(0, 3);
}

function renderSurveillanceAlertStrip(alerts) {
  return `
    <section class="surveillance-alert-strip" aria-label="监测提示">
      ${alerts.map((item) => `
        <article class="surveillance-alert-card is-${escapeAttr(item.tone)}">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.body)}</span>
        </article>
      `).join("")}
    </section>
  `;
}

function countValues(values) {
  return values.reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}

function renderStackedTypingChart(title, records, picker, note) {
  const groups = unique(records.map((item) => getRecordMeta(item, "ward_department") || item.sample_source || "未填写")).sort();
  const categories = unique(records.map(picker).filter(Boolean)).sort((a, b) => a.localeCompare(b, "zh-CN", { numeric: true })).slice(0, 12);
  const colors = chartPalette(categories.length);
  const rows = groups.map((group) => {
    const inGroup = records.filter((item) => (getRecordMeta(item, "ward_department") || item.sample_source || "未填写") === group);
    const counts = categories.map((category) => inGroup.filter((item) => picker(item) === category).length);
    return { group, total: inGroup.length, counts };
  }).filter((row) => row.total > 0);
  return `
    <article class="database-result-chart-card">
      <div class="database-result-chart-head">
        <div>
          <h4>${escapeHtml(title)}</h4>
          <p>${escapeHtml(note)}</p>
        </div>
      </div>
      <div class="database-stacked-chart">
        ${rows.map((row) => renderStackedTypingRow(row, categories, colors)).join("") || `<p class="database-result-empty">暂无可统计分型。</p>`}
      </div>
      ${renderChartLegend(categories, colors)}
    </article>
  `;
}

function renderStackedTypingRow(row, categories, colors) {
  let offset = 0;
  const segments = row.counts.map((count, index) => {
    const width = row.total ? (count / row.total) * 100 : 0;
    const style = `left:${offset}%;width:${width}%;background:${colors[index]}`;
    offset += width;
    return count > 0 ? `<span style="${style}" title="${escapeAttr(categories[index])}: ${count}"></span>` : "";
  }).join("");
  return `
    <div class="database-stacked-row">
      <div class="database-stacked-label"><strong>${escapeHtml(row.group)}</strong><span>${row.total} 样本</span></div>
      <div class="database-stacked-track">${segments}</div>
    </div>
  `;
}

function renderGeneHeatmap(title, records, genes, field, options = {}) {
  const groupMode = state.heatmapGroupMode || "sample";
  const parser = options.parser || parseGeneList;
  const itemLabel = options.itemLabel || "基因";
  const rows = buildGeneHeatmapRows(records, genes, field, groupMode, parser);
  const modeLabel = heatmapGroupModeLabel(groupMode);
  return `
    <article class="database-result-chart-card database-result-chart-card-wide">
      <div class="database-result-chart-head">
        <div>
          <h4>${escapeHtml(title)}</h4>
      <p>列为当前范围内出现频次最高的 ${genes.length || 0} 个${escapeHtml(itemLabel)}；颜色越深表示${escapeHtml(modeLabel)}中的检出比例越高。</p>
        </div>
        ${renderHeatmapModeSwitch()}
      </div>
      <div class="database-heatmap-scroll">
        <div class="database-heatmap" style="grid-template-columns: minmax(180px, 1.4fr) repeat(${Math.max(genes.length, 1)}, minmax(58px, 1fr));">
          <div class="database-heatmap-corner">${escapeHtml(modeLabel)}</div>
          ${genes.map((gene) => `<div class="database-heatmap-gene" title="${escapeAttr(gene)}">${escapeHtml(gene)}</div>`).join("")}
          ${rows.map((row) => renderGeneHeatmapRow(row, genes)).join("") || `<div class="database-result-empty">暂无样本。</div>`}
        </div>
      </div>
    </article>
  `;
}

function renderGeneHeatmapRow(row, genes) {
  return `
    <div class="database-heatmap-sample" title="${escapeAttr(row.label)}">${escapeHtml(row.label)}${row.count > 1 ? `<span>${row.count}</span>` : ""}</div>
    ${genes.map((gene) => {
      const value = Number(row.values?.[gene] || 0);
      const level = heatmapLevel(value);
      const label = value > 0 ? `${Math.round(value * 100)}%` : "未检出";
      return `<div class="database-heatmap-cell heat-${level}" title="${escapeAttr(`${row.label} · ${gene} · ${label}`)}"><span>${value > 0 ? Math.round(value * 100) : ""}</span></div>`;
    }).join("")}
  `;
}

function buildGeneHeatmapRows(records, genes, field, groupMode, parser = parseGeneList) {
  if (groupMode === "sample") {
    return records
      .slice()
      .sort((a, b) => String(a.sample_name || "").localeCompare(String(b.sample_name || ""), "zh-CN", { numeric: true }))
      .map((record) => {
        const geneSet = new Set(parser(record[field]));
        return {
          label: record.sample_name || "-",
          count: 1,
          values: Object.fromEntries(genes.map((gene) => [gene, geneSet.has(gene) ? 1 : 0])),
        };
      });
  }
  const groups = new Map();
  records.forEach((record) => {
    const label = heatmapGroupValue(record, groupMode);
    if (!groups.has(label)) groups.set(label, { label, count: 0, geneCounts: new Map() });
    const group = groups.get(label);
    group.count += 1;
    parser(record[field]).forEach((gene) => group.geneCounts.set(gene, (group.geneCounts.get(gene) || 0) + 1));
  });
  return Array.from(groups.values())
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "zh-CN", { numeric: true }))
    .map((group) => ({
      label: group.label,
      count: group.count,
      values: Object.fromEntries(genes.map((gene) => [gene, group.count ? (group.geneCounts.get(gene) || 0) / group.count : 0])),
    }));
}

function heatmapLevel(value) {
  if (value >= 0.95) return 5;
  if (value >= 0.7) return 4;
  if (value >= 0.45) return 3;
  if (value >= 0.2) return 2;
  if (value > 0) return 1;
  return 0;
}

function renderHeatmapModeSwitch() {
  const modes = [
    ["sample", "样本"],
    ["ward", "科室"],
    ["serotype", "血清型"],
    ["mlst", "MLST"],
    ["cluster", "聚集性"],
  ];
  return `
    <div class="database-heatmap-mode-switch" role="tablist" aria-label="热图分组方式">
      ${modes.map(([mode, label]) => `<button class="${state.heatmapGroupMode === mode ? "active" : ""}" type="button" data-heatmap-group-mode="${escapeAttr(mode)}">${escapeHtml(label)}</button>`).join("")}
    </div>
  `;
}

function heatmapGroupValue(record, groupMode) {
  if (groupMode === "ward") return getRecordMeta(record, "ward_department") || "未填写科室";
  if (groupMode === "serotype") return normalizeTypingLabel(record.serotype_result, "未判定血清型");
  if (groupMode === "mlst") return normalizeTypingLabel(record.mlst_st, "未分型");
  if (groupMode === "cluster") return getRecordMeta(record, "cluster_status") || "未填写聚集性";
  return record.sample_name || "-";
}

function heatmapGroupModeLabel(groupMode) {
  return ({ sample: "样本", ward: "科室/病区", serotype: "血清型", mlst: "MLST 分型", cluster: "聚集性状态" }[groupMode] || "样本");
}

function renderChartLegend(categories, colors) {
  return `
    <div class="database-result-legend">
      ${categories.map((category, index) => `<span><i style="background:${colors[index]}"></i>${escapeHtml(category)}</span>`).join("") || `<span>暂无图例</span>`}
    </div>
  `;
}

function topGenes(records, field, limit, parser = parseGeneList) {
  const counts = new Map();
  records.forEach((record) => {
    parser(record[field]).forEach((gene) => counts.set(gene, (counts.get(gene) || 0) + 1));
  });
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))
    .slice(0, limit)
    .map(([gene]) => gene);
}

function parseGeneList(value) {
  return unique(
    String(value || "")
      .replace(/等\s*\d+\s*项/g, "")
      .split(/[、,，;；\s]+/)
      .map((item) => item.trim())
      .filter((item) => item && !/^\d+$/.test(item) && item !== "-")
  );
}

function parseAmrMutationList(value) {
  return unique(
    String(value || "")
      .replace(/等\s*\d+\s*项/g, "")
      .split(/[、,，;；]+/)
      .map((item) => item.replace(/（.*$/, "").trim())
      .filter((item) => item && item !== "-" && !/^\d+$/.test(item))
  );
}

function normalizeTypingLabel(value, fallback) {
  const text = String(value || "").trim();
  if (!text || text === "-") return fallback;
  return text.toUpperCase().startsWith("ST") || /^\d+$/.test(text) ? `ST${text.replace(/^ST/i, "")}` : text;
}

function getRecordMeta(record, key) {
  const item = parseArray(record.custom_metadata_json).find((entry) => entry?.key === key);
  const value = item?.value;
  if (value && typeof value === "object") return locationToText(value);
  return String(value || "").trim();
}

function chartPalette(count) {
  const palette = ["#3f6fa6", "#699d7c", "#c98f4a", "#8b6fb4", "#4d9aa6", "#bf6f73", "#6f8198", "#b5a04c", "#5677c8", "#8b9958", "#c07aa3", "#5d8a72"];
  return Array.from({ length: count }, (_, index) => palette[index % palette.length]);
}

function renderReport() {
  const records = state.records || [];
  const summary = state.sampleSummary || {};
  const recent = records.slice(0, 6);
  $("#database-report-content").innerHTML = `
    <section class="database-report-summary">
      <div class="database-report-summary-main">
        <p class="database-report-kicker">Sample Database Brief</p>
        <h4>${state.scope === "main" ? "主数据库" : "个人数据库"}当前筛选共有 ${formatNumber(summary.total || 0)} 条样本</h4>
        <p>列表只加载当前页，统计摘要由后端按完整筛选条件生成。</p>
      </div>
    </section>
    <div class="database-report-grid">
      <article class="database-report-card">
        <h5>近期样本</h5>
        <ul class="database-report-list">
          ${recent.map((item) => `<li>${escapeHtml(item.sample_name || "-")} · ${escapeHtml(item.species_name || "-")}</li>`).join("") || "<li>暂无样本</li>"}
        </ul>
      </article>
      ${renderServerTopCard("ST Top", summary.st_top)}
      ${renderServerTopCard("血清型 Top", summary.serotype_top)}
    </div>
  `;
}

function renderKnowledge() {
  const target = $("#knowledge-base-content");
  if (!target) return;
  $("#knowledge-base-tab .knowledge-panel > .panel-head > .database-head-actions")?.remove();
  const knowledge = state.knowledge || {};
  const amr = knowledge.amr_sites || {};
  const loci = Array.isArray(knowledge.loci) ? knowledge.loci : [];
  const query = state.knowledgeSearch;
  const filtered = loci.filter((item) => {
    if (!query) return true;
    return [item.locus, item.safe_name, item.data_type, item.locus_type, item.status].join(" ").toLowerCase().includes(query);
  });
  const amrRows = state.amrSiteDraftRows.length ? state.amrSiteDraftRows : cloneAmrSiteRows(amr.rows || []);
  const amrItems = amrRows.map((row, index) => normalizeAmrSiteRow(row, index, amr));
  const amrFilterOptions = buildAmrFilterOptions(amrItems);
  const filteredAmrRows = filterAmrSiteRows(amrItems);
  const sortedAmrRows = sortAmrSiteRows(filteredAmrRows);
  const amrPageSize = Number(state.amrPageSize || 20);
  const amrTotalPages = Math.max(1, Math.ceil(sortedAmrRows.length / amrPageSize));
  const amrPage = Math.min(Math.max(1, Number(state.amrPage || 1)), amrTotalPages);
  state.amrPage = amrPage;
  const amrPageRows = sortedAmrRows.slice((amrPage - 1) * amrPageSize, amrPage * amrPageSize);
  const activeAmrFilters = buildAmrActiveFilters();
  const topLoci = Array.isArray(knowledge.top_loci) ? knowledge.top_loci.slice(0, 8) : [];
  const recentUpdates = Array.isArray(knowledge.recent_updates) ? knowledge.recent_updates : [];
  const totalAlleles = Number(knowledge.total_alleles || 0);
  const dnaLocusCount = loci.filter((item) => ["dna", "nucleotide", ""].includes(String(item.data_type || "").trim().toLowerCase())).length;
  const peptideLocusCount = loci.filter((item) => String(item.data_type || "").trim().toLowerCase() === "peptide").length;
  const blastDbCount = Number(knowledge.blast_db?.db_count || 0);
  const activeTab = state.activeKnowledgeTab === "amr" ? "amr" : "pubmlst";
  const editingAmrRule = amrRows.find((item) => item.rule_id === state.amrEditingRuleId) || null;
  const detailAmrRule = amrItems.find((item) => item.rule_id === state.amrDetailRuleId) || null;

  target.innerHTML = `
    <div class="knowledge-tabbar" role="tablist" aria-label="知识库类型">
      <button class="knowledge-tab ${activeTab === "pubmlst" ? "active" : ""}" type="button" data-knowledge-tab="pubmlst" role="tab" aria-selected="${activeTab === "pubmlst"}">
        <span>PubMLST allele</span>
        <strong>${formatNumber(Number(knowledge.locus_count || 0))}</strong>
      </button>
      <button class="knowledge-tab ${activeTab === "amr" ? "active" : ""}" type="button" data-knowledge-tab="amr" role="tab" aria-selected="${activeTab === "amr"}">
        <span>耐药突变位点</span>
        <strong>${formatNumber(Number(amr.site_count || 0))}</strong>
      </button>
    </div>

    ${activeTab === "pubmlst" ? `
    ${PubmlstOverview({
      knowledge,
      topLoci,
      recentUpdates,
      totalAlleles,
      dnaLocusCount,
      peptideLocusCount,
      blastDbCount,
    })}

    <section class="knowledge-table-section">
      <div class="database-toolbar knowledge-toolbar">
        <label class="queue-toolbar-field">
          <span>搜索 locus</span>
          <input id="knowledge-locus-search" type="search" value="${escapeAttr(state.knowledgeSearch)}" placeholder="NEIS、abcZ、rRNA、peptide">
        </label>
        <div class="database-table-statebar">
          <span class="queue-table-state-pill">显示 ${filtered.length} / ${loci.length}</span>
        </div>
      </div>
      <div class="database-table-shell knowledge-table-shell">
        <div class="database-table-frame">
          <table class="database-table knowledge-pubmlst-table">
            <colgroup>
              <col class="knowledge-pubmlst-col-locus">
              <col class="knowledge-pubmlst-col-type">
              <col class="knowledge-pubmlst-col-alleles">
              <col class="knowledge-pubmlst-col-length">
              <col class="knowledge-pubmlst-col-file">
              <col class="knowledge-pubmlst-col-status">
            </colgroup>
            <thead>
              <tr>
                <th>Locus</th>
                <th>类型</th>
                <th>Alleles</th>
                <th>长度</th>
                <th>本地文件</th>
                <th>状态</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.slice(0, 80).map(renderKnowledgeRow).join("") || `<tr class="database-empty-row"><td colspan="6"><div class="database-empty-state">没有匹配的 locus。</div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    </section>
    ` : `
    ${ResistanceSitePage({
      amr,
      rows: amrPageRows,
      allRows: amrItems,
      filteredRows: sortedAmrRows,
      page: amrPage,
      pageSize: amrPageSize,
      totalPages: amrTotalPages,
      filterOptions: amrFilterOptions,
      activeFilters: activeAmrFilters,
      editingRule: editingAmrRule,
      detailRule: detailAmrRule,
    })}
    `}
  `;
}

function PubmlstOverview({ knowledge, topLoci, recentUpdates, totalAlleles, dnaLocusCount, peptideLocusCount, blastDbCount }) {
  const topText = topLoci.length
    ? topLoci.map((item) => `${item.locus || item.safe_name || "-"} ${formatNumber(Number(item.allele_count || 0))}`).join(" · ")
    : "暂无 allele 统计";
  const recentText = recentUpdates.length
    ? recentUpdates.slice(0, 4).map((item) => `${item.locus || item.safe_name || "-"} ${item.previous_allele_count || 0}→${item.allele_count || 0}`).join(" · ")
    : "暂无新增更新记录";
  return `
    <section class="knowledge-amr-overview knowledge-pubmlst-overview" aria-label="PubMLST 资产概览">
      <div class="knowledge-amr-overview-head">
        <div>
          <strong>PubMLST 资产概览</strong>
          <span>Last sync ${escapeHtml(formatDateTime(knowledge.last_downloaded_at))} · ${escapeHtml(knowledge.authenticated ? "API Key" : "Public")}</span>
        </div>
        <div class="knowledge-pubmlst-actions">
          <button id="update-pubmlst-button" class="resistance-button resistance-button-primary" type="button" data-pubmlst-update>更新 PubMLST</button>
          <button class="resistance-button resistance-button-secondary" type="button" data-pubmlst-snapshot>保存当前版本</button>
          <button id="refresh-knowledge-button" class="resistance-button resistance-button-secondary" type="button" data-pubmlst-refresh>刷新状态</button>
        </div>
      </div>
      <div class="knowledge-amr-statline">
        <span>Loci <b>${escapeHtml(formatNumber(Number(knowledge.locus_count || 0)))}</b></span>
        <span>Alleles <b>${escapeHtml(formatNumber(totalAlleles))}</b></span>
        <span>FASTA <b>${escapeHtml(formatNumber(Number(knowledge.fasta_file_count || 0)))}</b></span>
        <span>DNA blastn <b>${escapeHtml(`${formatNumber(blastDbCount)}/${formatNumber(dnaLocusCount)}`)}</b></span>
        <span>Peptide <b>${escapeHtml(formatNumber(peptideLocusCount))}</b></span>
        <span>Updated <b>${escapeHtml(formatNumber(Number(knowledge.last_update?.updated_count || 0)))}</b></span>
      </div>
      <div class="knowledge-amr-contextline">
        <span>类型分布：${escapeHtml(`${formatNumber(dnaLocusCount)} DNA / ${formatNumber(peptideLocusCount)} peptide`)}</span>
        <span>状态：${escapeHtml(`${formatNumber(Number(knowledge.coding_locus_count || 0))} coding loci · ${formatNumber(Number(knowledge.variable_length_locus_count || 0))} length varies · ${formatNumber(Number(knowledge.metadata_file_count || 0))} meta JSON`)}</span>
        <span>Top locus：${escapeHtml(topText)}</span>
        <span>最近更新：${escapeHtml(recentText)}</span>
      </div>
      ${PubmlstVersionPanel(knowledge.versions || [])}
    </section>
  `;
}

function PubmlstVersionPanel(versions) {
  const rows = Array.isArray(versions) ? versions.slice(0, 6) : [];
  const collapsed = Boolean(state.pubmlstVersionsCollapsed);
  const pendingDeleteVersionId = String(state.pendingPubmlstDeleteVersionId || "");
  return `
    <section class="pubmlst-version-panel ${collapsed ? "is-collapsed" : ""}" aria-label="PubMLST 版本控制">
      <div class="pubmlst-version-head">
        <div>
          <strong>版本控制</strong>
          <span>${rows.length ? `最近 ${rows.length} 个快照` : "尚未保存 PubMLST 版本"}</span>
        </div>
        <button class="pubmlst-version-toggle" type="button" data-pubmlst-version-toggle aria-expanded="${!collapsed}" aria-controls="pubmlst-version-list">
          <span>${collapsed ? "展开版本" : "收起版本"}</span>
          <b aria-hidden="true">${collapsed ? "↓" : "↑"}</b>
        </button>
      </div>
      <div id="pubmlst-version-list" class="pubmlst-version-list" ${collapsed ? "hidden" : ""}>
        ${rows.map((item, index) => `
          <article class="pubmlst-version-card ${index === 0 ? "is-latest" : ""}">
            <div>
              <strong>${escapeHtml(item.version_label || item.version_id || "-")}</strong>
              <span>${escapeHtml([item.reason, item.operator, formatDateTime(item.created_at), item.folded_count ? `已折叠 ${item.folded_count} 个重复版本` : ""].filter(Boolean).join(" · "))}</span>
            </div>
            <div class="pubmlst-version-metrics">
              <span>Loci ${escapeHtml(formatNumber(Number(item.locus_count || 0)))}</span>
              <span>Alleles ${escapeHtml(formatNumber(Number(item.total_alleles || 0)))}</span>
              <span>变更 ${escapeHtml(formatNumber(Number(item.changed_file_count || 0)))}</span>
              ${Number(item.deleted_file_count || 0) ? `<span>删除 ${escapeHtml(formatNumber(Number(item.deleted_file_count || 0)))}</span>` : ""}
            </div>
            <div class="pubmlst-version-actions">
              <button class="resistance-button resistance-button-secondary" type="button" data-pubmlst-restore="${escapeAttr(item.version_id || "")}" ${index === 0 ? "disabled" : ""}>${index === 0 ? "当前最近" : "回退到此版本"}</button>
              ${item.folded_count ? `<button class="resistance-button resistance-button-secondary" type="button" data-pubmlst-delete-folded="${escapeAttr((item.folded_versions || []).map((version) => version.version_id).filter(Boolean).join("|"))}">删除折叠项</button>` : ""}
              ${pendingDeleteVersionId === String(item.version_id || "")
                ? `<button class="resistance-button resistance-button-danger" type="button" data-pubmlst-delete-confirm="${escapeAttr(item.version_id || "")}">确认删除</button>
                   <button class="resistance-button resistance-button-secondary" type="button" data-pubmlst-delete-cancel="${escapeAttr(item.version_id || "")}">取消</button>`
                : `<button class="resistance-button resistance-button-secondary" type="button" data-pubmlst-delete="${escapeAttr(item.version_id || "")}">删除</button>`}
            </div>
          </article>
        `).join("") || `<article class="pubmlst-version-empty">点击“保存当前版本”先建立基线；之后每次 PubMLST 更新完成都会自动生成快照。</article>`}
      </div>
    </section>
  `;
}

function ResistanceSitePage({ amr, rows, allRows, filteredRows, page, pageSize, totalPages, filterOptions, activeFilters, editingRule, detailRule }) {
  return `
    <section class="resistance-site-page">
      ${PageHeader(amr)}
      ${SearchFilterPanel(filterOptions)}
      ${ActiveFilterTags(activeFilters, filteredRows.length, allRows.length)}
      ${ResistanceSiteTable(rows)}
      ${TablePagination({ page, pageSize, totalPages, totalRows: filteredRows.length })}
      ${editingRule ? EditSiteModal(editingRule) : ""}
      ${detailRule ? SiteDetailDrawer(detailRule) : ""}
      ${state.amrImportOpen ? ImportModal() : ""}
    </section>
  `;
}

function PageHeader(amr) {
  return `
    <div class="resistance-page-header">
      <div>
        <h3>耐药位点知识库</h3>
        <p>维护基因突变、关联药物、耐药解释、证据等级及文献来源，用于自动化耐药结果判读。</p>
      </div>
      <div class="resistance-page-actions">
        <button class="resistance-button resistance-button-primary" type="button" data-amr-rule-add>新增位点</button>
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-open>批量导入</button>
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-export>导出数据</button>
      </div>
    </div>
  `;
}

function SearchFilterPanel(options) {
  return `
    <section class="resistance-filter-panel" aria-label="耐药位点筛选">
      <div class="resistance-search-row">
        <label class="resistance-search-field">
          <span>全局搜索</span>
          <input id="knowledge-amr-search" type="search" value="${escapeAttr(state.amrKnowledgeSearch)}" placeholder="搜索基因、突变位点、药物、证据等级、PMID/DOI，例如 penA / A510V / ceftriaxone / strong">
        </label>
        <button class="resistance-button resistance-button-primary" type="button" data-amr-search-submit>搜索</button>
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-reset-filters>重置</button>
      </div>
      <div class="resistance-filter-grid">
        ${renderAmrFilterSelect("gene", "基因", options.genes)}
        ${renderAmrFilterSelect("drug", "药物", options.drugs)}
        ${renderAmrFilterSelect("drugClass", "药物类别", options.drugClasses)}
        ${renderAmrFilterSelect("evidence", "证据等级", ["strong", "moderate", "limited", "uncertain", "candidate"])}
        ${renderAmrFilterSelect("interpretation", "解释类型", options.interpretations.length ? options.interpretations : ["reduced_susceptibility", "resistant", "susceptible", "unknown"])}
        ${renderAmrFilterSelect("sourceType", "来源类型", ["PubMed", "PMC", "DOI", "Guideline", "Internal"])}
      </div>
    </section>
  `;
}

function renderAmrFilterSelect(key, label, options) {
  return `
    <label class="resistance-filter-field">
      <span>${escapeHtml(label)}</span>
      <select data-amr-filter="${escapeAttr(key)}">
        <option value="">全部</option>
        ${(options || []).filter(Boolean).map((option) => `<option value="${escapeAttr(option)}" ${state.amrFilters[key] === option ? "selected" : ""}>${escapeHtml(displayFilterOption(key, option))}</option>`).join("")}
      </select>
    </label>
  `;
}

function ActiveFilterTags(activeFilters, visibleCount, totalCount) {
  return `
    <div class="resistance-active-filters">
      <span>当前显示 <strong>${formatNumber(visibleCount)}</strong> / ${formatNumber(totalCount)} 条记录</span>
      <div>
        ${activeFilters.map((filter) => `<button type="button" data-amr-filter-clear="${escapeAttr(filter.key)}">${escapeHtml(filter.label)}: ${escapeHtml(filter.value)} ×</button>`).join("")}
      </div>
    </div>
  `;
}

function ResistanceSiteTable(rows) {
  return `
    <div class="resistance-table-shell">
      <div class="resistance-table-scroll">
        <table class="resistance-site-table">
          <thead>
            <tr>
              ${renderAmrSortableTh("gene", "基因 / 位点")}
              ${renderAmrSortableTh("drug", "药物")}
              <th>药物类别</th>
              <th>解释</th>
              ${renderAmrSortableTh("evidence", "证据等级")}
              <th>来源</th>
              ${renderAmrSortableTh("updated", "更新时间")}
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(renderAmrKnowledgeRow).join("") || `<tr><td colspan="8"><div class="database-empty-state">没有匹配的耐药突变位点。</div></td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderAmrSortableTh(key, label) {
  const active = state.amrSortKey === key;
  const mark = active ? (state.amrSortDirection === "asc" ? "↑" : "↓") : "";
  return `<th><button class="resistance-sort-button ${active ? "is-active" : ""}" type="button" data-amr-sort="${escapeAttr(key)}">${escapeHtml(label)} <span>${escapeHtml(mark)}</span></button></th>`;
}

function EvidenceBadge(value) {
  const normalized = normalizeEvidence(value);
  const label = ({ strong: "Strong", moderate: "Moderate", limited: "Limited", uncertain: "Uncertain", candidate: "Candidate" }[normalized] || titleCase(normalized || "unknown"));
  return `<span class="resistance-evidence-badge is-${escapeAttr(normalized || "uncertain")}">${escapeHtml(label)}</span>`;
}

function SourceLink(item) {
  const source = item.sourceInfo || parseSourceInfo(item.source);
  const sources = Array.isArray(source.sources) && source.sources.length ? source.sources : [source];
  return sources.map((entry) => {
    const label = [entry.type, entry.id].filter(Boolean).join(": ") || entry.type || "Internal";
    if (!entry.url || !/^https?:\/\//i.test(entry.url)) return `<span class="resistance-source-link is-plain">${escapeHtml(label)}</span>`;
    return `<a class="resistance-source-link" href="${escapeAttr(entry.url)}" target="_blank" rel="noopener" title="${escapeAttr(entry.url)}"><span>${escapeHtml(label)}</span><span aria-hidden="true">↗</span></a>`;
  }).join("");
}

function TablePagination({ page, pageSize, totalPages, totalRows }) {
  const start = totalRows ? (page - 1) * pageSize + 1 : 0;
  const end = Math.min(totalRows, page * pageSize);
  return `
    <div class="resistance-pagination">
      <span>显示第 ${formatNumber(start)}-${formatNumber(end)} 条，共 ${formatNumber(totalRows)} 条</span>
      <label>每页
        <select id="amr-page-size">
          ${[10, 20, 50, 100].map((size) => `<option value="${size}" ${Number(pageSize) === size ? "selected" : ""}>${size}</option>`).join("")}
        </select>
      </label>
      <div class="resistance-page-controls">
        <button type="button" data-amr-page="${page - 1}" ${page <= 1 ? "disabled" : ""}>上一页</button>
        <span>${formatNumber(page)} / ${formatNumber(totalPages)}</span>
        <button type="button" data-amr-page="${page + 1}" ${page >= totalPages ? "disabled" : ""}>下一页</button>
      </div>
    </div>
  `;
}

function SiteDetailDrawer(item) {
  return `
    <aside class="site-detail-drawer" role="dialog" aria-modal="true" aria-label="耐药位点详情">
      <div class="site-detail-backdrop" data-amr-detail-close></div>
      <div class="site-detail-panel">
        <div class="site-detail-head">
          <div>
            <span>耐药位点详情</span>
            <h3>${escapeHtml(item.gene || "-")} ${escapeHtml(item.mutation || "-")}</h3>
          </div>
          <button type="button" data-amr-detail-close>关闭</button>
        </div>
        ${renderDetailSection("基础信息", [
          ["Gene", item.gene],
          ["Mutation", item.mutation],
          ["Drug", item.drugDisplayName],
          ["Drug class", item.drugClassDisplay],
          ["Interpretation", item.interpretationLabel],
          ["Evidence", titleCase(item.evidence)],
        ])}
        ${renderDetailSection("文献证据", [
          ["Source type", item.sourceInfo.type],
          ["PMID / PMC / DOI", item.sourceInfo.id],
          ["URL", item.sourceInfo.url],
          ["Evidence summary", item.evidenceSummary],
          ["Citation text", item.source],
        ])}
        ${renderDetailSection("数据库信息", [
          ["Created by", item.createdBy],
          ["Created time", item.createdAt],
          ["Updated time", item.updatedDisplay],
          ["Version", item.version],
          ["Review status", item.reviewStatus],
        ])}
        <div class="site-detail-actions">
          <button class="resistance-button resistance-button-primary" type="button" data-amr-detail-edit="${escapeAttr(item.rule_id)}">编辑</button>
          <button class="resistance-button resistance-button-secondary" type="button" data-amr-rule-copy="${escapeAttr(item.rule_id)}">复制</button>
          <button class="resistance-button resistance-button-secondary" type="button" data-amr-detail-close>关闭</button>
        </div>
      </div>
    </aside>
  `;
}

function renderDetailSection(title, rows) {
  return `
    <section class="site-detail-section">
      <h4>${escapeHtml(title)}</h4>
      <dl>
        ${rows.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value || "-")}</dd></div>`).join("")}
      </dl>
    </section>
  `;
}

function EditSiteModal(row) {
  const ruleId = row.rule_id || "";
  const suggestions = buildAmrEditorSuggestions(state.amrSiteDraftRows);
  const listIds = {
    gene: `amr-editor-gene-options-${ruleId || "new"}`,
    drug: `amr-editor-drug-options-${ruleId || "new"}`,
    drugClass: `amr-editor-drug-class-options-${ruleId || "new"}`,
    interpretation: `amr-editor-interpretation-options-${ruleId || "new"}`,
  };
  return `
    <div class="edit-site-modal" role="dialog" aria-modal="true" aria-label="编辑耐药位点">
      <div class="edit-site-backdrop" data-amr-rule-close></div>
      <form class="edit-site-panel" onsubmit="return false">
        <div class="edit-site-head">
          <div>
            <span>耐药位点管理</span>
            <h3>${row.gene ? "编辑位点" : "新增位点"}</h3>
          </div>
          <button type="button" data-amr-rule-close>关闭</button>
        </div>
        <div class="edit-site-grid">
          ${renderAmrEditorField(ruleId, "gene", "Gene *", row.gene, "penA", { listId: listIds.gene })}
          ${renderAmrEditorField(ruleId, "protein_change", "Mutation *", row.protein_change || row.nucleotide_change, "A510V")}
          ${renderAmrEditorField(ruleId, "drug", "Drug *", row.drug, "ceftriaxone_or_cefotaxime", { listId: listIds.drug })}
          ${renderAmrEditorField(ruleId, "drug_class", "Drug class *", row.drug_class, "beta_lactam", { listId: listIds.drugClass })}
          ${renderAmrEditorField(ruleId, "association", "Interpretation *", row.association, "reduced_susceptibility", { listId: listIds.interpretation })}
          <label>
            <span>Evidence level *</span>
            <select class="knowledge-rule-input" data-amr-rule-id="${escapeAttr(ruleId)}" data-amr-field="evidence_strength">
              ${["strong", "moderate", "limited", "uncertain", "candidate"].map((value) => `<option value="${value}" ${normalizeEvidence(row.evidence_strength) === value ? "selected" : ""}>${titleCase(value)}</option>`).join("")}
            </select>
          </label>
          ${renderAmrEditorField(ruleId, "source_type", "Source type", row.source_type || parseSourceInfo(row.source).type, "PubMed")}
          ${renderAmrEditorField(ruleId, "source_id", "PMID / DOI", row.source_id || parseSourceInfo(row.source).id, "12345678")}
          ${renderAmrEditorField(ruleId, "source", "URL *", row.source, "https://pubmed.ncbi.nlm.nih.gov/...")}
          <label class="edit-site-wide">
            <span>Evidence description</span>
            <textarea class="knowledge-rule-input" data-amr-rule-id="${escapeAttr(ruleId)}" data-amr-field="notes" rows="4" placeholder="证据摘要、适用条件或判读备注">${escapeHtml(row.notes || "")}</textarea>
          </label>
        </div>
        <div class="edit-site-actions">
          <button class="resistance-button resistance-button-danger" type="button" data-amr-rule-delete="${escapeAttr(ruleId)}">删除</button>
          <button class="resistance-button resistance-button-secondary" type="button" data-amr-rule-close>取消</button>
          <button class="resistance-button resistance-button-primary" type="button" data-amr-rule-save ${state.currentUser?.role === "admin" ? "" : "disabled"}>保存并更新版本</button>
        </div>
        ${renderDatalist(listIds.gene, suggestions.gene)}
        ${renderDatalist(listIds.drug, suggestions.drug)}
        ${renderDatalist(listIds.drugClass, suggestions.drugClass)}
        ${renderDatalist(listIds.interpretation, suggestions.interpretation)}
      </form>
    </div>
  `;
}

function ImportModal() {
  const result = state.amrImportResult;
  const completion = state.amrImportCompletion;
  const step = completion ? 3 : result ? 2 : 1;
  const canImport = Boolean(result?.summary?.importable && !result?.summary?.error);
  return `
    <div class="edit-site-modal" role="dialog" aria-modal="true" aria-label="批量导入耐药位点">
      <div class="edit-site-backdrop" data-amr-import-close></div>
      <div class="edit-site-panel import-site-panel">
        <div class="import-modal-head">
          <div>
            <span>批量导入</span>
            <h3>批量导入耐药位点</h3>
            <p>支持通过 CSV/TSV 文件或直接粘贴表格内容批量导入耐药位点记录。系统将根据 rule_id 或 gene + mutation + drug 判断更新或新增。</p>
          </div>
          <button class="import-modal-close" type="button" data-amr-import-close aria-label="关闭">关闭</button>
        </div>
        ${ImportStepBar(step)}
        <div class="import-modal-body">
          ${completion ? ImportResultPanel(completion) : `
            ${ImportModeSelector()}
            <div class="import-input-grid">
              ${FileUploadBox()}
              ${PasteTableInput()}
            </div>
            ${FieldMappingHelp()}
            ${result ? `
              ${ImportValidationSummary(result)}
              ${ImportPreviewTable(result)}
            ` : ""}
          `}
        </div>
        <div class="import-modal-actions">
          ${completion ? `
            <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-error-report ${completion.errorCount ? "" : "disabled"}>下载错误报告</button>
            <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-back>返回知识库列表</button>
          ` : `
            <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-close>取消</button>
            <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-template="csv">下载模板</button>
            <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-preview>解析预览</button>
            <button class="resistance-button resistance-button-secondary is-strong-secondary" type="button" data-amr-import-apply ${canImport ? "" : "disabled"}>导入到草稿</button>
            <button class="resistance-button resistance-button-primary" type="button" data-amr-import-save ${state.currentUser?.role === "admin" && canImport ? "" : "disabled"}>确认导入并保存版本</button>
          `}
        </div>
      </div>
    </div>
  `;
}

function ImportStepBar(activeStep) {
  const steps = ["选择数据", "解析预览", "确认导入"];
  return `
    <ol class="import-stepbar">
      ${steps.map((label, index) => {
        const step = index + 1;
        return `<li class="${step === activeStep ? "is-active" : step < activeStep ? "is-done" : ""}"><span>${step}</span><strong>${escapeHtml(label)}</strong></li>`;
      }).join("")}
    </ol>
  `;
}

function ImportModeSelector() {
  const options = [
    {
      value: "rule_id_upsert",
      title: "按 rule_id 更新/追加",
      body: "适用于已有规则编号的数据维护，rule_id 相同则更新，不存在则新增。",
    },
    {
      value: "natural_key_upsert",
      title: "按 gene + mutation + drug 更新/追加",
      body: "适用于无 rule_id 的数据表，系统根据基因、突变和药物组合判断是否为同一条记录。",
    },
  ];
  return `
    <section class="import-block">
      <div class="import-block-head">
        <h4>选择导入方式</h4>
        <span>${state.amrImportMode === "rule_id_upsert" ? "rule_id 优先匹配" : "组合键匹配"}</span>
      </div>
      <div class="import-mode-grid">
        ${options.map((option) => `
          <button class="import-mode-card ${state.amrImportMode === option.value ? "is-selected" : ""}" type="button" data-amr-import-mode="${escapeAttr(option.value)}">
            <strong>${escapeHtml(option.title)}</strong>
            <span>${escapeHtml(option.body)}</span>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function FileUploadBox() {
  const file = state.amrImportFile;
  return `
    <section class="import-block">
      <div class="import-block-head">
        <h4>CSV / TSV 文件</h4>
        <span>UTF-8 · 首行为字段名</span>
      </div>
      <label class="import-file-drop" data-amr-file-drop>
        <input id="amr-import-file" type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values">
        <strong>拖拽 CSV/TSV 文件到此处，或点击选择文件</strong>
        <span>支持 .csv、.tsv，建议 UTF-8 编码，首行需包含字段名。</span>
      </label>
      ${file ? `
        <div class="import-file-meta">
          <div>
            <strong>${escapeHtml(file.name)}</strong>
            <span>${escapeHtml(formatFileSize(file.size))} · ${escapeHtml(file.type || file.extension || "text/plain")}</span>
          </div>
          <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-remove-file>删除/重新选择</button>
        </div>
      ` : ""}
      <div class="import-template-actions">
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-template="csv">下载 CSV 模板</button>
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-template="tsv">下载 TSV 模板</button>
      </div>
    </section>
  `;
}

function PasteTableInput() {
  const placeholder = `可直接粘贴 Excel、CSV 或 TSV 内容，例如：

drug_class,drug,gene,nucleotide_change,protein_change,association,evidence_strength,source
beta_lactam,penicillin,penA,,A510V,reduced_susceptibility,strong,PMID:xxxxxxx`;
  return `
    <section class="import-block">
      <div class="import-block-head">
        <h4>粘贴表格内容</h4>
        <span>Excel / CSV / TSV</span>
      </div>
      <textarea id="amr-import-text" class="knowledge-rule-input import-paste-textarea" rows="8" placeholder="${escapeAttr(placeholder)}">${escapeHtml(state.amrImportText || "")}</textarea>
    </section>
  `;
}

function FieldMappingHelp() {
  const required = ["gene", "mutation / protein_change", "drug", "interpretation / association", "evidence / evidence_strength"];
  const recommended = ["drug_class", "nucleotide_change", "source / sourceUrl", "sourceType", "sourceId", "notes / evidenceSummary"];
  const rows = [
    ["gene", "gene"],
    ["mutation", "mutation / protein_change"],
    ["nucleotide_change", "nucleotide_change"],
    ["drug", "drug / drug_name"],
    ["drug_class", "drug_class / drugClass"],
    ["association", "association / interpretation"],
    ["evidence_strength", "evidence_strength / evidence"],
    ["source", "source / sourceUrl"],
    ["notes", "notes / evidenceSummary"],
  ];
  return `
    <section class="import-block import-field-help">
      <div class="import-block-head">
        <h4>字段说明与兼容别名</h4>
        <span>系统会自动识别常见字段名</span>
      </div>
      <div class="import-field-tags">
        <div><strong>必需字段</strong>${required.map((field) => `<span>${escapeHtml(field)}</span>`).join("")}</div>
        <div><strong>推荐字段</strong>${recommended.map((field) => `<span>${escapeHtml(field)}</span>`).join("")}</div>
      </div>
      <div class="import-field-table-wrap">
        <table class="import-field-table">
          <thead><tr><th>标准字段</th><th>兼容字段</th></tr></thead>
          <tbody>${rows.map(([standard, aliases]) => `<tr><td>${escapeHtml(standard)}</td><td>${escapeHtml(aliases)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </section>
  `;
}

function ImportValidationSummary(result) {
  const summary = result.summary || {};
  const cards = [
    ["总记录", summary.total || 0, "neutral"],
    ["可导入", summary.importable || 0, "success"],
    ["待更新", summary.update || 0, "warning"],
    ["待新增", summary.add || 0, "success"],
    ["错误", summary.error || 0, "danger"],
  ];
  return `
    <section class="import-block">
      <div class="import-block-head">
        <h4>解析预览与字段校验</h4>
        <span>${summary.error ? "存在错误，请修正后再导入" : "可进入确认导入"}</span>
      </div>
      <div class="import-summary-grid">
        ${cards.map(([label, value, tone]) => `<article class="import-summary-card is-${tone}"><span>${escapeHtml(label)}</span><strong>${formatNumber(value)}</strong></article>`).join("")}
      </div>
      <div class="import-validation-line">
        <span>字段缺失 ${formatNumber(summary.missing || 0)}</span>
        <span>格式错误 ${formatNumber(summary.invalid || 0)}</span>
        <span>重复记录 ${formatNumber(summary.duplicate || 0)}</span>
        <span>跳过 ${formatNumber(summary.skip || 0)}</span>
      </div>
    </section>
  `;
}

function ImportPreviewTable(result) {
  const rows = result.previewRows || [];
  return `
    <section class="import-block import-preview-block">
      <div class="import-block-head">
        <h4>预览表格</h4>
        <span>显示前 ${formatNumber(Math.min(rows.length, 80))} 条，共 ${formatNumber(rows.length)} 条</span>
      </div>
      <div class="import-preview-table-wrap">
        <table class="import-preview-table">
          <thead>
            <tr>
              <th>状态</th>
              <th>gene</th>
              <th>mutation</th>
              <th>drug</th>
              <th>drug_class</th>
              <th>interpretation</th>
              <th>evidence</th>
              <th>source</th>
              <th>错误原因</th>
            </tr>
          </thead>
          <tbody>
            ${rows.slice(0, 80).map((row) => `
              <tr class="is-${escapeAttr(row.status)}">
                <td><span class="import-status-pill is-${escapeAttr(row.status)}">${escapeHtml(importStatusLabel(row.status))}</span></td>
                <td>${escapeHtml(row.row.gene || "-")}</td>
                <td>${escapeHtml(row.row.protein_change || row.row.nucleotide_change || "-")}</td>
                <td>${escapeHtml(row.row.drug || "-")}</td>
                <td>${escapeHtml(row.row.drug_class || "-")}</td>
                <td>${escapeHtml(row.row.association || "-")}</td>
                <td>${escapeHtml(row.row.evidence_strength || "-")}</td>
                <td>${escapeHtml(row.row.source || row.row.source_id || "-")}</td>
                <td>${escapeHtml(row.errors.join("；") || "-")}</td>
              </tr>
            `).join("") || `<tr><td colspan="9"><div class="database-empty-state">暂无可预览记录。</div></td></tr>`}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function ImportResultPanel(result) {
  return `
    <section class="import-result-panel">
      <div class="import-result-mark">✓</div>
      <div>
        <span>导入完成</span>
        <h4>耐药位点知识库已更新</h4>
        <p>新增记录 ${formatNumber(result.added)} 条，更新记录 ${formatNumber(result.updated)} 条，跳过记录 ${formatNumber(result.skipped)} 条，错误记录 ${formatNumber(result.errorCount)} 条。</p>
      </div>
      <dl>
        <div><dt>新增记录</dt><dd>${formatNumber(result.added)}</dd></div>
        <div><dt>更新记录</dt><dd>${formatNumber(result.updated)}</dd></div>
        <div><dt>跳过记录</dt><dd>${formatNumber(result.skipped)}</dd></div>
        <div><dt>错误记录</dt><dd>${formatNumber(result.errorCount)}</dd></div>
        <div><dt>当前版本</dt><dd>${escapeHtml(result.versionLabel || versionLabelFromDate(new Date().toISOString()))}</dd></div>
      </dl>
      <div class="import-result-actions">
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-back>查看导入记录</button>
        <button class="resistance-button resistance-button-secondary" type="button" data-amr-import-error-report ${result.errorCount ? "" : "disabled"}>下载错误报告</button>
        <button class="resistance-button resistance-button-primary" type="button" data-amr-import-back>返回知识库列表</button>
      </div>
    </section>
  `;
}

function importStatusLabel(status) {
  return ({ add: "新增", update: "更新", skip: "跳过", error: "错误" }[status] || "新增");
}

function formatFileSize(bytes) {
  const value = Number(bytes || 0);
  if (!Number.isFinite(value) || value <= 0) return "0 B";
  if (value < 1024) return `${value} B`;
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${(value / 1024 / 1024).toFixed(1)} MB`;
}

function downloadAmrImportTemplate(format = "csv") {
  const delimiter = format === "tsv" ? "\t" : ",";
  const headers = ["rule_id", "drug_class", "drug", "gene", "nucleotide_change", "protein_change", "association", "evidence_strength", "source", "source_type", "source_id", "notes"];
  const sample = ["", "beta_lactam", "penicillin", "penA", "", "A510V", "reduced_susceptibility", "strong", "https://pubmed.ncbi.nlm.nih.gov/xxxxxxx/", "PubMed", "xxxxxxx", "证据摘要"];
  const content = [headers.join(delimiter), sample.map((cell) => String(cell).includes(delimiter) ? csvCell(cell) : cell).join(delimiter)].join("\n");
  downloadClientBlob(new Blob([content], { type: "text/plain;charset=utf-8" }), `amr_site_import_template.${format === "tsv" ? "tsv" : "csv"}`);
}

function downloadAmrImportErrorReport() {
  const result = state.amrImportResult;
  const rows = (result?.previewRows || []).filter((row) => row.errors?.length);
  if (!rows.length) {
    showToast("当前没有错误记录可下载");
    return;
  }
  const headers = ["line", "gene", "mutation", "drug", "drug_class", "interpretation", "evidence", "source", "error_reason"];
  const csv = [
    headers.join(","),
    ...rows.map((item) => headers.map((key) => csvCell({
      line: item.line,
      gene: item.row.gene,
      mutation: item.row.protein_change || item.row.nucleotide_change,
      drug: item.row.drug,
      drug_class: item.row.drug_class,
      interpretation: item.row.association,
      evidence: item.row.evidence_strength,
      source: item.row.source || item.row.source_id,
      error_reason: item.errors.join("；"),
    }[key])).join(",")),
  ].join("\n");
  downloadClientBlob(new Blob([csv], { type: "text/csv;charset=utf-8" }), `amr_import_errors_${compactDateStamp()}.csv`);
}

function renderKnowledgeMetric(label, value, note) {
  return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><p>${escapeHtml(note || "")}</p></article>`;
}

function renderKnowledgeBar(item, maxValue) {
  const count = Number(item.allele_count || 0);
  return renderKnowledgeCountBar(item.locus || item.safe_name || "-", count, maxValue);
}

function renderKnowledgeCountBar(label, countValue, maxValue) {
  const count = Number(countValue || 0);
  const width = Math.max(3, Math.round((count / maxValue) * 100));
  return `
    <div class="knowledge-bar-row">
      <div class="knowledge-bar-label"><strong>${escapeHtml(label || "-")}</strong><span>${formatNumber(count)}</span></div>
      <div class="knowledge-bar-track"><span style="width: ${width}%"></span></div>
    </div>
  `;
}

function renderKnowledgeStatus(label, value) {
  return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></article>`;
}

function renderKnowledgeRow(item) {
  const dataType = String(item.data_type || "").trim().toLowerCase();
  const blastNote = dataType === "peptide" ? "peptide · 不进入 blastn，需 protein/blastx" : "DNA · 独立 blastn 库";
  return `
    <tr>
      <td class="database-cell-primary"><strong>${escapeHtml(item.locus || item.safe_name || "-")}</strong><span>${escapeHtml(item.safe_name || "")}</span></td>
      <td><div class="database-site-cell"><strong>${escapeHtml(item.data_type || "-")}</strong><span>${escapeHtml(item.locus_type || (item.coding_sequence ? "coding sequence" : ""))}</span></div></td>
      <td><strong>${formatNumber(Number(item.allele_count || 0))}</strong></td>
      <td>${escapeHtml(item.length || (item.length_varies ? "长度可变" : "-"))}</td>
      <td>${PubmlstFastaLink(item)}</td>
      <td><span class="database-metadata-status-badge ${knowledgeStatusClass(item.status)}">${escapeHtml(knowledgeStatusLabel(item.status))}</span><span class="database-row-subtle">${escapeHtml(blastNote)}</span></td>
    </tr>
  `;
}

function PubmlstFastaLink(item) {
  const fasta = String(item.fasta || "").trim();
  if (!fasta) return `<code>-</code>`;
  const href = `/api/knowledge/pubmlst/files/${fasta.split("/").map((part) => encodeURIComponent(part)).join("/")}`;
  return `<a class="knowledge-file-link" href="${escapeAttr(href)}" download="${escapeAttr(fasta.split("/").pop() || "alleles.fasta")}" title="下载 ${escapeAttr(fasta)}"><code>${escapeHtml(fasta)}</code></a>`;
}

function renderAmrKnowledgeRow(item) {
  const ruleId = item.rule_id || "";
  const active = state.amrEditingRuleId === ruleId;
  const keyword = state.amrKnowledgeSearch;
  return `
    <tr class="${active ? "is-selected" : ""}" data-amr-rule-row="${escapeAttr(ruleId)}" data-amr-row-open="${escapeAttr(ruleId)}">
      <td class="resistance-gene-cell">
        <strong>${highlightText(item.gene || "-", keyword)}</strong>
        <span>${highlightText(item.mutation || "-", keyword)}</span>
        ${item.mutationType ? `<em>${escapeHtml(item.mutationType)}</em>` : ""}
      </td>
      <td><strong title="${escapeAttr(item.drug || "")}">${highlightText(item.drugDisplayName || "-", keyword)}</strong></td>
      <td><span class="resistance-light-tag">${highlightText(item.drugClassDisplay || "-", keyword)}</span></td>
      <td>${highlightText(item.interpretationLabel || "-", keyword)}</td>
      <td>${EvidenceBadge(item.evidence)}</td>
      <td>${SourceLink(item)}</td>
      <td>${escapeHtml(item.updatedDisplay || "-")}</td>
      <td data-cell-role="actions">
        <div class="resistance-row-actions">
          <button type="button" data-amr-detail-open="${escapeAttr(ruleId)}">查看</button>
          <button type="button" data-amr-rule-open="${escapeAttr(ruleId)}">编辑</button>
          <details>
            <summary>更多</summary>
            <div>
              <button type="button" data-amr-rule-copy="${escapeAttr(ruleId)}">复制记录</button>
              <button type="button" data-amr-rule-delete="${escapeAttr(ruleId)}">删除</button>
              <button type="button" data-amr-rule-history="${escapeAttr(ruleId)}">查看变更历史</button>
            </div>
          </details>
        </div>
      </td>
    </tr>
  `;
}

function renderAmrRuleEditor(row) {
  const ruleId = row.rule_id || "";
  return `
    <section class="knowledge-rule-editor" aria-label="耐药突变位点规则编辑">
      <div class="knowledge-rule-editor-head">
        <div>
          <span>AMR RULE</span>
          <strong>${escapeHtml(row.gene || "新规则")}</strong>
        </div>
        <button class="database-action-button database-action-button-subtle" type="button" data-amr-rule-close>关闭</button>
      </div>
      <div class="knowledge-rule-editor-grid">
        ${renderAmrEditorField(ruleId, "gene", "基因", row.gene, "penA")}
        ${renderAmrEditorField(ruleId, "protein_change", "蛋白变化", row.protein_change, "F504L")}
        ${renderAmrEditorField(ruleId, "nucleotide_change", "核苷酸变化", row.nucleotide_change, "可空")}
        ${renderAmrEditorField(ruleId, "drug", "药物", row.drug, "penicillin")}
        ${renderAmrEditorField(ruleId, "drug_class", "药物类别", row.drug_class, "beta_lactam")}
        ${renderAmrEditorField(ruleId, "association", "解释", row.association, "reduced_susceptibility")}
        <label>
          <span>证据等级</span>
          <select class="knowledge-rule-input" data-amr-rule-id="${escapeAttr(ruleId)}" data-amr-field="evidence_strength">
            ${["strong", "moderate", "candidate"].map((value) => `<option value="${value}" ${String(row.evidence_strength || "") === value ? "selected" : ""}>${value}</option>`).join("")}
          </select>
        </label>
        ${renderAmrEditorField(ruleId, "source", "来源", row.source, "URL / PMID")}
        <label class="knowledge-rule-editor-wide">
          <span>备注</span>
          <textarea class="knowledge-rule-input" data-amr-rule-id="${escapeAttr(ruleId)}" data-amr-field="notes" rows="3" placeholder="解释备注">${escapeHtml(row.notes || "")}</textarea>
        </label>
      </div>
      <div class="knowledge-rule-editor-actions">
        <button class="database-action-button database-action-button-subtle is-danger" type="button" data-amr-rule-delete="${escapeAttr(ruleId)}">删除这条规则</button>
        <button class="primary-button" type="button" data-amr-rule-save ${state.currentUser?.role === "admin" ? "" : "disabled"}>保存并更新版本</button>
      </div>
    </section>
  `;
}

function renderAmrEditorField(ruleId, field, label, value, placeholder, options = {}) {
  const listAttr = options.listId ? ` list="${escapeAttr(options.listId)}"` : "";
  return `
    <label>
      <span>${escapeHtml(label)}</span>
      <input class="knowledge-rule-input" data-amr-rule-id="${escapeAttr(ruleId)}" data-amr-field="${escapeAttr(field)}" value="${escapeAttr(value || "")}" placeholder="${escapeAttr(placeholder || "")}"${listAttr}>
    </label>
  `;
}

function cloneAmrSiteRows(rows) {
  return (Array.isArray(rows) ? rows : []).map((row, index) => ({
    rule_id: row.rule_id || `amr_rule_${String(index + 1).padStart(4, "0")}`,
    drug_class: row.drug_class || "",
    drug: row.drug || "",
    gene: row.gene || "",
    nucleotide_change: row.nucleotide_change || "",
    protein_change: row.protein_change || "",
    association: row.association || "",
    evidence_strength: row.evidence_strength || "moderate",
    notes: row.notes || "",
    source: row.source || "",
    source_type: row.source_type || row.sourceType || "",
    source_id: row.source_id || row.sourceId || "",
    updated_at: row.updated_at || row.updatedAt || "",
    created_at: row.created_at || row.createdAt || "",
    created_by: row.created_by || row.createdBy || "",
    review_status: row.review_status || row.reviewStatus || "",
    version: row.version || "",
  }));
}

function normalizeAmrSiteRow(row, index, amr) {
  const sourceInfo = parseSourceInfo(row.source || row.sourceUrl || "", row);
  const sourceSearchText = (sourceInfo.sources || [sourceInfo]).flatMap((item) => [item.type, item.id, item.url]).join(" ");
  const updatedAt = row.updated_at || row.updatedAt || amr?.updated_at || "";
  const mutation = row.mutation || [row.protein_change, row.nucleotide_change].filter(Boolean).join(" / ") || "";
  const evidence = normalizeEvidence(row.evidence_strength || row.evidence || "");
  const association = row.association || row.interpretation || "";
  return {
    ...row,
    id: row.id || row.rule_id || `amr_rule_${index + 1}`,
    rule_id: row.rule_id || row.id || `amr_rule_${index + 1}`,
    mutation,
    mutationType: inferMutationType(mutation),
    drugDisplayName: displayDrugName(row.drugDisplayName || row.drug || ""),
    drugClassDisplay: displayDrugClass(row.drugClass || row.drug_class || ""),
    interpretationLabel: displayInterpretation(association),
    evidence,
    sourceInfo,
    sourceId: row.source_id || row.sourceId || sourceInfo.id,
    sourceType: row.source_type || row.sourceType || sourceInfo.type,
    sourceUrl: row.sourceUrl || row.source || sourceInfo.url,
    evidenceSummary: row.evidenceSummary || row.notes || "",
    updatedDisplay: formatAmrDate(updatedAt),
    createdAt: formatAmrDate(row.created_at || row.createdAt || ""),
    createdBy: row.created_by || row.createdBy || "system",
    reviewStatus: row.review_status || row.reviewStatus || "reviewed",
    version: row.version || versionLabelFromDate(updatedAt),
    searchableText: [
      row.gene,
      mutation,
      row.drug,
      displayDrugName(row.drug || ""),
      row.drug_class,
      displayDrugClass(row.drug_class || ""),
      association,
      displayInterpretation(association),
      evidence,
      sourceSearchText,
      row.notes,
    ].join(" ").toLowerCase(),
  };
}

function buildAmrFilterOptions(rows) {
  const unique = (items) => [...new Set(items.filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)));
  return {
    genes: unique(rows.map((item) => item.gene)),
    drugs: unique(rows.map((item) => item.drug)),
    drugClasses: unique(rows.map((item) => item.drug_class)),
    interpretations: unique(rows.map((item) => item.association)),
  };
}

function buildAmrEditorSuggestions(rows) {
  const values = (field, fallback = []) => unique([
    ...fallback,
    ...(Array.isArray(rows) ? rows : []).map((row) => String(row?.[field] || "").trim()),
  ].filter(Boolean)).sort((a, b) => String(a).localeCompare(String(b), "zh-CN", { numeric: true }));
  return {
    gene: values("gene"),
    drug: values("drug"),
    drugClass: values("drug_class"),
    interpretation: values("association", ["resistance", "resistant", "reduced_susceptibility", "susceptible", "unknown"]),
  };
}

function renderDatalist(id, values) {
  return `<datalist id="${escapeAttr(id)}">${(values || []).map((value) => `<option value="${escapeAttr(value)}"></option>`).join("")}</datalist>`;
}

function filterAmrSiteRows(rows) {
  const query = String(state.amrKnowledgeSearch || "").trim().toLowerCase();
  return rows.filter((item) => {
    if (query && !item.searchableText.includes(query)) return false;
    const filters = state.amrFilters || {};
    if (filters.gene && item.gene !== filters.gene) return false;
    if (filters.drug && item.drug !== filters.drug) return false;
    if (filters.drugClass && item.drug_class !== filters.drugClass) return false;
    if (filters.evidence && item.evidence !== filters.evidence) return false;
    if (filters.interpretation && item.association !== filters.interpretation) return false;
    if (filters.sourceType && !(item.sourceInfo.sources || [item.sourceInfo]).some((source) => source.type === filters.sourceType)) return false;
    return true;
  });
}

function sortAmrSiteRows(rows) {
  const key = state.amrSortKey || "gene";
  const direction = state.amrSortDirection === "desc" ? -1 : 1;
  const valueFor = (item) => ({
    gene: `${item.gene || ""} ${item.mutation || ""}`,
    drug: item.drugDisplayName || item.drug || "",
    evidence: item.evidence || "",
    updated: item.updatedDisplay || "",
  }[key] || item.gene || "");
  return [...rows].sort((a, b) => String(valueFor(a)).localeCompare(String(valueFor(b)), "zh-CN") * direction);
}

function buildAmrActiveFilters() {
  const filters = state.amrFilters || {};
  return Object.entries(filters)
    .filter(([, value]) => value)
    .map(([key, value]) => ({ key, label: ({ gene: "gene", drug: "drug", drugClass: "class", evidence: "evidence", interpretation: "interpretation", sourceType: "source" }[key] || key), value: displayFilterOption(key, value) }));
}

function displayFilterOption(key, value) {
  if (key === "drugClass") return displayDrugClass(value);
  if (key === "interpretation") return displayInterpretation(value);
  if (key === "evidence") return titleCase(value);
  if (key === "drug") return displayDrugName(value);
  return value || "-";
}

function displayDrugName(value) {
  return String(value || "-").replace(/_or_/g, " / ").replace(/_/g, "_");
}

function displayDrugClass(value) {
  return String(value || "-").replace(/_/g, "-");
}

function displayInterpretation(value) {
  const normalized = String(value || "").trim().toLowerCase();
  const labels = {
    reduced_susceptibility: "Reduced susceptibility",
    reduced_susceptibility_or_resistance: "Reduced susceptibility / resistance",
    resistance: "Resistant",
    resistant: "Resistant",
    susceptible: "Susceptible",
    auxiliary_association: "Auxiliary association",
    unknown: "Unknown",
  };
  return labels[normalized] || titleCase(normalized.replace(/_/g, " ")) || "Unknown";
}

function normalizeEvidence(value) {
  const normalized = String(value || "moderate").trim().toLowerCase();
  if (["strong", "moderate", "limited", "uncertain", "candidate"].includes(normalized)) return normalized;
  return "moderate";
}

function extractPmid(value) {
  const text = String(value || "").trim();
  const match = text.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/i)
    || text.match(/\bPMID\s*[:：]?\s*(\d+)\b/i)
    || text.match(/^\s*(\d{5,})\s*$/);
  return match?.[1] || "";
}

function splitSourceEntries(sourceText) {
  return String(sourceText || "")
    .split(/[;\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function canonicalSourceUrl(type, id, sourceText) {
  const text = String(sourceText || "").trim();
  if (/^https?:\/\/[^\s;]+$/i.test(text)) return text;
  const normalizedType = String(type || "").trim().toLowerCase();
  const pmid = extractPmid(id) || extractPmid(text);
  if (pmid || normalizedType === "pubmed") {
    return pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` : "";
  }
  const pmc = String(id || text || "").match(/PMC\d+/i)?.[0];
  if (pmc || normalizedType === "pmc") {
    return pmc ? `https://pmc.ncbi.nlm.nih.gov/articles/${pmc.toUpperCase()}/` : "";
  }
  const doi = String(id || text || "").match(/10\.\d{4,9}\/[^\s;)]+/i)?.[0];
  if (doi || normalizedType === "doi") {
    return doi ? `https://doi.org/${doi}` : "";
  }
  return "";
}

function displaySourceId(type, id, sourceText) {
  const normalizedType = String(type || "").trim().toLowerCase();
  const pmid = extractPmid(id) || extractPmid(sourceText);
  if (pmid && normalizedType === "pubmed") return `PMID ${pmid}`;
  if (pmid && !normalizedType) return `PMID ${pmid}`;
  const pmc = String(id || sourceText || "").match(/PMC\d+/i)?.[0];
  if (pmc && normalizedType === "pmc") return pmc.toUpperCase();
  const doi = String(id || sourceText || "").match(/10\.\d{4,9}\/[^\s;)]+/i)?.[0];
  if (doi && normalizedType === "doi") return doi;
  return String(id || "").trim();
}

function parseSourceInfo(source, row = {}) {
  const text = String(source || row.sourceUrl || "").trim();
  const explicitType = row.source_type || row.sourceType || "";
  const explicitId = row.source_id || row.sourceId || "";
  const entries = splitSourceEntries(text);
  if (!explicitType && !explicitId && entries.length > 1) {
    const sources = entries.map((entry) => parseSourceInfo(entry)).filter((entry) => entry.type || entry.id || entry.url);
    const primary = sources[0] || { type: "Internal", id: "", url: "" };
    return {
      ...primary,
      sources,
      id: sources.map((entry) => entry.id).filter(Boolean).join(" / ") || primary.id || "",
      type: sources.map((entry) => entry.type).filter(Boolean).join(" / ") || primary.type || "Internal",
      url: primary.url || "",
    };
  }
  const doiMatch = text.match(/10\.\d{4,9}\/[^\s;)]+/i);
  const pmcMatch = text.match(/PMC\d+/i);
  const pubmedId = extractPmid(text);
  if (explicitType || explicitId) {
    const type = explicitType || (extractPmid(explicitId) ? "PubMed" : inferSourceType(text || explicitId));
    const id = displaySourceId(type, explicitId || doiMatch?.[0] || pmcMatch?.[0] || pubmedId || "", text);
    const info = { type, id, url: canonicalSourceUrl(type, id, text) };
    return { ...info, sources: [info] };
  }
  if (pubmedId) {
    const info = { type: "PubMed", id: `PMID ${pubmedId}`, url: canonicalSourceUrl("PubMed", pubmedId, text) };
    return { ...info, sources: [info] };
  }
  if (pmcMatch || /pmc\.ncbi\.nlm\.nih\.gov/i.test(text)) {
    const info = { type: "PMC", id: pmcMatch?.[0]?.toUpperCase() || "PMC article", url: canonicalSourceUrl("PMC", pmcMatch?.[0] || "", text) };
    return { ...info, sources: [info] };
  }
  if (doiMatch || /doi\.org/i.test(text)) {
    const info = { type: "DOI", id: doiMatch?.[0] || text.replace(/^https?:\/\/(dx\.)?doi\.org\//i, ""), url: canonicalSourceUrl("DOI", doiMatch?.[0] || text, text) };
    return { ...info, sources: [info] };
  }
  if (/guideline|指南/i.test(text)) return { type: "Guideline", id: "", url: text.startsWith("http") ? text : "" };
  const info = { type: text ? inferSourceType(text) : "Internal", id: text && !text.startsWith("http") ? truncateText(text, 26) : "", url: text.startsWith("http") ? text : "" };
  return { ...info, sources: [info] };
}

function inferSourceType(value) {
  const text = String(value || "").toLowerCase();
  if (text.includes("pubmed")) return "PubMed";
  if (text.includes("pmc")) return "PMC";
  if (text.includes("doi")) return "DOI";
  if (text.includes("guideline")) return "Guideline";
  return "Internal";
}

function inferMutationType(value) {
  const text = String(value || "");
  if (!text || text === "-") return "";
  if (/ins|del|dup|fs/i.test(text)) return "indel";
  if (/^[A-Z]\d+[A-Z*]$/i.test(text)) return "missense";
  return "";
}

function formatAmrDate(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return text.slice(0, 10);
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function versionLabelFromDate(value) {
  const text = formatAmrDate(value);
  if (!text) return "vLocal";
  return `v${text.slice(0, 7).replace("-", ".")}`;
}

function titleCase(value) {
  return String(value || "").replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

function highlightText(value, keyword) {
  const text = String(value ?? "");
  const query = String(keyword || "").trim();
  if (!query) return escapeHtml(text);
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return escapeHtml(text);
  return `${escapeHtml(text.slice(0, index))}<mark>${escapeHtml(text.slice(index, index + query.length))}</mark>${escapeHtml(text.slice(index + query.length))}`;
}

function copyAmrSiteDraftRow(ruleId) {
  const row = state.amrSiteDraftRows.find((item) => item.rule_id === ruleId);
  if (!row) return;
  const copy = { ...row, rule_id: `amr_rule_${Date.now().toString(36)}`, notes: row.notes ? `${row.notes}\n复制自 ${row.rule_id}` : `复制自 ${row.rule_id}` };
  state.amrSiteDraftRows.unshift(copy);
  state.amrSiteDirty = true;
  state.amrEditingRuleId = copy.rule_id;
  state.amrDetailRuleId = "";
  renderKnowledge();
}

async function loadAmrImportFile(input) {
  const file = input.files?.[0];
  await loadAmrImportDroppedFile(file);
}

async function loadAmrImportDroppedFile(file) {
  if (!file) return;
  try {
    state.amrImportFile = {
      name: file.name || "import.txt",
      size: file.size || 0,
      type: file.type || "",
      extension: file.name?.split(".").pop()?.toUpperCase() || "TXT",
    };
    state.amrImportText = await file.text();
    state.amrImportResult = parseAmrImportText(state.amrImportText);
    state.amrImportCompletion = null;
    renderKnowledge();
  } catch (error) {
    state.amrImportResult = { rows: [], errors: [`文件读取失败：${error.message || "未知错误"}`] };
    state.amrImportCompletion = null;
    renderKnowledge();
  }
}

function previewAmrImport() {
  state.amrImportText = $("#amr-import-text")?.value || state.amrImportText || "";
  state.amrImportResult = parseAmrImportText(state.amrImportText, state.amrImportMode);
  state.amrImportCompletion = null;
  renderKnowledge();
}

async function applyAmrImport({ save = false } = {}) {
  state.amrImportText = $("#amr-import-text")?.value || state.amrImportText || "";
  const result = parseAmrImportText(state.amrImportText, state.amrImportMode);
  state.amrImportResult = result;
  if (result.summary.error || !result.rows.length) {
    renderKnowledge();
    showToast(result.errors[0] || "请先修正预览中的错误记录");
    return;
  }
  const message = `本次将新增 ${result.summary.add} 条、更新 ${result.summary.update} 条、跳过 ${result.summary.skip} 条。是否继续？`;
  if (!(await appConfirm({
    title: "应用导入预览",
    message,
    subject: "耐药位点导入",
    detail: save ? "确认后会先合并草稿，并继续保存为新版本。" : "确认后会合并到当前草稿，保存版本前仍可继续编辑。",
    confirmText: "继续导入",
    tone: "warning",
  }))) {
    renderKnowledge();
    return;
  }
  const merge = mergeAmrImportRows(state.amrSiteDraftRows, result.rows, state.amrImportMode || "rule_id_upsert");
  state.amrSiteDraftRows = merge.rows;
  state.amrSiteDirty = true;
  state.amrPage = 1;
  state.amrImportOpen = true;
  state.amrImportCompletion = {
    added: merge.added,
    updated: merge.updated,
    skipped: result.summary.skip || 0,
    errorCount: result.summary.error || 0,
    versionLabel: save ? versionLabelFromDate(new Date().toISOString()) : "草稿",
  };
  state.activeKnowledgeTab = "amr";
  renderKnowledge();
  showToast(`已导入 ${result.rows.length} 条耐药位点：新增 ${merge.added}，更新 ${merge.updated}`);
  if (save) await saveAmrSiteRules();
}

function parseAmrImportText(text, mode = "rule_id_upsert") {
  const source = String(text || "").trim();
  const emptySummary = { total: 0, importable: 0, add: 0, update: 0, skip: 0, error: 0, missing: 0, invalid: 0, duplicate: 0 };
  if (!source) return { rows: [], previewRows: [], errors: ["请上传 CSV/TSV 文件或粘贴表格内容"], summary: emptySummary };
  const delimiter = detectDelimitedSeparator(source);
  const table = parseDelimitedTable(source, delimiter);
  if (table.length < 2) return { rows: [], previewRows: [], errors: ["导入内容至少需要表头和一条记录"], summary: emptySummary };
  const headers = table[0].map(normalizeImportHeader);
  const errors = [];
  const rows = [];
  const previewRows = [];
  const batchKeys = new Map();
  const existingRuleIds = new Set(state.amrSiteDraftRows.map((row) => String(row.rule_id || "").trim()).filter(Boolean));
  const existingNaturalKeys = new Set(state.amrSiteDraftRows.map(amrImportNaturalKey).filter((key) => key !== "||"));
  table.slice(1).forEach((cells, rowIndex) => {
    if (!cells.some((cell) => String(cell || "").trim())) return;
    const raw = {};
    headers.forEach((header, index) => {
      if (!header) return;
      raw[header] = String(cells[index] || "").trim();
    });
    const row = normalizeAmrImportRow(raw, rows.length);
    const rowNumber = rowIndex + 2;
    const validation = validateAmrImportRow(row, mode);
    const naturalKey = amrImportNaturalKey(row);
    const duplicateKey = naturalKey === "||" ? "" : naturalKey;
    if (duplicateKey && batchKeys.has(duplicateKey)) validation.duplicate.push(`gene + mutation + drug 与第 ${batchKeys.get(duplicateKey)} 行重复`);
    if (duplicateKey && !batchKeys.has(duplicateKey)) batchKeys.set(duplicateKey, rowNumber);
    const rowErrors = [...validation.missing, ...validation.invalid, ...validation.duplicate];
    const matchByRuleId = mode === "rule_id_upsert" && row.rule_id && existingRuleIds.has(row.rule_id);
    const matchByNaturalKey = existingNaturalKeys.has(naturalKey);
    const status = rowErrors.length ? "error" : (matchByRuleId || (!matchByRuleId && matchByNaturalKey) ? "update" : "add");
    previewRows.push({ line: rowNumber, row, raw, status, errors: rowErrors, categories: validation });
    if (rowErrors.length) {
      errors.push(`第 ${rowNumber} 行：${rowErrors.join("；")}`);
      return;
    }
    if (!matchByRuleId) row.rule_id = uniqueAmrRuleId(row.rule_id, [...state.amrSiteDraftRows, ...rows]);
    rows.push(row);
  });
  if (!rows.length && !errors.length) errors.push("没有识别到有效记录");
  const summary = buildAmrImportSummary(previewRows);
  return { rows, previewRows, errors, summary };
}

function detectDelimitedSeparator(text) {
  const firstLine = String(text || "").split(/\r?\n/).find((line) => line.trim()) || "";
  const tabCount = (firstLine.match(/\t/g) || []).length;
  const commaCount = (firstLine.match(/,/g) || []).length;
  return tabCount > commaCount ? "\t" : ",";
}

function parseDelimitedTable(text, delimiter = ",") {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const input = String(text || "").replace(/^\uFEFF/, "");
  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];
    const next = input[index + 1];
    if (char === '"') {
      if (quoted && next === '"') {
        cell += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === delimiter && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell);
  if (row.length > 1 || row[0].trim()) rows.push(row);
  return rows;
}

function normalizeImportHeader(header) {
  const key = String(header || "").trim().replace(/^\uFEFF/, "").replace(/[\s-]+/g, "_").toLowerCase();
  const aliases = {
    id: "rule_id",
    rule: "rule_id",
    ruleid: "rule_id",
    rule_id: "rule_id",
    gene: "gene",
    mutation: "protein_change",
    protein: "protein_change",
    protein_change: "protein_change",
    amino_acid_change: "protein_change",
    aa_change: "protein_change",
    nucleotide: "nucleotide_change",
    nucleotide_change: "nucleotide_change",
    nt_change: "nucleotide_change",
    drug: "drug",
    drug_name: "drug",
    drug_display_name: "drug",
    drugclassname: "drug_class",
    drugclass: "drug_class",
    drug_class: "drug_class",
    class: "drug_class",
    interpretation: "association",
    association: "association",
    evidence: "evidence_strength",
    evidence_level: "evidence_strength",
    evidence_strength: "evidence_strength",
    source: "source",
    source_url: "source",
    sourceurl: "source",
    url: "source",
    source_type: "source_type",
    sourcetype: "source_type",
    source_id: "source_id",
    sourceid: "source_id",
    pmid: "source_id",
    doi: "source_id",
    notes: "notes",
    evidence_summary: "notes",
    evidencesummary: "notes",
    remark: "notes",
    updated_at: "updated_at",
    updatedat: "updated_at",
    created_by: "created_by",
    createdby: "created_by",
    review_status: "review_status",
    reviewstatus: "review_status",
  };
  return aliases[key] || key;
}

function normalizeAmrImportRow(raw, index) {
  const association = normalizeImportAssociation(raw.association || raw.interpretation || "");
  const row = {
    rule_id: raw.rule_id || "",
    drug_class: raw.drug_class || "",
    drug: raw.drug || "",
    gene: raw.gene || "",
    nucleotide_change: raw.nucleotide_change || "",
    protein_change: raw.protein_change || "",
    association,
    evidence_strength: String(raw.evidence_strength || raw.evidence || "moderate").trim().toLowerCase(),
    notes: raw.notes || "",
    source: raw.source || "",
    source_type: raw.source_type || "",
    source_id: raw.source_id || "",
    updated_at: raw.updated_at || new Date().toISOString(),
    created_by: raw.created_by || state.currentUser?.username || "admin",
    review_status: raw.review_status || "draft",
  };
  if (!row.rule_id) row.rule_id = buildAmrImportRuleId(row, index);
  if (row.source_id && !row.source) {
    const sourceId = String(row.source_id || "").trim();
    const pmid = extractPmid(sourceId);
    if (/^10\./.test(sourceId)) row.source = `https://doi.org/${sourceId}`;
    else if (/^PMC/i.test(sourceId)) row.source = `https://pmc.ncbi.nlm.nih.gov/articles/${sourceId.replace(/^PMC/i, "PMC")}/`;
    else if (pmid) row.source = `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
  }
  return row;
}

function normalizeImportAssociation(value) {
  const normalized = String(value || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const aliases = {
    resistance: "resistant",
    resistant: "resistant",
    reduced_susceptibility: "reduced_susceptibility",
    reduced_susceptibility_or_resistance: "reduced_susceptibility",
    susceptible: "susceptible",
    unknown: "unknown",
    auxiliary_association: "unknown",
  };
  return aliases[normalized] || normalized;
}

function validateAmrImportRow(row, mode = "rule_id_upsert") {
  const missing = [];
  const invalid = [];
  const duplicate = [];
  if (!row.gene) missing.push("缺少 gene");
  if (!row.protein_change && !row.nucleotide_change) missing.push("mutation 或 protein_change 至少填写一个");
  if (!row.drug) missing.push("缺少 drug");
  if (!row.association) missing.push("缺少 interpretation / association");
  if (!row.evidence_strength) missing.push("缺少 evidence / evidence_strength");
  if (row.evidence_strength && !["strong", "moderate", "limited", "uncertain"].includes(row.evidence_strength)) {
    invalid.push("evidence_strength 取值不合法");
  }
  if (row.association && !["reduced_susceptibility", "resistant", "susceptible", "unknown"].includes(row.association)) {
    invalid.push("association / interpretation 建议使用标准取值");
  }
  if (row.source && hasInvalidSourceUrl(row.source)) {
    invalid.push("source URL 格式错误");
  }
  return { missing, invalid, duplicate };
}

function hasInvalidSourceUrl(value) {
  return String(value || "")
    .split(/[;\s]+/)
    .filter((part) => /^https?:\/\//i.test(part))
    .some((part) => !isValidUrl(part));
}

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function buildAmrImportSummary(previewRows) {
  const summary = { total: previewRows.length, importable: 0, add: 0, update: 0, skip: 0, error: 0, missing: 0, invalid: 0, duplicate: 0 };
  previewRows.forEach((item) => {
    if (item.status === "add") summary.add += 1;
    if (item.status === "update") summary.update += 1;
    if (item.status === "skip") summary.skip += 1;
    if (item.status === "error") summary.error += 1;
    if (item.status !== "error") summary.importable += 1;
    if (item.categories?.missing?.length) summary.missing += 1;
    if (item.categories?.invalid?.length) summary.invalid += 1;
    if (item.categories?.duplicate?.length) summary.duplicate += 1;
  });
  return summary;
}

function buildAmrImportRuleId(row, index = 0) {
  const base = [row.gene, row.protein_change || row.nucleotide_change, row.drug]
    .filter(Boolean)
    .join("_")
    .replace(/[^A-Za-z0-9_.-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return base || `amr_import_${Date.now().toString(36)}_${index + 1}`;
}

function amrImportNaturalKey(row) {
  return [row.gene, row.protein_change || row.nucleotide_change, row.drug]
    .map((value) => String(value || "").trim().toLowerCase())
    .join("|");
}

function mergeAmrImportRows(existingRows, importRows, mode = "rule_id_upsert") {
  if (mode === "replace") return { rows: importRows.map((row) => ({ ...row })), added: importRows.length, updated: 0 };
  const rows = existingRows.map((row) => ({ ...row }));
  const byRuleId = new Map(rows.map((row, index) => [String(row.rule_id || ""), index]).filter(([key]) => key));
  const byNaturalKey = new Map(rows.map((row, index) => [amrImportNaturalKey(row), index]).filter(([key]) => key !== "||"));
  let added = 0;
  let updated = 0;
  importRows.forEach((incoming, index) => {
    const row = { ...incoming };
    if (["upsert", "rule_id_upsert", "natural_key_upsert"].includes(mode)) {
      const naturalKey = amrImportNaturalKey(row);
      const ruleMatch = mode !== "natural_key_upsert" && byRuleId.has(row.rule_id) ? byRuleId.get(row.rule_id) : undefined;
      const naturalMatch = byNaturalKey.get(naturalKey);
      const matchIndex = Number.isInteger(ruleMatch) ? ruleMatch : naturalMatch;
      if (Number.isInteger(matchIndex)) {
        rows[matchIndex] = { ...rows[matchIndex], ...row, rule_id: rows[matchIndex].rule_id || row.rule_id, updated_at: new Date().toISOString() };
        updated += 1;
        return;
      }
    }
    row.rule_id = uniqueAmrRuleId(row.rule_id || buildAmrImportRuleId(row, index), rows);
    rows.push(row);
    byRuleId.set(row.rule_id, rows.length - 1);
    byNaturalKey.set(amrImportNaturalKey(row), rows.length - 1);
    added += 1;
  });
  return { rows, added, updated };
}

function uniqueAmrRuleId(ruleId, rows) {
  const used = new Set(rows.map((row) => String(row.rule_id || "")));
  let candidate = String(ruleId || `amr_rule_${Date.now().toString(36)}`).replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "") || `amr_rule_${Date.now().toString(36)}`;
  while (used.has(candidate)) candidate = `${candidate}_${Math.random().toString(36).slice(2, 6)}`;
  return candidate;
}

function exportAmrSiteRows() {
  const rows = filterAmrSiteRows(state.amrSiteDraftRows.map((row, index) => normalizeAmrSiteRow(row, index, state.knowledge?.amr_sites || {})));
  const headers = ["id", "gene", "mutation", "drug", "drugClass", "interpretation", "evidence", "sourceType", "sourceId", "sourceUrl", "evidenceSummary", "version", "updatedAt", "createdBy", "reviewStatus"];
  const csv = [
    headers.join(","),
    ...rows.map((row) => headers.map((key) => csvCell({
      id: row.rule_id,
      gene: row.gene,
      mutation: row.mutation,
      drug: row.drug,
      drugClass: row.drug_class,
      interpretation: row.association,
      evidence: row.evidence,
      sourceType: row.sourceInfo.type,
      sourceId: row.sourceInfo.id,
      sourceUrl: row.sourceInfo.url || row.source,
      evidenceSummary: row.evidenceSummary,
      version: row.version,
      updatedAt: row.updatedDisplay,
      createdBy: row.createdBy,
      reviewStatus: row.reviewStatus,
    }[key])).join(",")),
  ].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `resistance_sites_${compactDateStamp()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function updateAmrSiteDraftField(input) {
  const ruleId = input.dataset.amrRuleId || "";
  const field = input.dataset.amrField || "";
  const row = state.amrSiteDraftRows.find((item) => item.rule_id === ruleId);
  if (!row || !field) return;
  row[field] = input.value;
  state.amrSiteDirty = true;
  const saveButton = $("[data-amr-rule-save]");
  if (saveButton) saveButton.textContent = "保存并更新版本";
}

function addAmrSiteDraftRow() {
  const row = {
    rule_id: `amr_rule_${Date.now().toString(36)}`,
    drug_class: "",
    drug: "",
    gene: "",
    nucleotide_change: "",
    protein_change: "",
    association: "",
    evidence_strength: "moderate",
    notes: "",
    source: "",
    source_type: "PubMed",
    source_id: "",
    updated_at: new Date().toISOString(),
    created_by: state.currentUser?.username || "admin",
    review_status: "draft",
  };
  state.amrSiteDraftRows.unshift(row);
  state.amrSiteDirty = true;
  state.activeKnowledgeTab = "amr";
  state.amrEditingRuleId = row.rule_id;
  renderKnowledge();
}

async function deleteAmrSiteDraftRow(ruleId) {
  if (!(await appConfirm({
    title: "删除耐药位点记录",
    message: "删除后需要保存版本才会生效。",
    subject: "耐药位点草稿记录",
    detail: "当前只是修改草稿，保存前仍可通过刷新状态重新载入已发布版本。",
    confirmText: "删除记录",
  }))) return;
  state.amrSiteDraftRows = state.amrSiteDraftRows.filter((item) => item.rule_id !== ruleId);
  if (state.amrEditingRuleId === ruleId) state.amrEditingRuleId = "";
  state.amrSiteDirty = true;
  renderKnowledge();
}

function openAmrSiteEditor(ruleId) {
  state.amrEditingRuleId = ruleId || "";
  renderKnowledge();
}

function closeAmrSiteEditor() {
  state.amrEditingRuleId = "";
  renderKnowledge();
}

async function saveAmrSiteRules() {
  const invalidSource = state.amrSiteDraftRows.find((row) => row.source && /^https?:\/\//i.test(row.source) === false && row.source.includes("."));
  if (invalidSource) {
    showToast(`来源 URL 格式可能不正确：${invalidSource.gene || invalidSource.rule_id}`);
    return;
  }
  if (!(await appConfirm({
    title: "保存耐药位点规则",
    message: "保存后将生成新的耐药位点知识库版本。",
    subject: "耐药突变位点知识库",
    detail: "确认后会发布当前草稿，并写入版本历史。",
    confirmText: "保存并生成版本",
    tone: "warning",
  }))) return;
  try {
    const result = await requestJson("/api/knowledge/amr-sites", {
      method: "PUT",
      body: {
        rows: state.amrSiteDraftRows,
        note: "知识库页面保存耐药突变位点规则",
      },
    });
    state.knowledge = result.knowledge || state.knowledge;
    state.amrSiteDraftRows = cloneAmrSiteRows(state.knowledge?.amr_sites?.rows || []);
    state.amrSiteDirty = false;
    state.amrEditingRuleId = "";
    state.activeKnowledgeTab = "amr";
    renderKnowledge();
    showToast(`耐药位点规则已保存：${result.version?.version_label || "新版本"}`);
  } catch (error) {
    renderKnowledgeOperationResult("耐药位点保存失败", error.message || "请检查必填字段。", [], null);
  }
}

function renderMiniReportCard(title, rows) {
  const entries = Object.entries(rows).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return `
    <article class="database-report-card">
      <h5>${escapeHtml(title)}</h5>
      <ul class="database-report-list">
        ${entries.map(([label, count]) => `<li>${escapeHtml(label)} <strong>${count}</strong></li>`).join("") || "<li>暂无数据</li>"}
      </ul>
    </article>
  `;
}

function renderSubmissionsInline() {
  const target = $("#database-submissions-inline");
  if (!target) return;
  target.innerHTML = renderGovernanceBoard(false);
}

function renderSubmissions() {
  const target = $("#database-submissions");
  if (!target) return;
  target.innerHTML = renderGovernanceBoard(true);
  target.querySelectorAll("[data-review]").forEach((button) => button.addEventListener("click", handleReviewAction));
  target.querySelectorAll("[data-restore-release]").forEach((button) => button.addEventListener("click", handleRestoreRelease));
  target.querySelector("[data-log-action-filter]")?.addEventListener("change", (event) => {
    state.logActionFilter = event.target.value;
    renderSubmissions();
  });
  target.querySelector("[data-log-time-filter]")?.addEventListener("change", (event) => {
    state.logTimeFilter = event.target.value;
    renderSubmissions();
  });
  target.querySelector("[data-log-search]")?.addEventListener("input", (event) => {
    state.logSearch = event.target.value.trim().toLowerCase();
    renderSubmissions();
  });
}

function renderGovernanceBoard(includeReleases) {
  const actionCounts = countBy(state.logs, (item) => item.action || "unknown");
  const pendingCount = state.submissions.filter((item) => !["approved", "rejected"].includes(item.status)).length;
  const latestRelease = state.releases[0];
  const latestReleaseLabel = latestRelease?.version_label || "尚未发布";
  const latestReleaseTime = latestRelease?.created_at ? formatDateTime(latestRelease.created_at) : "";
  const focusTitle = pendingCount ? `${pendingCount} 条申请等待审核` : "审核队列已清空";
  const focusBody = pendingCount
    ? "先处理个人库提交，再发布主库版本，避免把未审核样本混入正式快照。"
    : state.releases.length
      ? `当前主库最新版本为 ${latestReleaseLabel}${latestReleaseTime ? `，发布时间 ${latestReleaseTime}` : ""}。`
      : "确认主库样本后，可以发布首个命名版本。";
  return `
    <div class="database-governance-summary">
      <article class="${pendingCount ? "is-warning" : "is-calm"}">
        <span>待审核</span>
        <strong>${escapeHtml(String(pendingCount))}</strong>
        <small>${pendingCount ? "需要管理员处理" : "当前无待办"}</small>
      </article>
      <article>
        <span>主库版本</span>
        <strong>${escapeHtml(String(state.releases.length))}</strong>
        <small>${latestRelease?.version_label ? `最新 ${escapeHtml(latestRelease.version_label)}` : "暂无发布"}</small>
      </article>
      <article>
        <span>发布记录</span>
        <strong>${escapeHtml(String(actionCounts.release || 0))}</strong>
        <small>含命名快照</small>
      </article>
      <article>
        <span>回退</span>
        <strong>${escapeHtml(String(actionCounts.rollback || 0))}</strong>
        <small>影响可追踪</small>
      </article>
    </div>
    <div class="database-governance-brief ${pendingCount ? "needs-review" : "is-clear"}">
      <div>
        <span>当前重点</span>
        <strong>${escapeHtml(focusTitle)}</strong>
        <p>${escapeHtml(focusBody)}</p>
      </div>
      <div class="database-governance-flow" aria-label="治理流程">
        <span>个人库提交</span>
        <span>审核入库</span>
        <span>发布快照</span>
      </div>
    </div>
    <div class="database-governance-grid">
      <div class="database-review-board database-review-board-primary">
        <div class="database-review-board-head">
          <div>
            <span class="database-board-kicker">审核队列</span>
            <h3>提交审核</h3>
            <p>个人数据库样本进入主库前需要审核。</p>
          </div>
          <strong class="database-board-count">${escapeHtml(String(pendingCount))}</strong>
        </div>
        <div class="database-review-list">
          ${state.submissions.length ? state.submissions.map(renderSubmissionCard).join("") : `<article class="database-review-card database-empty-card"><p>暂无审核申请。</p></article>`}
        </div>
      </div>
      ${includeReleases ? `
        <div class="database-review-board database-release-board">
          <div class="database-review-board-head">
            <div>
              <span class="database-board-kicker">版本快照</span>
              <h3>主库版本</h3>
              <p>最近发布的主数据库快照。</p>
            </div>
          </div>
          <div class="database-review-list">
            ${state.releases.length ? state.releases.map((item, index) => renderReleaseCard(item, index)).join("") : `<article class="database-review-card database-empty-card"><p>暂无发布版本。</p></article>`}
          </div>
        </div>
      ` : ""}
    </div>
    ${includeReleases ? `
      <div class="database-review-board database-timeline-board">
        ${renderVersionTimeline()}
      </div>
    ` : ""}
  `;
}

function renderSubmissionCard(item) {
  const badge = item.status === "approved" ? "is-success" : item.status === "rejected" ? "is-danger" : "is-warning";
  return `
    <article class="database-review-card database-review-card-detailed">
      <div class="database-review-card-head">
        <strong>${escapeHtml(item.sample_name || "-")}</strong>
        <span class="database-metadata-status-badge ${badge}">${escapeHtml(statusLabel(item.status))}</span>
      </div>
      <p>${escapeHtml([item.owner, item.owner_group, item.created_at].filter(Boolean).join(" · "))}</p>
      ${item.can_review ? `<div class="database-review-actions"><button class="database-action-button database-action-button-primary" data-review="approve" data-id="${escapeAttr(item.request_id)}" type="button">通过</button><button class="database-action-button database-action-button-subtle" data-review="reject" data-id="${escapeAttr(item.request_id)}" type="button">拒绝</button></div>` : ""}
    </article>
  `;
}

function renderReleaseCard(item, index = 0) {
  const storageLabel = item.storage_mode === "delta" ? "增量差异" : "全量快照";
  const sampleCount = Number(item.snapshot_count || 0);
  return `
    <article class="database-review-card database-version-card ${index === 0 ? "is-latest" : ""}">
      <div class="database-version-title">
        <strong>${escapeHtml(item.version_label || "-")}</strong>
        ${index === 0 ? `<span class="database-version-latest">最新</span>` : ""}
      </div>
      <p>${escapeHtml(item.summary || "")}</p>
      <div class="database-version-meta">${escapeHtml([item.operator, item.created_at ? formatDateTime(item.created_at) : "", storageLabel, `${sampleCount} 条`].filter(Boolean).join(" · "))}</div>
      <div class="database-review-actions">
        <button class="database-action-button database-action-button-subtle" data-restore-release="${escapeAttr(item.release_id || "")}" type="button">查看回退影响</button>
      </div>
    </article>
  `;
}

function renderVersionTimeline() {
  const logs = filteredVersionLogs();
  const actionCounts = countBy(state.logs, (item) => item.action || "unknown");
  return `
    <div class="database-review-board-head database-log-head">
      <div>
        <h3>操作时间线</h3>
        <p>按样本、动作和时间追踪主库关键操作。</p>
      </div>
      <div class="database-log-metrics">
        ${renderLogMetric("审核入库", actionCounts.publish || 0)}
        ${renderLogMetric("发布", actionCounts.release || 0)}
        ${renderLogMetric("回退", actionCounts.rollback || 0)}
      </div>
    </div>
    <div class="database-log-toolbar">
      <label>
        <span>动作</span>
        <select data-log-action-filter>
          ${[
            ["", "全部动作"],
            ["publish", "审核入库"],
            ["release", "发布"],
            ["rollback", "回退"],
            ["reject", "拒绝"],
          ].map(([value, label]) => `<option value="${value}" ${state.logActionFilter === value ? "selected" : ""}>${label}</option>`).join("")}
        </select>
      </label>
      <label>
        <span>时间</span>
        <select data-log-time-filter>
          ${[
            ["", "全部时间"],
            ["24h", "24 小时"],
            ["7d", "7 天"],
            ["30d", "30 天"],
          ].map(([value, label]) => `<option value="${value}" ${state.logTimeFilter === value ? "selected" : ""}>${label}</option>`).join("")}
        </select>
      </label>
      <label class="wide">
        <span>样本 / 关键词</span>
        <input data-log-search type="search" value="${escapeAttr(state.logSearch)}" placeholder="样本名、版本、操作者、摘要">
      </label>
    </div>
    <div class="database-log-statebar">
      <span>显示 ${logs.length} / ${state.logs.length} 条</span>
    </div>
    <div class="database-log-timeline">
      ${logs.length ? logs.map(renderVersionLogCard).join("") : `<article class="database-review-card database-version-log-card"><p>没有匹配的操作记录。</p></article>`}
    </div>
  `;
}

function renderLogMetric(label, value) {
  return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong></article>`;
}

function filteredVersionLogs() {
  const cutoff = logTimeCutoff(state.logTimeFilter);
  return state.logs.filter((item) => {
    if (state.logActionFilter && item.action !== state.logActionFilter) return false;
    if (cutoff) {
      const createdAt = new Date(item.created_at || "");
      if (Number.isNaN(createdAt.getTime()) || createdAt < cutoff) return false;
    }
    if (state.logSearch) {
      const payload = parseObject(item.payload_json);
      const haystack = [
        item.version_label,
        item.sample_name,
        item.sample_key,
        item.summary,
        item.operator,
        item.owner,
        item.owner_group,
        payload.release_id,
        payload.personal_sample_key,
        payload.published_sample_key,
      ].join(" ").toLowerCase();
      if (!haystack.includes(state.logSearch)) return false;
    }
    return true;
  });
}

function logTimeCutoff(value) {
  const now = Date.now();
  const ranges = { "24h": 24 * 60 * 60 * 1000, "7d": 7 * 24 * 60 * 60 * 1000, "30d": 30 * 24 * 60 * 60 * 1000 };
  return ranges[value] ? new Date(now - ranges[value]) : null;
}

function renderVersionLogCard(item) {
  const tone = item.action === "rollback" ? "is-danger" : item.action === "release" ? "is-success" : "is-warning";
  const payload = parseObject(item.payload_json);
  const changeText = [payload.added_count ? `新增 ${payload.added_count}` : "", payload.updated_count ? `更新 ${payload.updated_count}` : "", payload.deleted_count ? `删除 ${payload.deleted_count}` : ""].filter(Boolean).join(" · ");
  const identity = [item.sample_name, item.sample_key].filter(Boolean).join(" · ") || item.version_label || "-";
  return `
    <article class="database-review-card database-version-log-card">
      <div class="database-log-node" aria-hidden="true"></div>
      <div class="database-log-card-main">
        <div class="database-review-card-head">
          <strong>${escapeHtml(identity)}</strong>
          <span class="database-metadata-status-badge ${tone}">${escapeHtml(versionActionLabel(item.action))}</span>
        </div>
        <p>${escapeHtml(item.summary || "")}</p>
        ${changeText ? `<div class="database-log-change-line">${escapeHtml(changeText)}</div>` : ""}
        <div class="database-version-meta">${escapeHtml([item.operator, formatDateTime(item.created_at)].filter(Boolean).join(" · "))}</div>
      </div>
    </article>
  `;
}

async function handleReviewAction(event) {
  const button = event.currentTarget;
  await requestJson(`/api/database/submissions/${encodeURIComponent(button.dataset.id)}/review`, {
    method: "POST",
    body: { action: button.dataset.review, note: "" },
  });
  showToast("审核已处理");
  await loadGovernance();
  await loadRecords();
}

async function handleRestoreRelease(event) {
  const button = event.currentTarget;
  const releaseId = button.dataset.restoreRelease;
  if (!releaseId) return;
  button.disabled = true;
  try {
    state.restorePreview = await requestJson(`/api/database/releases/${encodeURIComponent(releaseId)}/restore-preview`);
    renderRestorePreview();
    openModal($("#database-restore-modal"));
  } finally {
    button.disabled = false;
  }
}

function renderRestorePreview() {
  const target = $("#database-restore-preview");
  if (!target) return;
  const preview = state.restorePreview || {};
  const release = preview.release || {};
  const changes = preview.changes || {};
  target.innerHTML = `
    <section class="database-restore-summary">
      <article><span>目标版本</span><strong>${escapeHtml(release.version_label || "-")}</strong></article>
      <article><span>当前主库</span><strong>${escapeHtml(String(preview.current_count ?? 0))} 条</strong></article>
      <article><span>恢复后</span><strong>${escapeHtml(String(preview.target_count ?? 0))} 条</strong></article>
      <article><span>总影响</span><strong>${escapeHtml(String(preview.change_count ?? 0))} 项</strong></article>
    </section>
    <section class="database-restore-change-grid">
      ${renderRestoreChangeList("将恢复新增", changes.added, "added_count")}
      ${renderRestoreChangeList("将覆盖更新", changes.updated, "updated_count")}
      ${renderRestoreChangeList("将从当前主库移除", changes.deleted, "deleted_count")}
    </section>
    <p class="database-restore-warning">确认后会按目标快照重建主数据库记录，并写入回退日志。这个动作应该只在确认当前版本不应继续使用时执行。</p>
  `;
}

function renderRestoreChangeList(title, items = [], countKey) {
  const count = Number(state.restorePreview?.[countKey] || 0);
  const visible = Array.isArray(items) ? items.slice(0, 8) : [];
  return `
    <article class="database-restore-change-card">
      <div class="database-restore-change-head"><strong>${escapeHtml(title)}</strong><span>${count}</span></div>
      <ul>
        ${visible.map((item) => `<li><b>${escapeHtml(item.sample_name || item.sample_key || "-")}</b><small>${escapeHtml((item.changed_fields || []).slice(0, 4).join("、") || item.sample_key || "")}</small></li>`).join("") || "<li><b>无</b><small>没有这类变更</small></li>"}
      </ul>
      ${count > visible.length ? `<p>另有 ${count - visible.length} 项未展开。</p>` : ""}
    </article>
  `;
}

async function confirmRestoreRelease() {
  const releaseId = state.restorePreview?.release?.release_id;
  if (!releaseId) return;
  const button = $("#confirm-database-restore");
  if (button) button.disabled = true;
  try {
    const result = await requestJson(`/api/database/releases/${encodeURIComponent(releaseId)}/restore`, { method: "POST", body: {} });
    state.restorePreview = null;
    closeModal($("#database-restore-modal"));
    showToast(result.summary || "主数据库已恢复到所选版本");
    await loadGovernance();
    await loadRecords();
  } finally {
    if (button) button.disabled = false;
  }
}

function renderReleaseSummary() {
  const target = $("#database-release-summary");
  if (!target) return;
  const records = state.records.filter((item) => item.library_scope === "main" || state.scope === "main");
  target.innerHTML = [
    ["当前主库样本", records.length],
    ["主档完整", records.filter((item) => item.metadata_completion_status === "complete").length],
    ["待补关键字段", records.filter((item) => item.metadata_completion_status === "missing_required").length],
  ].map(([label, value]) => `<article><span>${label}</span><strong>${value}</strong></article>`).join("");
}

function renderDictionary() {
  const target = $("#database-dictionary-rows");
  if (!target) return;
  target.innerHTML = state.templates.map((item, index) => {
    const fixedValue = FIXED_METADATA[item.key];
    const fixedAttr = fixedValue ? "readonly aria-readonly=\"true\"" : "";
    const fixedSelectAttr = fixedValue ? "disabled aria-disabled=\"true\"" : "";
    const optionsText = fixedValue ? fixedValue : (item.options || []).join("\n");
    return `
    <article class="database-dictionary-row" data-index="${index}" data-fixed="${fixedValue ? "true" : "false"}">
      <div class="database-dictionary-row-head">
        <strong>${escapeHtml(item.label || item.key || "新字段")}</strong>
        <span>${escapeHtml(item.key || "")}</span>
        <b>${escapeHtml(requirementLabel(item.requirement))}</b>
      </div>
      <div class="database-dictionary-grid">
        <label><span>字段键</span><input class="dictionary-key" value="${escapeAttr(item.key || "")}" ${fixedAttr}></label>
        <label><span>显示名称</span><input class="dictionary-label" value="${escapeAttr(item.label || "")}" ${fixedAttr}></label>
        <label><span>类型</span><select class="dictionary-type dictionary-native-select" ${fixedSelectAttr}>${["text", "select", "location", "number", "date"].map((type) => `<option value="${type}" ${type === item.type ? "selected" : ""}>${type}</option>`).join("")}</select></label>
        <label><span>要求</span><select class="dictionary-requirement dictionary-native-select" ${fixedSelectAttr}>${["", "required", "recommended"].map((type) => `<option value="${type}" ${type === (item.requirement || "") ? "selected" : ""}>${requirementLabel(type)}</option>`).join("")}</select></label>
        <label class="wide"><span>字段说明</span><textarea class="dictionary-help" rows="2">${escapeHtml(item.help_text || "")}</textarea></label>
        <label class="wide"><span>标准词表</span><textarea class="dictionary-options" rows="3" placeholder="每行一个选项" ${fixedAttr}>${escapeHtml(optionsText)}</textarea></label>
      </div>
    </article>
  `;
  }).join("");
}

function collectTemplateRows() {
  return $$(".database-dictionary-row").map((row) => ({
    key: row.querySelector(".dictionary-key").value.trim(),
    label: row.querySelector(".dictionary-label").value.trim(),
    type: row.dataset.fixed === "true" ? "select" : row.querySelector(".dictionary-type").value,
    requirement: row.dataset.fixed === "true" ? "required" : row.querySelector(".dictionary-requirement").value,
    help_text: row.querySelector(".dictionary-help").value.trim(),
    options: row.dataset.fixed === "true" && row.querySelector(".dictionary-key").value.trim() === "suspected_syndrome"
      ? [FIXED_SUSPECTED_SYNDROME]
      : row.querySelector(".dictionary-options").value.split(/\n|,|，|、/).map((item) => item.trim()).filter(Boolean),
  })).filter((item) => item.key);
}

async function requestJson(url, options = {}) {
  const init = { method: options.method || "GET", headers: {} };
  if (options.signal) init.signal = options.signal;
  if (options.formData) {
    init.body = options.formData;
  } else if (options.body !== undefined) {
    init.headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(options.body);
  }
  const response = await fetch(url, init);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.error || response.statusText || "请求失败";
    if (response.status === 401) {
      window.location.href = "/login";
      return {};
    }
    if (!options.silent) {
      renderOperationError("操作失败", message);
    }
    throw new Error(message);
  }
  return data;
}

function renderOperationResult(title, message, details, actions) {
  const target = $("#database-operation-result");
  if (!target) return;
  const dismissKey = buildDatabaseOperationKey(title, message, details);
  state.dismissedDatabaseOperationKey = readStoredDismissedKey(DISMISSED_DATABASE_OPERATION_STORAGE_KEY);
  if (state.dismissedDatabaseOperationKey === dismissKey) {
    clearDatabaseOperationResult({ preserveDismissedKey: true });
    return;
  }
  state.dismissedDatabaseOperationKey = "";
  target.className = "operation-result-card";
  target.dataset.operationKey = dismissKey;
  target.innerHTML = `
    <div class="operation-result-topline">
      <div class="operation-result-head"><strong>${escapeHtml(title)}</strong></div>
      <button class="operation-result-dismiss" type="button" data-dismiss-database-operation>关闭</button>
    </div>
    <p>${escapeHtml(message)}</p>
    ${Array.isArray(actions) && actions.length ? `<div class="operation-result-actions">${actions.map((action) => `<a class="${action.primary ? "primary" : ""}" href="${escapeAttr(action.href)}" target="_blank" rel="noopener">${escapeHtml(action.label)}</a>`).join("")}</div>` : ""}
    ${Array.isArray(details) && details.length ? `<ul>${details.map((item) => `<li>${escapeHtml([item.row, item.sample_name, item.reason].filter(Boolean).join(" · "))}</li>`).join("")}</ul>` : ""}
  `;
}

function clearDatabaseOperationResult(options = {}) {
  const target = $("#database-operation-result");
  if (!target) return;
  if (!options.preserveDismissedKey) {
    state.dismissedDatabaseOperationKey = "";
  }
  target.className = "operation-result-card hidden";
  delete target.dataset.operationKey;
  target.innerHTML = "";
}

function renderOperationError(title, message) {
  const target = $("#database-operation-result");
  if (!target) return;
  state.dismissedDatabaseOperationKey = "";
  clearStoredDismissedKey(DISMISSED_DATABASE_OPERATION_STORAGE_KEY);
  target.className = "operation-result-card operation-result-error";
  target.dataset.operationKey = buildDatabaseOperationKey(title, message, []);
  target.innerHTML = `
    <div class="operation-result-topline">
      <div class="operation-result-head"><strong>${escapeHtml(title)}</strong></div>
      <button class="operation-result-dismiss" type="button" data-dismiss-database-operation>关闭</button>
    </div>
    <p>${escapeHtml(message)}</p>
  `;
}

function buildDatabaseOperationKey(title, message, details) {
  return JSON.stringify({
    title: title || "",
    message: message || "",
    details: Array.isArray(details)
      ? details.map((item) => [item?.row || "", item?.sample_name || "", item?.reason || ""])
      : [],
  });
}

function dismissDatabaseOperationResult() {
  const target = $("#database-operation-result");
  if (!target || target.classList.contains("hidden")) return;
  state.dismissedDatabaseOperationKey = target.dataset.operationKey || "";
  storeDismissedKey(DISMISSED_DATABASE_OPERATION_STORAGE_KEY, state.dismissedDatabaseOperationKey);
  clearDatabaseOperationResult({ preserveDismissedKey: true });
}

function buildTaskCenterKey(job) {
  return String(job?.job_id || "");
}

function dismissTaskCenterCard() {
  const target = $(".database-task-center-card");
  if (!target) return;
  state.dismissedTaskCenterKey = target.dataset.taskCenterKey || "";
  storeDismissedKey(DISMISSED_TASK_CENTER_STORAGE_KEY, state.dismissedTaskCenterKey);
  target.remove();
}

function readStoredDismissedKey(storageKey) {
  try {
    return localStorage.getItem(storageKey) || "";
  } catch {
    return "";
  }
}

function storeDismissedKey(storageKey, value) {
  if (!value) return;
  try {
    localStorage.setItem(storageKey, value);
  } catch {}
}

function clearStoredDismissedKey(storageKey) {
  try {
    localStorage.removeItem(storageKey);
  } catch {}
}

function renderKnowledgeOperationResult(title, message, details, progress) {
  const target = $("#knowledge-operation-result");
  if (!target) return;
  const percent = Math.max(0, Math.min(100, Number(progress?.percent || 0)));
  const completed = Number(progress?.completed || 0);
  const total = Number(progress?.total || 0);
  const indeterminate = Boolean(progress?.indeterminate);
  const progressText = progress?.statusText
    || (indeterminate ? "处理中" : total > 0 ? `${completed}/${total}` : `${Math.round(percent)}%`);
  target.className = "operation-result-card";
  target.innerHTML = `
    <div class="operation-result-topline">
      <div class="operation-result-head"><strong>${escapeHtml(title)}</strong></div>
      <button class="operation-result-dismiss" type="button" data-dismiss-knowledge-operation>关闭</button>
    </div>
    <p>${escapeHtml(message)}</p>
    ${progress ? `
      <div class="knowledge-progress-block">
        <div class="knowledge-progress-label"><span>${escapeHtml(progress.stage || "处理中")}</span><b>${escapeHtml(progressText)}</b></div>
        <div class="queue-progress-track knowledge-progress-track ${indeterminate ? "is-indeterminate" : ""}">
          <div class="queue-progress-fill knowledge-progress-fill" ${indeterminate ? "" : `style="width:${percent}%"`}></div>
        </div>
      </div>
    ` : ""}
    ${Array.isArray(details) && details.length ? `<ul>${details.slice(0, 12).map((item) => `<li>${escapeHtml(item.locus || item.safe_name || "-")} · ${escapeHtml(String(item.previous_allele_count || 0))} → ${escapeHtml(item.allele_count == null ? "待同步" : String(item.allele_count || 0))}</li>`).join("")}</ul>` : ""}
  `;
}

function clearKnowledgeOperationResult() {
  const target = $("#knowledge-operation-result");
  if (!target) return;
  target.className = "operation-result-card hidden";
  target.innerHTML = "";
}

function beginKnowledgeProgress(initialValue = 8) {
  stopKnowledgeProgress();
  state.knowledgeProgressValue = Math.max(0, Math.min(100, Number(initialValue || 0)));
}

function setKnowledgeProgress(value) {
  state.knowledgeProgressValue = Math.max(0, Math.min(100, Number(value || 0)));
}

function animateKnowledgeProgress(targetValue) {
  stopKnowledgeProgress();
  const cappedTarget = Math.max(state.knowledgeProgressValue, Math.min(96, Number(targetValue || 0)));
  state.knowledgeProgressTimer = window.setInterval(() => {
    if (state.knowledgeProgressValue >= cappedTarget) {
      stopKnowledgeProgress();
      return;
    }
    state.knowledgeProgressValue = Math.min(cappedTarget, state.knowledgeProgressValue + 1);
    const title = $("#knowledge-operation-result .operation-result-head strong")?.textContent || "正在处理 PubMLST";
    const message = $("#knowledge-operation-result > p")?.textContent || "";
    const stage = $("#knowledge-operation-result .knowledge-progress-label span")?.textContent || "处理中";
    renderKnowledgeOperationResult(title, message, [], { percent: state.knowledgeProgressValue, stage });
  }, 280);
}

function finishKnowledgeProgress() {
  stopKnowledgeProgress();
  state.knowledgeProgressValue = 100;
}

function stopKnowledgeProgress() {
  if (state.knowledgeProgressTimer) {
    window.clearInterval(state.knowledgeProgressTimer);
    state.knowledgeProgressTimer = null;
  }
}

function openModal(modal) {
  modal?.classList.remove("hidden");
  modal?.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  modal?.classList.add("hidden");
  modal?.setAttribute("aria-hidden", "true");
}

function appConfirm({
  kicker = "确认操作",
  title = "确认操作",
  message = "请确认后继续。",
  subtitle = "将执行",
  subject = "-",
  detail = "请确认后继续。",
  confirmText = "确认",
  cancelText = "取消",
  danger = true,
  tone = "danger",
} = {}) {
  if (state.pendingAppConfirmResolve) resolveAppConfirm(false);
  const modal = $("#app-confirm-modal");
  const panel = $("#app-confirm-panel");
  if (!modal || !panel) return Promise.resolve(false);
  setText("app-confirm-kicker", kicker);
  setText("app-confirm-title", title);
  setText("app-confirm-message", message);
  setText("app-confirm-subtitle", subtitle);
  setText("app-confirm-subject", subject || title);
  setText("app-confirm-detail", detail);
  setText("confirm-app-confirm", confirmText);
  setText("cancel-app-confirm", cancelText);
  panel.classList.toggle("is-warning", tone === "warning");
  $("#confirm-app-confirm")?.classList.toggle("danger", Boolean(danger));
  openModal(modal);
  return new Promise((resolve) => {
    state.pendingAppConfirmResolve = resolve;
  });
}

function resolveAppConfirm(confirmed) {
  const resolve = state.pendingAppConfirmResolve;
  state.pendingAppConfirmResolve = null;
  closeModal($("#app-confirm-modal"));
  if (resolve) resolve(Boolean(confirmed));
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add("hidden"), 2400);
}

function value(id) {
  return $(`#${id}`)?.value?.trim() || "";
}

function setValue(id, nextValue) {
  const node = $(`#${id}`);
  if (node) node.value = nextValue || "";
}

function parseArray(text) {
  try {
    const parsed = JSON.parse(text || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseObject(text) {
  try {
    const parsed = JSON.parse(text || "{}");
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function locationToText(value) {
  if (!value || typeof value !== "object") return "";
  return [value.province, value.city, value.district, value.detail].filter(Boolean).join(" / ");
}

function textToLocation(text) {
  const parts = String(text || "").split("/").map((item) => item.trim());
  return { province: parts[0] || "", city: parts[1] || "", district: parts[2] || "", detail: parts.slice(3).join(" / ") || "" };
}

function countBy(items, picker) {
  return items.reduce((acc, item) => {
    const key = picker(item) || "未填写";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function unique(items) {
  return Array.from(new Set(items));
}

function metric(label, value) {
  return value ? `${label} ${value}` : "";
}

function formatPercentMetric(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  return text.includes("%") ? text : `${text}%`;
}

function pathogenLabel(value) {
  return ({ bacteria: "细菌", virus: "病毒", fungus: "真菌", parasite: "寄生虫" }[value] || value || "-");
}

function statusLabel(value) {
  return ({ pending: "待审核", approved: "已通过", rejected: "已拒绝" }[value] || value || "-");
}

function versionActionLabel(value) {
  return ({ publish: "审核入库", release: "发布", rollback: "回退", reject: "拒绝" }[value] || value || "-");
}

function knowledgeStatusLabel(value) {
  return ({ downloaded: "已下载", skipped: "已存在", unchanged: "无变化", updated: "已更新", new: "新增", error: "错误" }[value] || value || "-");
}

function knowledgeStatusClass(value) {
  return value === "updated" || value === "new" || value === "downloaded" ? "is-success" : value === "error" ? "is-danger" : "is-warning";
}

function amrEvidenceClass(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized === "strong") return "is-success";
  if (normalized === "candidate") return "is-warning";
  return "is-pending";
}

function requirementLabel(value) {
  return ({ required: "必填", recommended: "推荐" }[value] || "可选");
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function formatNumber(value) {
  const number = Number(value || 0);
  return Number.isFinite(number) ? number.toLocaleString("zh-CN") : "0";
}

function humanReadableBp(value) {
  const number = Number(value || 0);
  if (!Number.isFinite(number)) return "";
  return number >= 1000 ? `${formatNumber(number / 1000)} kb` : `${formatNumber(number)} bp`;
}

function safeDownloadName(value) {
  return String(value || "download").trim().replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^_+|_+$/g, "") || "download";
}

function compactDateStamp() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}_${pad(date.getHours())}${pad(date.getMinutes())}`;
}

function createZipBlob(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  files.forEach((file) => {
    const nameBytes = encoder.encode(file.name);
    const data = encoder.encode(file.content || "");
    const crc = crc32(data);
    const local = zipHeader(30 + nameBytes.length + data.length);
    writeU32(local, 0, 0x04034b50);
    writeU16(local, 4, 20);
    writeU16(local, 6, 0x0800);
    writeU16(local, 8, 0);
    writeU16(local, 10, 0);
    writeU16(local, 12, 0);
    writeU32(local, 14, crc);
    writeU32(local, 18, data.length);
    writeU32(local, 22, data.length);
    writeU16(local, 26, nameBytes.length);
    local.set(nameBytes, 30);
    local.set(data, 30 + nameBytes.length);
    chunks.push(local);

    const directory = zipHeader(46 + nameBytes.length);
    writeU32(directory, 0, 0x02014b50);
    writeU16(directory, 4, 20);
    writeU16(directory, 6, 20);
    writeU16(directory, 8, 0x0800);
    writeU16(directory, 10, 0);
    writeU16(directory, 12, 0);
    writeU16(directory, 14, 0);
    writeU32(directory, 16, crc);
    writeU32(directory, 20, data.length);
    writeU32(directory, 24, data.length);
    writeU16(directory, 28, nameBytes.length);
    writeU32(directory, 42, offset);
    directory.set(nameBytes, 46);
    central.push(directory);
    offset += local.length;
  });
  const centralOffset = offset;
  central.forEach((chunk) => {
    chunks.push(chunk);
    offset += chunk.length;
  });
  const end = zipHeader(22);
  writeU32(end, 0, 0x06054b50);
  writeU16(end, 8, files.length);
  writeU16(end, 10, files.length);
  writeU32(end, 12, offset - centralOffset);
  writeU32(end, 16, centralOffset);
  chunks.push(end);
  return new Blob(chunks, { type: "application/zip" });
}

function zipHeader(length) {
  return new Uint8Array(length);
}

function writeU16(buffer, offset, value) {
  buffer[offset] = value & 0xff;
  buffer[offset + 1] = (value >>> 8) & 0xff;
}

function writeU32(buffer, offset, value) {
  buffer[offset] = value & 0xff;
  buffer[offset + 1] = (value >>> 8) & 0xff;
  buffer[offset + 2] = (value >>> 16) & 0xff;
  buffer[offset + 3] = (value >>> 24) & 0xff;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let index = 0; index < 8; index += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function downloadClientBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function formatDateTime(value) {
  if (!value) return "未记录";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("zh-CN", { hour12: false });
}
