let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadUsers, loadTemplates, renderStatsLoading, loadGovernance, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, pubmlstJobDetails, renderUser, renderGovernanceChrome, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, csvCell, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

export function installFeaturesSamplesWorkbench(runtime) {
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
    ]);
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
    const scrollSnapshot = options.preserveScroll ? captureDatabaseScrollSnapshot() : null;
    if (scrollSnapshot?.tableFrame) {
      state.tableVirtualScrollTop = scrollSnapshot.tableFrame.top;
    }
    const shouldShowLoading = options.showLoading !== false && !options.preserveScroll;
    const shouldRefreshSummary = options.refreshSummary !== false;
    const shouldRefreshFacets = options.refreshFacets !== false;
    const tableOnly = options.tableOnly === true;
    if (shouldShowLoading) {
      renderDatabaseLoading(
        "正在加载主数据库",
        "正在读取样本主档、FASTA 分析摘要和可见权限。",
      );
      await nextFrame();
    } else if (options.preserveScroll) {
      state.tableLoading = true;
      renderRecords({ tableOnly });
      await nextFrame();
    }
    const payload = buildSampleQueryPayload();
    const requestOptions = { signal: abortController.signal, silent: true, redirectOnAuth: options.redirectOnAuth !== false };
    const requests = [
      requestJson("/api/database/samples/query", { ...requestOptions, method: "POST", body: payload }),
      shouldRefreshSummary ? requestJson("/api/database/samples/summary", { ...requestOptions, method: "POST", body: payload }) : Promise.resolve(null),
      shouldRefreshFacets ? requestJson("/api/database/samples/facets", { ...requestOptions, method: "POST", body: payload }) : Promise.resolve(null),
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
    if ($("#analysis-results-view")?.classList.contains("active")) {
      renderAnalysisResultsWorkspace();
    }
    if (summary) {
      renderStats();
      renderReport();
    }
    if (scrollSnapshot) await restoreDatabaseScrollSnapshot(scrollSnapshot);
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
      scope: "main",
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
  
  function captureDatabaseScrollSnapshot() {
    const scrollRoot = document.scrollingElement || document.documentElement;
    const appContent = document.querySelector(".app-content");
    const tableFrame = document.querySelector("[data-database-table-frame]");
    return {
      window: {
        left: window.scrollX || scrollRoot?.scrollLeft || 0,
        top: window.scrollY || scrollRoot?.scrollTop || 0,
      },
      appContent: appContent ? {
        left: appContent.scrollLeft,
        top: appContent.scrollTop,
      } : null,
      tableFrame: tableFrame ? {
        left: tableFrame.scrollLeft,
        top: tableFrame.scrollTop,
      } : null,
    };
  }
  
  function restoreDatabaseScrollSnapshot(snapshot) {
    if (!snapshot) return Promise.resolve();
    return new Promise((resolve) => {
      window.requestAnimationFrame(() => {
        const appContent = document.querySelector(".app-content");
        const tableFrame = document.querySelector("[data-database-table-frame]");
        if (snapshot.window) {
          window.scrollTo(snapshot.window.left || 0, snapshot.window.top || 0);
        }
        if (appContent && snapshot.appContent) {
          appContent.scrollLeft = snapshot.appContent.left || 0;
          appContent.scrollTop = snapshot.appContent.top || 0;
        }
        if (tableFrame && snapshot.tableFrame) {
          tableFrame.scrollLeft = snapshot.tableFrame.left || 0;
          tableFrame.scrollTop = snapshot.tableFrame.top || 0;
          state.tableVirtualScrollTop = tableFrame.scrollTop;
          state.tableVirtualFrameHeight = tableFrame.clientHeight || state.tableVirtualFrameHeight;
        }
        resolve();
      });
    });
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
  
  function fastaAnalysisMetaValue(record, key) {
    const metadataItems = parseArray(record?.custom_metadata_json);
    const item = metadataItems.find((entry) => entry?.key === key);
    return String(item?.value || "").trim();
  }
  
  function fastaAnalysisStatusLabel(record) {
    const status = fastaAnalysisMetaValue(record, "analysis_status");
    if (!status) return "未回填";
    if (status === "pipeline_failed") return "流程失败，已回填基础统计";
    if (status === "completed" || status === "success") return "已完成";
    return status;
  }

  function analysisRecordOwnerLabel(record) {
    const owner = String(record?.owner || "").trim() || "未标注账号";
    const group = String(record?.owner_group || "").trim();
    const scope = String(record?.library_scope || "").trim();
    return [owner, group, scope && `${scope}库`].filter(Boolean).join(" · ");
  }
  
  function renderAnalysisResultCard(record) {
    const sampleName = record.sample_name || record.sample_key || "-";
    const genomeId = record.genome_id || record.accession || record.sample_key || "-";
    const typing = [record.mlst_st ? `ST ${record.mlst_st}` : "", record.serotype_result || record.serotype || ""].filter(Boolean).join(" / ") || "分型未填写";
    const species = record.species || record.organism || record.taxonomy_name || "Neisseria meningitidis";
    const status = fastaAnalysisStatusLabel(record);
    const runTime = fastaAnalysisMetaValue(record, "analysis_finished_at") || fastaAnalysisMetaValue(record, "analysis_started_at") || record.updated_at;
    const tone = status.includes("失败") ? "is-warning" : "is-success";
    const active = state.sampleAnalysisDetailKey && state.sampleAnalysisDetailKey === record.sample_key;
    const ownerLabel = analysisRecordOwnerLabel(record);
    return `
      <article class="analysis-result-card ${active ? "is-active" : ""}" role="row">
        <div class="analysis-result-card-main">
          <strong>${escapeHtml(sampleName)}</strong>
          <span>${escapeHtml(genomeId)}</span>
          <em title="${escapeAttr(ownerLabel)}">${escapeHtml(ownerLabel)}</em>
        </div>
        <span class="analysis-result-species">${escapeHtml(species)}</span>
        <span class="analysis-result-typing">${escapeHtml(typing)}</span>
        <span class="analysis-result-time">${escapeHtml(formatDateTime(runTime) || "-")}</span>
        <span class="sample-status-badge ${tone}">${escapeHtml(status)}</span>
        <button class="analysis-result-open-button" type="button" data-analysis-result-sample="${escapeAttr(record.sample_key || "")}">${active ? "已打开" : "打开"}</button>
      </article>
    `;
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
  
  function renderDatabaseMobileList(records, activeFilters) {
    if (state.tableLoading && !records.length) {
      return `
        <div class="database-mobile-list" aria-live="polite">
          ${Array.from({ length: 3 }).map(() => `
            <article class="database-mobile-card database-mobile-card-skeleton" aria-hidden="true">
              <div class="database-mobile-skeleton-line is-short"></div>
              <div class="database-mobile-skeleton-line is-title"></div>
              <div class="database-mobile-skeleton-block"></div>
              <div class="database-mobile-skeleton-line"></div>
            </article>
          `).join("")}
        </div>
      `;
    }
    if (!records.length) {
      return `
        <div class="database-mobile-list">
          <div class="database-mobile-empty-state">
            <strong>${activeFilters.length ? "没有匹配样本" : "当前库为空"}</strong>
            <span>${activeFilters.length ? "当前条件太窄，先清除筛选再重新巡检。" : "从 final.fasta 导入后，样本卡会直接出现在这里。"}</span>
            <div>
              ${activeFilters.length ? `<button class="database-action-button database-action-button-primary" type="button" data-clear-table-filter="all">清除筛选</button>` : `<button class="database-action-button database-action-button-primary" type="button" data-mobile-existing-click="open-local-import-modal">本地导入</button>`}
              <button class="database-action-button database-action-button-subtle" type="button" data-mobile-drawer-open="filters">调整筛选</button>
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="database-mobile-list" aria-label="手机样本列表">
        ${records.map(renderDatabaseMobileCard).join("")}
      </div>
    `;
  }
  
  function mobileSampleActionState(record) {
    const analysisLocked = isSampleAnalysisLocked(record.sample_key);
    const analyzed = hasFastaAnalysis(record);
    const statusText = String(fastaAnalysisStatusLabel(record) || "").trim();
    const metaTone = record.metadata_completion_tone || "warning";
    const hasMissingRequired = metaTone === "danger" || /关键|必填|required/i.test(String(record.metadata_missing_summary || ""));
    const contamination = Number(record.contamination);
    const completeness = Number(record.completeness);
    const hasQualityAlert = Number.isFinite(contamination) && contamination > 5
      || Number.isFinite(completeness) && completeness > 0 && completeness < 95;
    const failed = /失败|异常|failed|error/i.test(statusText) || String(record.analysis_status || "").includes("failed");
    if (analysisLocked) {
      return {
        key: "running",
        label: "分析中",
        buttonLabel: "分析中",
        buttonClass: "is-running",
        disabled: true,
        note: "FASTA 正在分析，完成后可查看结果。",
        badgeClass: "is-running",
      };
    }
    if (failed) {
      return {
        key: "error",
        label: "结果异常",
        buttonLabel: "结果异常",
        buttonClass: "is-warning",
        disabled: false,
        note: "分析结果存在异常，请进入结果页复核日志和证据。",
        badgeClass: "is-warning",
      };
    }
    if (!analyzed) {
      return {
        key: "pending",
        label: "未分析",
        buttonLabel: "待分析",
        buttonClass: "is-pending",
        disabled: false,
        note: "尚未进入 FASTA 分析结果判读。",
        badgeClass: "is-pending",
      };
    }
    const note = hasMissingRequired
      ? record.metadata_missing_summary || "主档缺关键字段。"
      : hasQualityAlert
        ? "质量指标需复核。"
        : "";
    return {
      key: "ready",
      label: "已分析",
      buttonLabel: "查看结果",
      buttonClass: "is-ready",
      disabled: false,
      note,
      badgeClass: "is-success",
    };
  }
  
  function renderDatabaseMobileControlBar(records, activeFilters, context = {}) {
    const totalMatched = Number(context.totalMatched || records.length || 0);
    const selectedCount = Number(context.selectedTotalCount || 0);
    const firstTypingFilter = activeFilters.find((filter) => ["typing", "quality", "advanced", "archive"].includes(filter.type));
    return `
      <section class="database-mobile-workflow" aria-label="手机样本巡检">
        <div class="database-mobile-workflow-head">
          <div>
            <span>样本巡检</span>
            <strong>主数据库</strong>
          </div>
          <button class="database-mobile-icon-action" type="button" data-mobile-drawer-open="actions" aria-label="打开操作抽屉">
            <span class="material-symbols-outlined" aria-hidden="true">more_horiz</span>
          </button>
        </div>
        <label class="database-mobile-search">
          <span class="material-symbols-outlined" aria-hidden="true">search</span>
          <input data-mobile-search-input value="${escapeAttr(state.search || "")}" placeholder="搜索样本、任务、物种、用户">
        </label>
        <div class="database-mobile-quick-actions" role="group" aria-label="手机样本操作">
          <button class="database-action-button database-action-button-primary" type="button" data-mobile-drawer-open="actions" data-mobile-action-focus="local-import">本地导入</button>
          <button class="database-action-button database-action-button-subtle" type="button" data-mobile-drawer-open="actions">更多操作</button>
        </div>
        <div class="database-mobile-state-row" aria-label="当前样本状态">
          <span>匹配 ${formatNumber(totalMatched)}</span>
          <span>${escapeHtml(sortLabel())}</span>
          ${selectedCount ? `<span class="is-selected">${state.selectedAllMatching ? `已选全部 ${formatNumber(selectedCount)}` : `已选 ${formatNumber(selectedCount)}`}</span>` : ""}
          ${firstTypingFilter ? `<span>${escapeHtml(firstTypingFilter.label)}</span>` : ""}
        </div>
        <div class="database-mobile-filter-row">
          <button class="database-mobile-filter-button" type="button" data-mobile-drawer-open="filters">
            <span class="material-symbols-outlined" aria-hidden="true">tune</span>
            <b>筛选</b>
            ${activeFilters.length ? `<em>${activeFilters.length}</em>` : ""}
          </button>
          <button class="database-mobile-filter-button" type="button" data-mobile-drawer-open="actions">
            <span class="material-symbols-outlined" aria-hidden="true">bolt</span>
            <b>操作</b>
          </button>
        </div>
        ${activeFilters.length ? `
          <div class="database-mobile-active-filters" aria-label="当前筛选">
            ${activeFilters.slice(0, 4).map((filter) => `
              <button type="button" data-clear-table-filter="${escapeAttr(filter.type)}" data-filter-key="${escapeAttr(filter.key || "")}">
                ${escapeHtml(filter.label)}
                <b aria-hidden="true">×</b>
              </button>
            `).join("")}
            ${activeFilters.length > 4 ? `<button type="button" data-mobile-drawer-open="filters">+${activeFilters.length - 4}</button>` : ""}
          </div>
        ` : ""}
      </section>
    `;
  }
  
  function renderDatabaseMobileCard(record) {
    const metaTone = record.metadata_completion_tone || "warning";
    const metaClass = metaTone === "success" ? "is-success" : metaTone === "danger" ? "is-danger" : "is-warning";
    const analysisLocked = isSampleAnalysisLocked(record.sample_key);
    const canSelect = record.can_edit && !analysisLocked;
    const isSelected = state.selectedAllMatching || state.selectedSampleKeys.has(record.sample_key);
    const mobileState = mobileSampleActionState(record);
    const typing = [record.mlst_st ? `ST ${record.mlst_st}` : "", record.serotype_result || record.serotype || ""].filter(Boolean).join(" / ") || "未分型";
    const species = record.species_name || record.mlst_species_name || FIXED_SPECIES_NAME;
    const genomeId = record.genome_id || record.sample_alias || record.sample_key || "";
    const source = [record.sample_source || record.country || "来源未填", record.collection_date || ""].filter(Boolean).join(" · ");
    const lengthValue = record.total_length || record.genome_length;
    const qualityMetrics = [
      lengthValue ? `${sampleResultReadableBp(lengthValue) || lengthValue}` : "",
      formatPercentMetric(record.completeness) ? `完整性 ${formatPercentMetric(record.completeness)}` : "",
      formatPercentMetric(record.contamination) ? `污染 ${formatPercentMetric(record.contamination)}` : "",
    ].filter(Boolean);
    const factSummary = [
      source,
      qualityMetrics.join(" · ") || "质量未填写",
    ].filter(Boolean).join(" ｜ ");
    const riskNote = mobileState.note || "";
    return `
      <article class="database-mobile-card ${isSelected ? "is-selected" : ""} is-${escapeAttr(mobileState.key)}">
        <div class="database-mobile-card-top">
          <div class="database-mobile-card-main">
            <span>${escapeHtml(genomeId || "样本编号未填")}</span>
            <strong>${escapeHtml(record.sample_name || "-")}</strong>
          </div>
          <div class="database-mobile-statuses" aria-label="样本状态">
            <b class="database-analysis-status-badge ${escapeAttr(mobileState.badgeClass)}">${escapeHtml(mobileState.label)}</b>
            <b class="database-metadata-status-badge ${metaClass}">${escapeHtml(record.metadata_completion_label || "未评估")}</b>
          </div>
        </div>
        <div class="database-mobile-typing-line" aria-label="关键分型">
          <span>${escapeHtml(typing)}</span>
          <b>${escapeHtml(species)}</b>
        </div>
        <p class="database-mobile-card-summary">${escapeHtml(factSummary)}</p>
        ${riskNote ? `<p class="database-mobile-card-note is-${escapeAttr(mobileState.key)}">${escapeHtml(riskNote)}</p>` : ""}
        <div class="database-mobile-card-actions">
          <button class="database-action-button database-action-button-primary database-mobile-result-button ${escapeAttr(mobileState.buttonClass)}" type="button" data-action="results" data-key="${escapeAttr(record.sample_key)}" ${mobileState.disabled ? "disabled" : ""}>${escapeHtml(mobileState.buttonLabel)}</button>
          ${canSelect ? `<label class="database-mobile-card-select"><input type="checkbox" data-select-sample data-key="${escapeAttr(record.sample_key)}" ${isSelected ? "checked" : ""} ${state.batchAnalysisPreviewing ? "disabled" : ""}><span>${isSelected ? "已选" : "选择"}</span></label>` : `<span class="database-mobile-card-select is-disabled" ${analysisLocked ? 'title="样本正在分析，暂不能批量操作"' : ""}>不可选</span>`}
          <button class="database-action-button database-action-button-subtle database-mobile-more-button" type="button" data-mobile-drawer-open="sample" data-mobile-sample-key="${escapeAttr(record.sample_key)}">更多</button>
        </div>
      </article>
    `;
  }
  
  function renderDatabaseMobileSelectionBar(selectedTotalCount) {
    if (!selectedTotalCount) return "";
    return `
      <div class="database-mobile-selection-bar" role="region" aria-label="已选样本操作">
        <strong>${state.selectedAllMatching ? `已选全部 ${formatNumber(selectedTotalCount)}` : `已选 ${formatNumber(selectedTotalCount)}`}</strong>
        <button class="database-action-button database-action-button-primary" type="button" data-mobile-drawer-open="actions" data-mobile-action-focus="batch">批量操作</button>
        <button class="database-action-button database-action-button-subtle" type="button" data-mobile-clear-selection>清除</button>
      </div>
    `;
  }
  
  function renderDatabaseMobileDrawer(context = {}) {
    const drawer = state.mobileDatabaseDrawer || {};
    if (!drawer.mode) return "";
    const mode = drawer.mode;
    const sample = mode === "sample" ? (state.records || []).find((record) => record.sample_key === drawer.sampleKey) : null;
    const title = mode === "filters" ? "筛选样本" : mode === "sample" ? "样本操作" : "样本操作";
    return `
      <div class="database-mobile-drawer-layer" data-mobile-drawer-layer>
        <button class="database-mobile-drawer-backdrop" type="button" data-mobile-drawer-close aria-label="关闭操作抽屉"></button>
        <section class="database-mobile-drawer" role="dialog" aria-modal="true" aria-label="${escapeAttr(title)}">
          <div class="database-mobile-drawer-handle" aria-hidden="true"></div>
          <header class="database-mobile-drawer-head">
            <div>
              <span>${mode === "filters" ? "巡检条件" : mode === "sample" ? "单样本" : "工作台"}</span>
              <strong>${escapeHtml(title)}</strong>
            </div>
            <button type="button" data-mobile-drawer-close aria-label="关闭">×</button>
          </header>
          ${mode === "filters" ? renderDatabaseMobileFilterDrawer(context.activeFilters || []) : mode === "sample" ? renderDatabaseMobileSampleActionDrawer(sample) : renderDatabaseMobileActionDrawer(context)}
        </section>
      </div>
    `;
  }
  
  function renderDatabaseMobileActionDrawer(context = {}) {
    const selectedTotalCount = Number(context.selectedTotalCount || 0);
    const explicitSelectedCount = Number(context.explicitSelectedCount || 0);
    const selectedHasAnalysisLocked = Boolean(context.selectedHasAnalysisLocked);
    const batchAnalyzeDisabled = Boolean(context.batchAnalyzeDisabled);
    const batchDeleteDisabled = Boolean(context.batchDeleteDisabled);
    const treeDisabled = state.batchAnalysisPreviewing || (state.selectedAllMatching ? selectedTotalCount < 3 : explicitSelectedCount < 3);
    const geneDisabled = state.batchAnalysisPreviewing || state.selectedAllMatching || !explicitSelectedCount;
    const isAdmin = state.currentUser?.role === "admin";
    const deleteHint = batchDeleteDisabled
      ? state.selectedAllMatching
        ? "批量删除只支持明确勾选的样本，不能删除全部匹配结果。"
        : selectedHasAnalysisLocked
          ? "所选样本包含分析中的任务，暂不能删除。"
          : "先明确勾选样本后才能删除。"
      : `将删除已明确勾选的 ${formatNumber(explicitSelectedCount)} 条样本。`;
    return `
      <div class="database-mobile-drawer-body">
        <section class="database-mobile-drawer-section">
          <h4>导入与刷新</h4>
          <div class="database-mobile-drawer-grid">
            <button class="database-mobile-drawer-action is-primary" type="button" data-mobile-existing-click="open-local-import-modal">本地导入</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-existing-click="open-batch-import-modal">批量导入</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-refresh>刷新列表</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-existing-click="open-database-field-template">字段模板</button>
            ${isAdmin ? `<button class="database-mobile-drawer-action" type="button" data-mobile-existing-click="open-database-release-modal">发布版本</button>` : ""}
          </div>
        </section>
        <section class="database-mobile-drawer-section">
          <h4>批量处理</h4>
          <p>${selectedTotalCount ? `当前已选择 ${formatNumber(selectedTotalCount)} 条样本。` : "先在样本卡上勾选，再执行批量处理。"}</p>
          <div class="database-mobile-drawer-grid">
            <button class="database-mobile-drawer-action is-primary" type="button" data-mobile-batch-action="analyze" ${batchAnalyzeDisabled ? "disabled" : ""}>批量分析</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-batch-action="complete" ${state.batchAnalysisPreviewing || selectedHasAnalysisLocked || (state.selectedAllMatching ? selectedTotalCount < 1 : !explicitSelectedCount) ? "disabled" : ""}>批量修改</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-batch-action="export" ${state.batchAnalysisPreviewing || (!selectedTotalCount && !Number(context.totalMatched || 0)) ? "disabled" : ""}>科研导出</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-batch-action="tree" ${treeDisabled ? "disabled" : ""}>构建树</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-batch-action="gene" ${geneDisabled ? "disabled" : ""}>基因邻域</button>
          </div>
        </section>
        <section class="database-mobile-drawer-section">
          <h4>视图与队列</h4>
          <div class="database-mobile-drawer-grid">
            <button class="database-mobile-drawer-action" type="button" data-mobile-drawer-open="filters">保存/恢复筛选</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-clear-selection ${selectedTotalCount ? "" : "disabled"}>清除选择</button>
          </div>
        </section>
        <section class="database-mobile-drawer-section database-mobile-danger-section">
          <h4>危险操作</h4>
          <p>${escapeHtml(deleteHint)}</p>
          <button class="database-mobile-drawer-action is-danger" type="button" data-mobile-batch-action="delete" ${batchDeleteDisabled ? "disabled" : ""}>批量删除</button>
        </section>
      </div>
    `;
  }
  
  function renderDatabaseMobileFilterDrawer(activeFilters = []) {
    const advancedCount = normalizedAdvancedFilterState().conditions.length;
    const quickFilters = [
      { key: "analysis-pending", label: "未分析", active: state.archiveFilter === "__analysis_pending__" },
      { key: "missing-required", label: "缺关键字段", active: state.archiveFilter === "__missing_required__" },
      { key: "complete", label: "主档完整", active: state.archiveFilter === "__complete__" },
      { key: "typing", label: "ST / 血清群", active: Boolean(state.typingFilters?.mlstSt || state.typingFilters?.serotype), opensDrawer: true },
    ];
    return `
      <div class="database-mobile-drawer-body">
        <section class="database-mobile-drawer-section">
          <h4>常用筛选</h4>
          <div class="database-mobile-quick-filter-grid">
            ${quickFilters.map((item) => `
              <button class="${item.active ? "active" : ""}" type="button" data-mobile-quick-filter="${escapeAttr(item.key)}">
                ${escapeHtml(item.label)}
              </button>
            `).join("")}
          </div>
        </section>
        <section class="database-mobile-drawer-section">
          <h4>核心筛选</h4>
          <div class="database-mobile-filter-grid">
            <label><span>主档筛选</span><select data-mobile-filter-field="archiveFilter">
              <option value="" ${state.archiveFilter ? "" : "selected"}>全部样本</option>
              <option value="__analysis_pending__" ${state.archiveFilter === "__analysis_pending__" ? "selected" : ""}>未进行 FASTA 分析</option>
              <option value="__complete__" ${state.archiveFilter === "__complete__" ? "selected" : ""}>主档完整</option>
              <option value="__missing_recommended__" ${state.archiveFilter === "__missing_recommended__" ? "selected" : ""}>缺推荐项</option>
              <option value="__missing_required__" ${state.archiveFilter === "__missing_required__" ? "selected" : ""}>缺关键字段</option>
            </select></label>
            <label><span>ST</span><input data-mobile-filter-field="mlstSt" value="${escapeAttr(state.typingFilters?.mlstSt || "")}" placeholder="74"></label>
            <label><span>血清型</span><input data-mobile-filter-field="serotype" value="${escapeAttr(state.typingFilters?.serotype || "")}" placeholder="B"></label>
            <label><span>完整性 ≥</span><input data-mobile-filter-field="completenessMin" value="${escapeAttr(state.qualityFilters?.completenessMin || "")}" inputmode="decimal" placeholder="95"></label>
            <label><span>污染率 ≤</span><input data-mobile-filter-field="contaminationMax" value="${escapeAttr(state.qualityFilters?.contaminationMax || "")}" inputmode="decimal" placeholder="5"></label>
          </div>
        </section>
        <section class="database-mobile-drawer-section">
          <h4>高级与队列</h4>
          <p>${advancedCount ? `已有 ${advancedCount} 个高级组合条件。` : "高级组合筛选和课题队列保留在桌面工作台原逻辑中，手机端先显示摘要与入口。"}</p>
          <div class="database-mobile-drawer-grid">
            <button class="database-mobile-drawer-action" type="button" data-mobile-reveal-panel="database-advanced-filter-builder">高级筛选</button>
            <button class="database-mobile-drawer-action" type="button" data-mobile-reveal-panel="database-cohort-view-bar">视图与课题队列</button>
          </div>
        </section>
        ${activeFilters.length ? `
          <section class="database-mobile-drawer-section">
            <h4>已启用</h4>
            <div class="database-mobile-filter-list">
              ${activeFilters.map((filter) => `
                <button type="button" data-clear-table-filter="${escapeAttr(filter.type)}" data-filter-key="${escapeAttr(filter.key || "")}">
                  <span>${escapeHtml(filter.label)}</span>
                  <b aria-hidden="true">×</b>
                </button>
              `).join("")}
            </div>
          </section>
        ` : ""}
        <footer class="database-mobile-drawer-footer">
          <button class="database-action-button database-action-button-subtle" type="button" data-clear-table-filter="all" ${activeFilters.length ? "" : "disabled"}>清除筛选</button>
          <button class="database-action-button database-action-button-primary" type="button" data-mobile-apply-filters>应用筛选</button>
        </footer>
      </div>
    `;
  }
  
  function renderDatabaseMobileSampleActionDrawer(record) {
    if (!record) {
      return `<div class="database-mobile-drawer-body"><div class="database-empty-state compact">样本不存在或已刷新。</div></div>`;
    }
    const canAnalyze = record.can_edit && record.final_fasta_path;
    const analysisLocked = isSampleAnalysisLocked(record.sample_key);
    const mobileState = mobileSampleActionState(record);
    return `
      <div class="database-mobile-drawer-body">
        <section class="database-mobile-drawer-sample">
          <span>${escapeHtml(record.genome_id || record.sample_alias || record.sample_key || "")}</span>
          <strong>${escapeHtml(record.sample_name || "-")}</strong>
        </section>
        <section class="database-mobile-drawer-section">
          <h4>样本动作</h4>
          <div class="database-mobile-drawer-grid">
            <button class="database-mobile-drawer-action is-primary ${escapeAttr(mobileState.buttonClass)}" type="button" data-action="results" data-key="${escapeAttr(record.sample_key)}" ${mobileState.disabled ? "disabled" : ""}>${escapeHtml(mobileState.buttonLabel)}</button>
            <button class="database-mobile-drawer-action" type="button" data-action="edit" data-key="${escapeAttr(record.sample_key)}" ${analysisLocked ? "disabled" : ""}>编辑主档</button>
            ${canAnalyze ? `<button class="database-mobile-drawer-action" type="button" data-action="analyze" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>分析 FASTA</button>` : ""}
            ${record.can_submit_to_main ? `<button class="database-mobile-drawer-action" type="button" data-action="submit" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>提交主库</button>` : ""}
            ${record.can_delete ? `<button class="database-mobile-drawer-action is-danger" type="button" data-action="delete" data-key="${escapeAttr(record.sample_key)}" ${analysisLocked ? "disabled" : ""}>删除样本</button>` : ""}
          </div>
        </section>
      </div>
    `;
  }
  
  function openDatabaseMobileDrawer(mode = "actions", payload = {}) {
    lockDatabaseMobileDrawerScroll();
    state.mobileDatabaseDrawer = {
      mode,
      sampleKey: payload.sampleKey || "",
    };
    renderRecords();
    syncDatabaseMobileDrawerScrollLock();
  }
  
  function closeDatabaseMobileDrawer(options = {}) {
    state.mobileDatabaseDrawer = { mode: "", sampleKey: "" };
    if (options.render !== false) renderRecords();
    unlockDatabaseMobileDrawerScroll();
  }
  
  function lockDatabaseMobileDrawerScroll() {
    if (!isMobileViewport() || state.mobileDatabaseDrawerScrollLocked) return;
    const scroller = mobileDatabaseScrollContainer();
    state.mobileDatabaseDrawerScrollTop = Number(scroller?.scrollTop || 0);
    state.mobileDatabaseDrawerScrollLocked = true;
    syncDatabaseMobileDrawerScrollLock();
  }
  
  function unlockDatabaseMobileDrawerScroll() {
    const scrollTop = Math.max(0, Number(state.mobileDatabaseDrawerScrollTop || 0));
    state.mobileDatabaseDrawerScrollLocked = false;
    syncDatabaseMobileDrawerScrollLock();
    const scroller = mobileDatabaseScrollContainer();
    if (scroller) scroller.scrollTop = scrollTop;
  }
  
  function syncDatabaseMobileDrawerScrollLock() {
    const locked = Boolean(
      isMobileViewport()
      && state.mobileDatabaseDrawerScrollLocked
      && state.mobileDatabaseDrawer?.mode,
    );
    document.body.classList.toggle("database-mobile-drawer-open", locked);
    const scroller = mobileDatabaseScrollContainer();
    scroller?.classList.toggle("is-mobile-drawer-locked", locked);
  }
  
  function setMobileArchiveFilter(value) {
    state.archiveFilter = value;
    const archive = $("#database-archive-filter-select");
    if (archive) archive.value = value;
  }
  
  function applyMobileQuickFilter(key) {
    if (key === "typing") {
      openDatabaseMobileDrawer("filters");
      window.setTimeout(() => {
        const input = document.querySelector('[data-mobile-filter-field="mlstSt"]') || document.querySelector('[data-mobile-filter-field="serotype"]');
        input?.focus();
      }, 0);
      return;
    }
    const value = ({
      "analysis-pending": "__analysis_pending__",
      "missing-required": "__missing_required__",
      complete: "__complete__",
    })[key] || "";
    setMobileArchiveFilter(state.archiveFilter === value ? "" : value);
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    closeDatabaseMobileDrawer({ render: false });
    loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  }
  
  function handleMobileBatchAction(action) {
    closeDatabaseMobileDrawer({ render: false });
    if (action === "analyze") {
      analyzeSelectedSamples();
      return;
    }
    if (action === "complete") {
      openBatchCompleteModal();
      return;
    }
    if (action === "delete") {
      openBatchDeleteModal();
      return;
    }
    if (action === "export") {
      exportResearchCohortPackage();
      return;
    }
    if (action === "tree") {
      openTreeModalForSelection();
      return;
    }
    if (action === "gene") {
      openGeneNeighborhoodModalForSelection();
    }
  }
  
  function applyMobileDatabaseFilters(container) {
    const fieldValue = (key) => String(container.querySelector(`[data-mobile-filter-field="${CSS.escape(key)}"]`)?.value || "").trim();
    state.archiveFilter = fieldValue("archiveFilter");
    state.typingFilters = {
      mlstSt: fieldValue("mlstSt"),
      serotype: fieldValue("serotype"),
    };
    state.qualityFilters = {
      completenessMin: fieldValue("completenessMin"),
      contaminationMax: fieldValue("contaminationMax"),
    };
    const archive = $("#database-archive-filter-select");
    if (archive) archive.value = state.archiveFilter;
    setValue("database-mlst-st-filter", state.typingFilters.mlstSt);
    setValue("database-serotype-filter", state.typingFilters.serotype);
    setValue("database-completeness-min", state.qualityFilters.completenessMin);
    setValue("database-contamination-max", state.qualityFilters.contaminationMax);
    clearDatabaseSelection();
    resetDatabaseTableWindow();
    closeDatabaseMobileDrawer({ render: false });
    loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
  }
  
  function mobileDatabaseScrollContainer() {
    return $(".app-content");
  }
  
  function rememberMobileDatabaseScroll() {
    if (!isMobileViewport()) return;
    state.mobileDatabaseListScrollTop = Number(mobileDatabaseScrollContainer()?.scrollTop || 0);
  }
  
  function restoreMobileDatabaseScrollIfNeeded() {
    if (!state.mobileDatabaseRestoreScroll || !isMobileViewport()) return;
    state.mobileDatabaseRestoreScroll = false;
    const scrollTop = Math.max(0, Number(state.mobileDatabaseListScrollTop || 0));
    window.setTimeout(() => {
      const scroller = mobileDatabaseScrollContainer();
      if (scroller) scroller.scrollTop = scrollTop;
    }, 0);
  }
  
  function revealMobileDatabasePanel(id) {
    const panel = document.getElementById(id);
    if (!panel) return;
    closeDatabaseMobileDrawer({ render: false });
    panel.classList.add("is-mobile-revealed");
    panel.querySelector("details")?.setAttribute("open", "");
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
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
    const selectableRecords = records.filter((record) => record.can_edit && !isSampleAnalysisLocked(record.sample_key));
    const selectedVisibleCount = selectableRecords.filter((record) => state.selectedSampleKeys.has(record.sample_key)).length;
    const explicitSelectedCount = state.selectedSampleKeys.size;
    const selectedTotalCount = state.selectedAllMatching ? totalMatched : explicitSelectedCount;
    const allVisibleSelected = state.selectedAllMatching || (selectableRecords.length > 0 && selectedVisibleCount === selectableRecords.length);
    const someVisibleSelected = !state.selectedAllMatching && selectedVisibleCount > 0 && selectedVisibleCount < selectableRecords.length;
    const selectedAnalysisRecords = state.selectedAllMatching ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.can_edit && record.final_fasta_path);
    const selectedRecords = state.selectedAllMatching ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
    const selectedHasAnalysisLocked = state.selectedAllMatching
      ? state.batchAnalyzing
      : selectedRecords.some((record) => isSampleAnalysisLocked(record.sample_key));
    const batchDeleteDisabled = state.batchAnalysisPreviewing || state.selectedAllMatching || !explicitSelectedCount || selectedHasAnalysisLocked;
    const batchDeleteTitle = state.selectedAllMatching
      ? "批量删除只支持明确勾选样本"
      : selectedHasAnalysisLocked
        ? "所选样本中包含正在分析的样本"
        : "删除明确勾选的样本";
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
    const mobileContext = {
      activeFilters,
      totalMatched,
      selectedTotalCount,
      explicitSelectedCount,
      selectedVisibleCount,
      selectedHasAnalysisLocked,
      batchAnalyzeDisabled,
      batchDeleteDisabled,
    };
  
    const tableShellHtml = `
      <div class="database-table-shell ${state.tableLoading ? "is-loading" : ""} ${selectedTotalCount ? "has-selection" : ""}">
        ${renderDatabaseMobileControlBar(renderedRecords, activeFilters, mobileContext)}
        <div class="database-table-statebar" aria-label="样本表控制台">
          <div class="database-table-statebar-context">
            <div class="database-table-statebar-main" aria-label="结果范围">
              <span class="queue-table-state-pill is-primary">主数据库</span>
              <span class="queue-table-state-pill">匹配 ${totalMatched} 条</span>
              ${paged ? `<span class="queue-table-state-pill">第 ${state.tablePage} / ${totalPages} 页 · 本页 ${renderedRecords.length} 条</span>` : ""}
            </div>
            ${renderCompactActiveFilters(activeFilters)}
          </div>
          <div class="database-table-statebar-actions">
            <div class="database-table-statebar-meta" aria-label="排序与选择状态">
              <span class="database-table-sort-label">排序：${escapeHtml(sortLabel())}</span>
              ${selectedTotalCount ? `<span class="queue-table-state-pill is-selected">${state.selectedAllMatching ? `已选全部匹配 ${selectedTotalCount} 条` : `已选 ${selectedTotalCount} 条${selectedVisibleCount !== selectedTotalCount ? ` · 当前页 ${selectedVisibleCount} 条` : ""}`}</span>` : ""}
            </div>
            <div class="database-batch-actions" aria-label="批量操作">
              <button id="database-batch-analyze-button" class="database-action-button database-action-button-primary" type="button" ${batchAnalyzeDisabled ? "disabled" : ""}>${batchAnalyzeLabel}</button>
              <button id="database-batch-complete-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || selectedHasAnalysisLocked || (state.selectedAllMatching ? selectedTotalCount < 1 : !explicitSelectedCount) ? "disabled" : ""} ${selectedHasAnalysisLocked ? 'title="所选样本中包含正在分析的样本"' : ""}>批量修改</button>
              <button id="database-research-export-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || (!selectedTotalCount && !totalMatched) ? "disabled" : ""}>科研导出</button>
              <button id="database-build-tree-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || (state.selectedAllMatching ? selectedTotalCount < 3 : explicitSelectedCount < 3) ? "disabled" : ""}>构建树</button>
              <button id="database-gene-neighborhood-button" class="database-action-button" type="button" ${state.batchAnalysisPreviewing || state.selectedAllMatching || !explicitSelectedCount ? "disabled" : ""}>基因邻域</button>
              <button id="database-batch-delete-button" class="database-action-button database-action-button-subtle is-danger" type="button" ${batchDeleteDisabled ? "disabled" : ""} title="${escapeAttr(batchDeleteTitle)}">批量删除</button>
              <button id="database-clear-selection-button" class="database-action-button database-action-button-subtle" type="button" ${state.batchAnalysisPreviewing || !selectedTotalCount ? "disabled" : ""}>清除选择</button>
            </div>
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
        ${renderDatabaseMobileList(renderedRecords, activeFilters)}
        ${paged ? renderDatabasePager(state.tablePage, totalPages, totalMatched) : ""}
        ${renderDatabaseMobileSelectionBar(selectedTotalCount)}
        ${renderDatabaseMobileDrawer(mobileContext)}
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
    $("#database-batch-delete-button")?.addEventListener("click", openBatchDeleteModal);
    $("#database-research-export-button")?.addEventListener("click", exportResearchCohortPackage);
    $("#database-build-tree-button")?.addEventListener("click", openTreeModalForSelection);
    $("#database-gene-neighborhood-button")?.addEventListener("click", openGeneNeighborhoodModalForSelection);
    $("#database-clear-selection-button")?.addEventListener("click", () => {
      clearDatabaseSelection();
      renderRecords();
    });
    container.querySelectorAll("[data-mobile-drawer-open]").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        const sampleKey = button.dataset.mobileSampleKey || "";
        openDatabaseMobileDrawer(button.dataset.mobileDrawerOpen || "actions", { sampleKey });
      });
    });
    container.querySelectorAll("[data-mobile-drawer-close], [data-mobile-drawer-layer]").forEach((element) => {
      element.addEventListener("click", (event) => {
        if (event.currentTarget !== event.target && !event.target.closest("[data-mobile-drawer-close]")) return;
        closeDatabaseMobileDrawer();
      });
    });
    container.querySelectorAll("[data-mobile-existing-click]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.mobileExistingClick || "");
        closeDatabaseMobileDrawer({ render: false });
        target?.click();
      });
    });
    container.querySelector("[data-mobile-refresh]")?.addEventListener("click", () => {
      closeDatabaseMobileDrawer({ render: false });
      loadAll();
    });
    container.querySelectorAll("[data-mobile-batch-action]").forEach((button) => {
      button.addEventListener("click", () => handleMobileBatchAction(button.dataset.mobileBatchAction));
    });
    container.querySelectorAll("[data-mobile-clear-selection]").forEach((button) => {
      button.addEventListener("click", () => {
        clearDatabaseSelection();
        closeDatabaseMobileDrawer({ render: false });
        renderRecords();
      });
    });
    container.querySelector("[data-mobile-apply-filters]")?.addEventListener("click", () => applyMobileDatabaseFilters(container));
    container.querySelectorAll("[data-mobile-quick-filter]").forEach((button) => {
      button.addEventListener("click", () => applyMobileQuickFilter(button.dataset.mobileQuickFilter || ""));
    });
    bindComposedInput(container.querySelector("[data-mobile-search-input]"), (input) => {
      state.search = input.value.trim().toLowerCase();
      const desktopSearch = $("#database-search");
      if (desktopSearch) desktopSearch.value = input.value;
      clearDatabaseSelection();
      resetDatabaseTableWindow();
      scheduleDatabaseTableLoad({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false });
    });
    container.querySelectorAll("[data-mobile-reveal-panel]").forEach((button) => {
      button.addEventListener("click", () => revealMobileDatabasePanel(button.dataset.mobileRevealPanel || ""));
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
    restoreMobileDatabaseScrollIfNeeded();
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
    state.heatmapGroupMode = normalizeHeatmapGroupMode(view.heatmapGroupMode);
    state.researchCompareMode = view.researchCompareMode || "mlst";
    $("#database-search").value = state.search;
    $("#database-archive-filter-select").value = state.archiveFilter;
    setValue("database-mlst-st-filter", state.typingFilters.mlstSt);
    setValue("database-serotype-filter", state.typingFilters.serotype);
    setValue("database-completeness-min", state.qualityFilters.completenessMin);
    setValue("database-contamination-max", state.qualityFilters.contaminationMax);
    renderAdvancedFilterBuilder();
    state.scope = "main";
    $$(".database-library-tab").forEach((item) => item.classList.toggle("active", item.dataset.databaseLibrary === "main"));
    try {
      await loadRecords({ preserveScroll: true, showLoading: false, refreshSummary: true, refreshFacets: false, redirectOnAuth: false });
    } catch (error) {
      if (error?.status === 401) {
        renderOperationError("视图恢复失败", "登录状态已过期，请重新登录后再恢复视图；当前页面不会自动跳转。");
        return;
      }
      throw error;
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
    const prefix = "主库";
    return [prefix, ...filters.slice(0, 2)].join(" · ") || `${prefix} · 全部样本`;
  }
  
  function cohortViewSummary() {
    const filters = tableActiveFilters();
    const scope = "主数据库";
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
      scope: "main",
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
    state.scope = "main";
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
    const prefix = "主库课题";
    if (!records.length) return `${prefix} · 待选择样本`;
    const topSt = topCategoricalValues(records, (record) => normalizeTypingLabel(record.mlst_st, "未分型"), 1)[0]?.label;
    const topSerotype = topCategoricalValues(records, (record) => normalizeTypingLabel(record.serotype_result, "未分型"), 1)[0]?.label;
    return [prefix, topSt, topSerotype].filter(Boolean).join(" · ");
  }
  
  async function loadResearchCohorts() {
    let data;
    try {
      data = await requestJson("/api/database/research-cohorts?scope=main", { silent: true, redirectOnAuth: false });
    } catch (error) {
      if (error?.status === 401) {
        state.savedResearchCohorts = [];
        renderCohortViews();
        return;
      }
      throw error;
    }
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
          silent: true,
          redirectOnAuth: false,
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
    updateDatabaseFilterPanelSummary();
    if (!button) return;
    const hasColumnFilters = Object.values(state.columnFilters || {}).some((value) => String(value || "").trim());
    const hasTypingFilters = Object.values(state.typingFilters || {}).some((value) => String(value || "").trim());
    const hasQualityFilters = Object.values(state.qualityFilters || {}).some((value) => String(value || "").trim());
    const hasAdvancedFilters = normalizedAdvancedFilterState().conditions.length > 0;
    const hasFilters = Boolean(state.search || state.archiveFilter || hasColumnFilters || hasTypingFilters || hasQualityFilters || hasAdvancedFilters);
    button.classList.toggle("hidden", !hasFilters);
  }

  function updateDatabaseFilterPanelSummary() {
    const summary = $("#database-filter-panel-summary");
    if (!summary) return;
    const labels = tableActiveFilters().map((filter) => filter.label.replace("：", " "));
    const visibleLabels = labels.slice(0, 4);
    const hiddenCount = labels.length - visibleLabels.length;
    summary.textContent = labels.length
      ? `${visibleLabels.join(" · ")}${hiddenCount > 0 ? ` · 另 ${hiddenCount} 项` : ""}`
      : "全部样本";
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
    container.querySelectorAll("[data-action]").forEach((button) => button.addEventListener("click", (event) => {
      if (button.closest(".database-mobile-drawer")) closeDatabaseMobileDrawer({ render: false });
      handleRecordAction(event);
    }));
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
        <span>科研导出、构建树、批量分析和批量修改都会由后端按当前筛选条件处理完整队列。</span>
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

  function renderCompactActiveFilters(filters) {
    if (!filters.length) {
      return `
        <div class="database-table-filter-console is-empty" aria-label="当前筛选条件">
          <span>全部样本</span>
        </div>
      `;
    }
    const visibleFilters = filters.slice(0, 4);
    const hiddenCount = filters.length - visibleFilters.length;
    return `
      <div class="database-table-filter-console" aria-label="当前筛选条件">
        <span class="database-table-filter-label">筛选</span>
        <div class="database-table-filter-chips">
          ${visibleFilters.map((filter) => `
            <button class="database-active-filter-chip" type="button" data-clear-table-filter="${escapeAttr(filter.type)}" data-filter-key="${escapeAttr(filter.key || "")}">
              <span>${escapeHtml(filter.label)}</span>
              <b aria-hidden="true">×</b>
            </button>
          `).join("")}
          ${hiddenCount > 0 ? `<span class="database-active-filter-more">另 ${hiddenCount} 项</span>` : ""}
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
    const analysisLocked = isSampleAnalysisLocked(record.sample_key);
    const canSelect = record.can_edit && !analysisLocked;
    const lockTitle = analysisLocked ? 'title="样本正在分析，完成或停止后可操作"' : "";
    const isSelected = state.selectedAllMatching || state.selectedSampleKeys.has(record.sample_key);
    const analyzed = hasFastaAnalysis(record);
    const genomeIdentity = record.genome_id || record.sample_alias || record.sample_key || "";
    const lengthValue = record.total_length || record.genome_length;
    const sequenceMetrics = [
      lengthValue ? (sampleResultReadableBp(lengthValue) || lengthValue) : "",
      metric("Q30", record.q30_rate),
    ].filter(Boolean);
    const qualityMetrics = [
      metric("Comp", formatPercentMetric(record.completeness)),
      metric("Contam", formatPercentMetric(record.contamination)),
    ].filter(Boolean);
    const typingLabel = [record.mlst_st, record.serotype_result].filter(Boolean).join(" / ") || "-";
    const missingSummary = record.metadata_missing_summary || "";
    return `
      <tr>
        <td data-cell-role="selection" data-label="选择">
          ${canSelect ? `<label class="database-row-select"><input type="checkbox" data-select-sample data-key="${escapeAttr(record.sample_key)}" ${isSelected ? "checked" : ""} ${state.batchAnalysisPreviewing ? "disabled" : ""}><span>选择</span></label>` : `<span class="database-row-select-placeholder" ${analysisLocked ? 'title="样本正在分析，暂不能批量操作"' : ""}>-</span>`}
        </td>
        <td class="database-cell-primary" data-label="样本">
          <div class="database-sample-identity">
            <strong title="${escapeAttr(record.sample_name || "-")}">${escapeHtml(record.sample_name || "-")}</strong>
            <span title="${escapeAttr(genomeIdentity)}">${escapeHtml(genomeIdentity)}</span>
          </div>
        </td>
        <td data-label="物种 / 类型">
          <div class="database-site-cell">
            <strong>${escapeHtml(record.species_name || record.mlst_species_name || "-")}</strong>
            <span>${escapeHtml(pathogenLabel(record.pathogen_type))}</span>
          </div>
        </td>
        <td data-label="分型与质量">
          <div class="database-typing-quality-cell">
            <strong>${escapeHtml(typingLabel)}</strong>
            ${sequenceMetrics.length ? `<span class="database-sequence-metrics">${sequenceMetrics.map((item) => `<b>${escapeHtml(item)}</b>`).join("")}</span>` : ""}
            <span class="database-quality-metrics ${qualityMetrics.length ? "" : "is-missing"}">${qualityMetrics.length ? qualityMetrics.map((item) => `<b>${escapeHtml(item)}</b>`).join("") : `<b>质量未填写</b>`}</span>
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
              <b class="database-analysis-status-badge ${analysisLocked ? "is-running" : analyzed ? "is-success" : "is-pending"}">${analysisLocked ? "分析中" : analyzed ? "已分析" : "未分析"}</b>
            </div>
            <span class="database-metadata-summary" title="${escapeAttr(missingSummary)}">${escapeHtml(missingSummary)}</span>
          </div>
        </td>
        <td data-cell-role="actions" data-label="操作">
          <div class="database-row-actions">
            <button class="database-action-button database-action-button-primary" type="button" data-action="results" data-key="${escapeAttr(record.sample_key)}">结果</button>
            <button class="database-action-button database-action-button-subtle" type="button" data-action="edit" data-key="${escapeAttr(record.sample_key)}" ${analysisLocked ? "disabled" : ""} ${lockTitle}>编辑</button>
            ${(canAnalyze || record.can_submit_to_main || record.can_delete) ? `
              <details class="action-dropdown database-row-more">
                <summary class="database-action-button database-action-button-subtle" role="button" aria-label="更多操作" title="更多操作">•••</summary>
                <div class="action-dropdown-menu">
                  ${canAnalyze ? `<button class="action-dropdown-item" type="button" data-action="analyze" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>分析 FASTA</button>` : ""}
                  ${record.can_submit_to_main ? `<button class="action-dropdown-item" type="button" data-action="submit" data-key="${escapeAttr(record.sample_key)}" ${state.batchAnalyzing ? "disabled" : ""}>提交主库</button>` : ""}
                  ${record.can_delete ? `<button class="action-dropdown-item is-danger" type="button" data-action="delete" data-key="${escapeAttr(record.sample_key)}" ${analysisLocked ? "disabled" : ""} ${lockTitle}>删除样本</button>` : ""}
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
      renderOperationError("批量修改失败", "请先选择至少一个可编辑样本。");
      return;
    }
    $("#database-batch-complete-form")?.reset();
    resetBatchCompleteProgress();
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
      renderOperationError("批量修改失败", "请先选择至少一个可编辑样本。");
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
      renderOperationError("批量修改失败", "请至少填写一个要批量更新的字段。");
      return;
    }
    const form = $("#database-batch-complete-form");
    const submit = form?.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    renderBatchCompleteProgress({
      stage: "正在批量修改主档",
      detail: usesFilteredSelection ? "按当前筛选条件写入所有匹配样本" : selectedRecords.slice(0, 3).map((record) => record.sample_name || record.sample_key).join("、"),
      total: selectedCount,
      indeterminate: true,
      result: "正在写入",
    });
    try {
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
      renderBatchCompleteProgress({
        stage: "修改完成",
        detail: "样本主档已更新，正在刷新列表",
        completed: Number(result.updated_count || 0),
        total: Number(result.selected_count || selectedCount),
        result: `已更新 ${result.updated_count || 0}`,
      });
      closeModal($("#database-batch-complete-modal"));
      renderOperationResult(
        "批量修改完成",
        `已更新 ${result.updated_count || 0} / ${result.selected_count || selectedCount} 个样本。`,
      );
      await loadRecords({ preserveScroll: true });
    } finally {
      if (submit) submit.disabled = false;
    }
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
  
  function openBatchDeleteModal() {
    if (state.selectedAllMatching) {
      renderOperationError("批量删除失败", "批量删除只支持明确勾选样本，请取消“全部匹配”后逐项勾选。");
      return;
    }
    const selectedKeys = [...state.selectedSampleKeys];
    if (!selectedKeys.length) {
      renderOperationError("批量删除失败", "请先勾选至少一个要删除的样本。");
      return;
    }
    const selectedRecords = state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
    const lockedRecords = selectedRecords.filter((record) => isSampleAnalysisLocked(record.sample_key));
    if (lockedRecords.length) {
      renderOperationError("批量删除失败", "所选样本中包含正在分析的样本，请等待分析结束后再删除。");
      return;
    }
    state.pendingBatchDeleteSamples = selectedKeys;
    const knownNames = selectedRecords.map((record) => record.sample_name || record.genome_id || record.sample_key).filter(Boolean);
    const previewNames = knownNames.slice(0, 6);
    const hiddenCount = Math.max(0, selectedKeys.length - previewNames.length);
    $("#database-batch-delete-count").textContent = `${selectedKeys.length} 个样本`;
    $("#database-batch-delete-list").textContent = previewNames.length
      ? `${previewNames.join("、")}${hiddenCount ? ` 等 ${selectedKeys.length} 个` : ""}`
      : `已明确勾选 ${selectedKeys.length} 个样本`;
    const hasMain = selectedRecords.some((record) => record.library_scope === "main");
    $("#database-batch-delete-scope").textContent = hasMain
      ? "将从主数据库中删除这些记录；如样本属于已发布版本，历史版本快照仍可用于审计和回退。"
      : "将从当前样本库中删除这些记录；删除后需要重新导入才能恢复到当前列表。";
    openModal($("#database-batch-delete-modal"));
  }
  
  async function confirmBatchDeleteSamples(event) {
    event.preventDefault();
    const sampleKeys = [...(state.pendingBatchDeleteSamples || [])].filter(Boolean);
    if (!sampleKeys.length) return;
    const button = $("#confirm-database-batch-delete");
    if (button) {
      button.disabled = true;
      button.textContent = "删除中...";
    }
    try {
      const result = await requestJson("/api/database/samples/batch-delete", {
        method: "POST",
        body: { sample_keys: sampleKeys, selection_scope: "explicit" },
      });
      closeModal($("#database-batch-delete-modal"));
      state.pendingBatchDeleteSamples = [];
      clearDatabaseSelection();
      const skipped = result.skipped || [];
      const skippedDetails = skipped.slice(0, 6).map((item) => ({
        sample_name: item.sample_name || item.sample_key || "未命名样本",
        reason: item.reason || "未删除",
      }));
      renderOperationResult(
        skipped.length ? "批量删除完成，部分样本未删除" : "批量删除完成",
        `已删除 ${result.deleted_count || 0} / ${result.selected_count || sampleKeys.length} 个样本。`,
        skippedDetails,
      );
      showToast(`已删除 ${result.deleted_count || 0} 个样本`);
      await loadRecords({ preserveScroll: true, showLoading: false, tableOnly: true });
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "确认批量删除";
      }
    }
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

  Object.assign(runtime, {
    loadAll,
    loadRecords,
    buildSampleQueryPayload,
    nextFrame,
    captureDatabaseScrollSnapshot,
    restoreDatabaseScrollSnapshot,
    renderDatabaseLoading,
    filteredRecords,
    matchesColumnFilters,
    sortRecords,
    tableSortValue,
    compareSortValues,
    parseComparableNumber,
    hasFastaAnalysis,
    fastaAnalysisMetaValue,
    fastaAnalysisStatusLabel,
    renderAnalysisResultCard,
    shouldVirtualizeDatabaseTable,
    databaseVirtualWindow,
    renderDatabaseVirtualBody,
    renderDatabaseMobileList,
    mobileSampleActionState,
    renderDatabaseMobileControlBar,
    renderDatabaseMobileCard,
    renderDatabaseMobileSelectionBar,
    renderDatabaseMobileDrawer,
    renderDatabaseMobileActionDrawer,
    renderDatabaseMobileFilterDrawer,
    renderDatabaseMobileSampleActionDrawer,
    openDatabaseMobileDrawer,
    closeDatabaseMobileDrawer,
    lockDatabaseMobileDrawerScroll,
    unlockDatabaseMobileDrawerScroll,
    syncDatabaseMobileDrawerScrollLock,
    setMobileArchiveFilter,
    applyMobileQuickFilter,
    handleMobileBatchAction,
    applyMobileDatabaseFilters,
    mobileDatabaseScrollContainer,
    rememberMobileDatabaseScroll,
    restoreMobileDatabaseScrollIfNeeded,
    revealMobileDatabasePanel,
    renderDatabaseVirtualSpacer,
    renderRecords,
    renderCohortViews,
    saveCurrentCohortView,
    applySelectedCohortView,
    deleteSelectedCohortView,
    cohortViewSuggestedName,
    cohortViewSummary,
    loadCohortViews,
    persistCohortViews,
    saveCurrentResearchCohort,
    applySelectedResearchCohort,
    deleteSelectedResearchCohort,
    researchCohortSuggestedName,
    loadResearchCohorts,
    loadLocalResearchCohorts,
    migrateLocalResearchCohorts,
    renderSortableHeader,
    renderColumnFilterPopover,
    updateDatabaseClearFiltersButton,
    renderDatabaseEmptyRow,
    renderDatabaseLoadingRow,
    renderDatabaseTableOverlay,
    bindDatabaseTableRowEvents,
    bindDatabaseTableVirtualScroll,
    renderSelectedAllMatchingNotice,
    renderSelectAllMatchingPrompt,
    renderDatabasePager,
    resetDatabaseTableWindow,
    resetDatabaseTableScroll,
    renderActiveFilterStrip,
    tableActiveFilters,
    clearTableFilter,
    sortLabel,
    columnFilterLabel,
    archiveFilterLabel,
    renderRecordRow,
    analyzeSelectedSamples,
    startBatchAnalysisPreviewPolling,
    stopBatchAnalysisPreviewPolling,
    pollBatchAnalysisPreview,
    batchAnalysisConfirmLabel,
    batchAnalysisSelectionToken,
    filteredSelectionToken,
    renderSelectedResearchWorkbench,
    selectedResearchSummary,
    selectedResearchSignal,
    topCategoricalValues,
    renderInlineTopTags,
    formatPercent,
    renderBatchAnalysisPrecheckProgress,
    renderBatchAnalysisPreview,
    groupBatchAnalysisPreviewItems,
    openBatchCompleteModal,
    submitBatchCompleteForm,
    batchCompleteMetadataItems,
    metadataBatchItem,
    openBatchDeleteModal,
    confirmBatchDeleteSamples,
    exportResearchCohortPackage,
    pollDatabaseExportJob,
    researchCohortTable,
    researchFastaManifest,
    researchGeneHitsLongTable,
    researchAmrMutationsLongTable,
    researchLongBase,
    researchGroupComparisonTables,
    researchTopItemsForRecords,
    researchTopMutationsForRecords,
    researchCandidateSignal,
    sampleCollectionYear,
    researchCohortReadme,
    researchVariableDictionary,
    variableSource,
    variableResearchUse,
    variableMissingNote,
    metadataValue,
    researchHitListValue,
    researchGeneValue,
    researchGeneList,
    researchMutationValue,
    researchMutationList,
    stripUiSummarySuffix,
    splitResearchList,
  });
}

export function linkFeaturesSamplesWorkbench(runtime) {
  state = runtime.state;
  FALLBACK_NM_TYPING_KNOWLEDGE = runtime.FALLBACK_NM_TYPING_KNOWLEDGE;
  FIXED_SPECIES_NAME = runtime.FIXED_SPECIES_NAME;
  FIXED_PATHOGEN_TYPE = runtime.FIXED_PATHOGEN_TYPE;
  FIXED_SAMPLE_TYPE = runtime.FIXED_SAMPLE_TYPE;
  FIXED_SUSPECTED_SYNDROME = runtime.FIXED_SUSPECTED_SYNDROME;
  FIXED_METADATA = runtime.FIXED_METADATA;
  DATABASE_TABLE_PAGE_SIZE = runtime.DATABASE_TABLE_PAGE_SIZE;
  DATABASE_TABLE_VIRTUAL_MIN_ROWS = runtime.DATABASE_TABLE_VIRTUAL_MIN_ROWS;
  DATABASE_TABLE_VIRTUAL_ROW_HEIGHT = runtime.DATABASE_TABLE_VIRTUAL_ROW_HEIGHT;
  DATABASE_TABLE_VIRTUAL_OVERSCAN = runtime.DATABASE_TABLE_VIRTUAL_OVERSCAN;
  DATABASE_FILTER_DEBOUNCE_MS = runtime.DATABASE_FILTER_DEBOUNCE_MS;
  DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY = runtime.DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY;
  DISMISSED_DATABASE_OPERATION_STORAGE_KEY = runtime.DISMISSED_DATABASE_OPERATION_STORAGE_KEY;
  DISMISSED_TASK_CENTER_STORAGE_KEY = runtime.DISMISSED_TASK_CENTER_STORAGE_KEY;
  DATABASE_ADVANCED_FILTER_FIELDS = runtime.DATABASE_ADVANCED_FILTER_FIELDS;
  DATABASE_ADVANCED_FILTER_OPS = runtime.DATABASE_ADVANCED_FILTER_OPS;
  $ = runtime.$;
  $$ = runtime.$$;
  isMobileViewport = runtime.isMobileViewport;
  NAV_SECTIONS = runtime.NAV_SECTIONS;
  HASH_ALIASES = runtime.HASH_ALIASES;
  GENE_CLUSTER_PALETTE = runtime.GENE_CLUSTER_PALETTE;
  TREE_RUNS_CACHE_KEY = runtime.TREE_RUNS_CACHE_KEY;
  isGlobalAdmin = runtime.isGlobalAdmin;
  isGroupAdmin = runtime.isGroupAdmin;
  isAnalystUser = runtime.isAnalystUser;
  canManageTreeItem = runtime.canManageTreeItem;
  currentRoleLabel = runtime.currentRoleLabel;
  currentTreeRunsCacheKey = runtime.currentTreeRunsCacheKey;
  clearDatabaseSelection = runtime.clearDatabaseSelection;
  setText = runtime.setText;
  setupInformationArchitecture = runtime.setupInformationArchitecture;
  bindChrome = runtime.bindChrome;
  resolveIATarget = runtime.resolveIATarget;
  activateMainTab = runtime.activateMainTab;
  activateIAView = runtime.activateIAView;
  renderIARoleAccess = runtime.renderIARoleAccess;
  activateTabFromHash = runtime.activateTabFromHash;
  bindDatabasePanel = runtime.bindDatabasePanel;
  activateDatabaseSection = runtime.activateDatabaseSection;
  bindModals = runtime.bindModals;
  bindOpenClose = runtime.bindOpenClose;
  bindComposedInput = runtime.bindComposedInput;
  scheduleDatabaseTableLoad = runtime.scheduleDatabaseTableLoad;
  bindForms = runtime.bindForms;
  bindTypingFilterInput = runtime.bindTypingFilterInput;
  bindQualityFilterInput = runtime.bindQualityFilterInput;
  bindAdvancedFilterBuilder = runtime.bindAdvancedFilterBuilder;
  addAdvancedFilterCondition = runtime.addAdvancedFilterCondition;
  updateAdvancedFilterCondition = runtime.updateAdvancedFilterCondition;
  renderAdvancedFilterBuilder = runtime.renderAdvancedFilterBuilder;
  renderAdvancedFilterConditionRow = runtime.renderAdvancedFilterConditionRow;
  normalizedAdvancedFilterState = runtime.normalizedAdvancedFilterState;
  advancedFilterUiState = runtime.advancedFilterUiState;
  advancedFilterField = runtime.advancedFilterField;
  advancedFilterOp = runtime.advancedFilterOp;
  advancedFilterValuePlaceholder = runtime.advancedFilterValuePlaceholder;
  advancedFilterSuggestions = runtime.advancedFilterSuggestions;
  advancedFilterFacetKey = runtime.advancedFilterFacetKey;
  mergeAdvancedFilterSuggestedValue = runtime.mergeAdvancedFilterSuggestedValue;
  advancedFilterFields = runtime.advancedFilterFields;
  loadUsers = runtime.loadUsers;
  loadTemplates = runtime.loadTemplates;
  renderStatsLoading = runtime.renderStatsLoading;
  loadGovernance = runtime.loadGovernance;
  loadKnowledge = runtime.loadKnowledge;
  ensureKnowledgeLoaded = runtime.ensureKnowledgeLoaded;
  renderKnowledgeLoading = runtime.renderKnowledgeLoading;
  loadPubmlstJobSnapshot = runtime.loadPubmlstJobSnapshot;
  updatePubmlstKnowledge = runtime.updatePubmlstKnowledge;
  cancelPubmlstJob = runtime.cancelPubmlstJob;
  createPubmlstSnapshot = runtime.createPubmlstSnapshot;
  saveNmTypingReview = runtime.saveNmTypingReview;
  restorePubmlstSnapshot = runtime.restorePubmlstSnapshot;
  setPubmlstVersionActionsBusy = runtime.setPubmlstVersionActionsBusy;
  deletePubmlstSnapshot = runtime.deletePubmlstSnapshot;
  deleteFoldedPubmlstSnapshots = runtime.deleteFoldedPubmlstSnapshots;
  startPubmlstJobPolling = runtime.startPubmlstJobPolling;
  stopPubmlstJobPolling = runtime.stopPubmlstJobPolling;
  pollPubmlstJob = runtime.pollPubmlstJob;
  isPubmlstJobActive = runtime.isPubmlstJobActive;
  syncPubmlstButtonState = runtime.syncPubmlstButtonState;
  renderPubmlstJobProgress = runtime.renderPubmlstJobProgress;
  pubmlstJobTitle = runtime.pubmlstJobTitle;
  pubmlstPhaseLabel = runtime.pubmlstPhaseLabel;
  pubmlstJobDetails = runtime.pubmlstJobDetails;
  renderUser = runtime.renderUser;
  renderGovernanceChrome = runtime.renderGovernanceChrome;
  renderPhylogenyChrome = runtime.renderPhylogenyChrome;
  renderGeneNeighborhoodChrome = runtime.renderGeneNeighborhoodChrome;
  updateSessionFromSidebar = runtime.updateSessionFromSidebar;
  renderUserManagement = runtime.renderUserManagement;
  renderMobileUserAccessDashboard = runtime.renderMobileUserAccessDashboard;
  renderMobileAccessKpi = runtime.renderMobileAccessKpi;
  renderMobileManagedUserCard = runtime.renderMobileManagedUserCard;
  renderMobileSelfAccountCard = runtime.renderMobileSelfAccountCard;
  renderManagedUserCard = runtime.renderManagedUserCard;
  setUserManagementFormMode = runtime.setUserManagementFormMode;
  prepareCreateUserModal = runtime.prepareCreateUserModal;
  openEditUserModal = runtime.openEditUserModal;
  openSelfAccountModal = runtime.openSelfAccountModal;
  submitManagedUserForm = runtime.submitManagedUserForm;
  deleteManagedUser = runtime.deleteManagedUser;
  confirmDeleteManagedUser = runtime.confirmDeleteManagedUser;
  renderAnalysisResultsWorkspace = runtime.renderAnalysisResultsWorkspace;
  ensureAnalysisResultsList = runtime.ensureAnalysisResultsList;
  renderMobileAnalysisHub = runtime.renderMobileAnalysisHub;
  renderMobileAnalysisResultCards = runtime.renderMobileAnalysisResultCards;
  renderMobileAnalysisResultCard = runtime.renderMobileAnalysisResultCard;
  bindMobileAnalysisWorkspace = runtime.bindMobileAnalysisWorkspace;
  ensureMobileTaskCenter = runtime.ensureMobileTaskCenter;
  treeMobileStatusText = runtime.treeMobileStatusText;
  geneNeighborhoodMobileRunText = runtime.geneNeighborhoodMobileRunText;
  renderMobilePhylogenyTaskCenter = runtime.renderMobilePhylogenyTaskCenter;
  renderMobileTreeRunCard = runtime.renderMobileTreeRunCard;
  bindMobilePhylogenyTaskCenter = runtime.bindMobilePhylogenyTaskCenter;
  renderMobileGeneNeighborhoodTaskCenter = runtime.renderMobileGeneNeighborhoodTaskCenter;
  renderMobileGeneRunCard = runtime.renderMobileGeneRunCard;
  bindMobileGeneNeighborhoodTaskCenter = runtime.bindMobileGeneNeighborhoodTaskCenter;
  openGeneNeighborhoodRun = runtime.openGeneNeighborhoodRun;
  ensureMobileGeneNeighborhoodViewer = runtime.ensureMobileGeneNeighborhoodViewer;
  mobileGeneNeighborhoodRows = runtime.mobileGeneNeighborhoodRows;
  renderMobileGeneNeighborhoodViewer = runtime.renderMobileGeneNeighborhoodViewer;
  renderMobileGeneNeighborhoodViewerControls = runtime.renderMobileGeneNeighborhoodViewerControls;
  renderMobileGeneNeighborhoodSampleView = runtime.renderMobileGeneNeighborhoodSampleView;
  renderMobileGeneNeighborhoodCompareView = runtime.renderMobileGeneNeighborhoodCompareView;
  mobileGeneNeighborhoodLegend = runtime.mobileGeneNeighborhoodLegend;
  bindMobileGeneNeighborhoodViewer = runtime.bindMobileGeneNeighborhoodViewer;
  closeMobileGeneNeighborhoodViewer = runtime.closeMobileGeneNeighborhoodViewer;
  renderMobileAnalysisDrawer = runtime.renderMobileAnalysisDrawer;
  rememberMobileAnalysisScroll = runtime.rememberMobileAnalysisScroll;
  restoreMobileAnalysisScrollIfNeeded = runtime.restoreMobileAnalysisScrollIfNeeded;
  openTreeModalForSelection = runtime.openTreeModalForSelection;
  treeFilteredSelectionSummary = runtime.treeFilteredSelectionSummary;
  resetTreeParameters = runtime.resetTreeParameters;
  loadTreeParameterTemplates = runtime.loadTreeParameterTemplates;
  persistTreeParameterTemplates = runtime.persistTreeParameterTemplates;
  normalizeTreeParameterTemplates = runtime.normalizeTreeParameterTemplates;
  normalizeTreeTemplateConfig = runtime.normalizeTreeTemplateConfig;
  currentTreeTemplateConfig = runtime.currentTreeTemplateConfig;
  renderTreeTemplateControls = runtime.renderTreeTemplateControls;
  syncTreeTemplateNameFromSelection = runtime.syncTreeTemplateNameFromSelection;
  saveTreeParameterTemplate = runtime.saveTreeParameterTemplate;
  applySelectedTreeParameterTemplate = runtime.applySelectedTreeParameterTemplate;
  deleteSelectedTreeParameterTemplate = runtime.deleteSelectedTreeParameterTemplate;
  applyTreeTemplateConfig = runtime.applyTreeTemplateConfig;
  createTreeTemplateId = runtime.createTreeTemplateId;
  defaultTreeAnnotationFields = runtime.defaultTreeAnnotationFields;
  treeAnnotationCatalog = runtime.treeAnnotationCatalog;
  treeGeneAnnotationFields = runtime.treeGeneAnnotationFields;
  treeAnnotationSourceRecords = runtime.treeAnnotationSourceRecords;
  treeRecordGenes = runtime.treeRecordGenes;
  pubmlstAlleleSummaryGenes = runtime.pubmlstAlleleSummaryGenes;
  normalizeTreeAnnotationFields = runtime.normalizeTreeAnnotationFields;
  renderTreeAnnotationControls = runtime.renderTreeAnnotationControls;
  handleTreeAnnotationPickerChange = runtime.handleTreeAnnotationPickerChange;
  handleTreeAnnotationListClick = runtime.handleTreeAnnotationListClick;
  currentTreeSelection = runtime.currentTreeSelection;
  defaultTreeLabel = runtime.defaultTreeLabel;
  safeTreeNamePart = runtime.safeTreeNamePart;
  treeCombinationLabel = runtime.treeCombinationLabel;
  clearTreePrecheckMessage = runtime.clearTreePrecheckMessage;
  renderTreePrecheckMessage = runtime.renderTreePrecheckMessage;
  submitTreeForm = runtime.submitTreeForm;
  confirmTreeBuild = runtime.confirmTreeBuild;
  resolveTreeBuildConfirmation = runtime.resolveTreeBuildConfirmation;
  mstDistanceSourceLabel = runtime.mstDistanceSourceLabel;
  openGeneNeighborhoodModalForSelection = runtime.openGeneNeighborhoodModalForSelection;
  loadGeneNeighborhoodGeneOptions = runtime.loadGeneNeighborhoodGeneOptions;
  submitGeneNeighborhoodForm = runtime.submitGeneNeighborhoodForm;
  renderGeneNeighborhoodMessage = runtime.renderGeneNeighborhoodMessage;
  renderGeneNeighborhood = runtime.renderGeneNeighborhood;
  rerenderGeneNeighborhoodInPlace = runtime.rerenderGeneNeighborhoodInPlace;
  geneNeighborhoodFlipKey = runtime.geneNeighborhoodFlipKey;
  geneNeighborhoodRowKey = runtime.geneNeighborhoodRowKey;
  syncGeneNeighborhoodFlipState = runtime.syncGeneNeighborhoodFlipState;
  geneNeighborhoodRowDisplayName = runtime.geneNeighborhoodRowDisplayName;
  renderGeneNeighborhoodRowActionBar = runtime.renderGeneNeighborhoodRowActionBar;
  renderGeneNeighborhoodFocusControls = runtime.renderGeneNeighborhoodFocusControls;
  bindGeneNeighborhoodRowActions = runtime.bindGeneNeighborhoodRowActions;
  applyGeneNeighborhoodRowAlias = runtime.applyGeneNeighborhoodRowAlias;
  createGeneNeighborhoodRun = runtime.createGeneNeighborhoodRun;
  upsertGeneNeighborhoodRun = runtime.upsertGeneNeighborhoodRun;
  renderGeneNeighborhoodRuns = runtime.renderGeneNeighborhoodRuns;
  filterGeneNeighborhoodRuns = runtime.filterGeneNeighborhoodRuns;
  deleteGeneNeighborhoodRun = runtime.deleteGeneNeighborhoodRun;
  geneNeighborhoodSortLabel = runtime.geneNeighborhoodSortLabel;
  applyDefaultGeneNeighborhoodCenter = runtime.applyDefaultGeneNeighborhoodCenter;
  loadGeneNeighborhoodRuns = runtime.loadGeneNeighborhoodRuns;
  saveGeneNeighborhoodRuns = runtime.saveGeneNeighborhoodRuns;
  defaultGeneNeighborhoodTitle = runtime.defaultGeneNeighborhoodTitle;
  geneNeighborhoodDisplayTitle = runtime.geneNeighborhoodDisplayTitle;
  syncGeneNeighborhoodTitleFromCenter = runtime.syncGeneNeighborhoodTitleFromCenter;
  sortedGeneNeighborhoodRows = runtime.sortedGeneNeighborhoodRows;
  buildGeneNeighborhoodSvg = runtime.buildGeneNeighborhoodSvg;
  isGeneNeighborhoodCenterGene = runtime.isGeneNeighborhoodCenterGene;
  geneNeighborhoodFocusBounds = runtime.geneNeighborhoodFocusBounds;
  normalizedGeneNeighborhoodFocusStyle = runtime.normalizedGeneNeighborhoodFocusStyle;
  updateGeneNeighborhoodFocusStyle = runtime.updateGeneNeighborhoodFocusStyle;
  applyGeneNeighborhoodFocusStroke = runtime.applyGeneNeighborhoodFocusStroke;
  updateGeneNeighborhoodFocusReadouts = runtime.updateGeneNeighborhoodFocusReadouts;
  scheduleGeneNeighborhoodFocusRerender = runtime.scheduleGeneNeighborhoodFocusRerender;
  clampNumber = runtime.clampNumber;
  geneNeighborhoodDomainPadding = runtime.geneNeighborhoodDomainPadding;
  renderGeneNeighborhoodLinks = runtime.renderGeneNeighborhoodLinks;
  geneNeighborhoodLinkLabel = runtime.geneNeighborhoodLinkLabel;
  geneNeighborhoodExplicitBlastLinkMap = runtime.geneNeighborhoodExplicitBlastLinkMap;
  geneNeighborhoodExplicitLinkKeys = runtime.geneNeighborhoodExplicitLinkKeys;
  geneNeighborhoodBlastEvidence = runtime.geneNeighborhoodBlastEvidence;
  geneNeighborhoodExplicitEvidence = runtime.geneNeighborhoodExplicitEvidence;
  geneNeighborhoodGeneLinkKeys = runtime.geneNeighborhoodGeneLinkKeys;
  geneNeighborhoodHitEvidence = runtime.geneNeighborhoodHitEvidence;
  geneNeighborhoodBestHitForGene = runtime.geneNeighborhoodBestHitForGene;
  parseNumericPercent = runtime.parseNumericPercent;
  formatBlastIdentity = runtime.formatBlastIdentity;
  geneNeighborhoodIdentityThreshold = runtime.geneNeighborhoodIdentityThreshold;
  arrowPath = runtime.arrowPath;
  bindGeneNeighborhoodTooltip = runtime.bindGeneNeighborhoodTooltip;
  ensureGeneNeighborhoodTooltip = runtime.ensureGeneNeighborhoodTooltip;
  showGeneNeighborhoodTooltip = runtime.showGeneNeighborhoodTooltip;
  moveGeneNeighborhoodTooltip = runtime.moveGeneNeighborhoodTooltip;
  uniqueGeneProducts = runtime.uniqueGeneProducts;
  isGenericGeneProduct = runtime.isGenericGeneProduct;
  renderGeneClusterLegend = runtime.renderGeneClusterLegend;
  renderGeneNeighborhoodSuggestions = runtime.renderGeneNeighborhoodSuggestions;
  geneNeighborhoodOptions = runtime.geneNeighborhoodOptions;
  filterGeneNeighborhoodOptions = runtime.filterGeneNeighborhoodOptions;
  toggleGeneNeighborhoodExport = runtime.toggleGeneNeighborhoodExport;
  exportGeneNeighborhood = runtime.exportGeneNeighborhood;
  geneNeighborhoodExportSourceSvg = runtime.geneNeighborhoodExportSourceSvg;
  buildGeneNeighborhoodExportSvg = runtime.buildGeneNeighborhoodExportSvg;
  geneNeighborhoodExportLegend = runtime.geneNeighborhoodExportLegend;
  svgTextNode = runtime.svgTextNode;
  truncateMiddle = runtime.truncateMiddle;
  truncateText = runtime.truncateText;
  startTreeJobPolling = runtime.startTreeJobPolling;
  stopTreeJobPolling = runtime.stopTreeJobPolling;
  pollTreeJob = runtime.pollTreeJob;
  isTreeJobActive = runtime.isTreeJobActive;
  loadActiveTreeJob = runtime.loadActiveTreeJob;
  cancelTreeJob = runtime.cancelTreeJob;
  renderTreeJobProgress = runtime.renderTreeJobProgress;
  renderTreeJobCard = runtime.renderTreeJobCard;
  stageLabel = runtime.stageLabel;
  restoreCachedTreeRuns = runtime.restoreCachedTreeRuns;
  cacheTreeRuns = runtime.cacheTreeRuns;
  latestTreeRunAsJob = runtime.latestTreeRunAsJob;
  renderTreeOverviewFromState = runtime.renderTreeOverviewFromState;
  renderTreeRuns = runtime.renderTreeRuns;
  filterTreeRuns = runtime.filterTreeRuns;
  loadTreeRuns = runtime.loadTreeRuns;
  renderTreeRunCard = runtime.renderTreeRunCard;
  deleteTreeRun = runtime.deleteTreeRun;
  formatTreeRunTime = runtime.formatTreeRunTime;
  updateTreeModeUI = runtime.updateTreeModeUI;
  renderTreeLocusSuggestions = runtime.renderTreeLocusSuggestions;
  treeLocusOptions = runtime.treeLocusOptions;
  recommendedTreeLoci = runtime.recommendedTreeLoci;
  filterTreeLoci = runtime.filterTreeLoci;
  loadLatestAnalysisJob = runtime.loadLatestAnalysisJob;
  startAnalysisJobPolling = runtime.startAnalysisJobPolling;
  stopAnalysisJobPolling = runtime.stopAnalysisJobPolling;
  pollAnalysisJob = runtime.pollAnalysisJob;
  isAnalysisJobActive = runtime.isAnalysisJobActive;
  analysisLockedSampleKeys = runtime.analysisLockedSampleKeys;
  isSampleAnalysisLocked = runtime.isSampleAnalysisLocked;
  renderTaskCenterCard = runtime.renderTaskCenterCard;
  bindAnalysisJobControlButtons = runtime.bindAnalysisJobControlButtons;
  controlAnalysisJob = runtime.controlAnalysisJob;
  updateAnalysisJobInline = runtime.updateAnalysisJobInline;
  renderAnalysisJobProgress = runtime.renderAnalysisJobProgress;
  handleRecordAction = runtime.handleRecordAction;
  renderAnalysisPreviewResult = runtime.renderAnalysisPreviewResult;
  openDeleteSampleModal = runtime.openDeleteSampleModal;
  confirmDeleteSample = runtime.confirmDeleteSample;
  openSampleAnalysisResult = runtime.openSampleAnalysisResult;
  openSampleAnalysisDetail = runtime.openSampleAnalysisDetail;
  closeSampleAnalysisDetail = runtime.closeSampleAnalysisDetail;
  renderSampleAnalysisResult = runtime.renderSampleAnalysisResult;
  scrollMobileSampleResultIntoView = runtime.scrollMobileSampleResultIntoView;
  renderMobileTypingDashboard = runtime.renderMobileTypingDashboard;
  renderMobileMlstEvidence = runtime.renderMobileMlstEvidence;
  renderMobileCgmlstEvidence = runtime.renderMobileCgmlstEvidence;
  renderCgmlstV3Summary = runtime.renderCgmlstV3Summary;
  sampleCgmlstStatusLabel = runtime.sampleCgmlstStatusLabel;
  renderSampleMetric = runtime.renderSampleMetric;
  renderSerotypeIssue = runtime.renderSerotypeIssue;
  renderNmTypingInterpretation = runtime.renderNmTypingInterpretation;
  buildClientNmTypingInterpretation = runtime.buildClientNmTypingInterpretation;
  normalizeClientSt = runtime.normalizeClientSt;
  normalizeClientSerogroup = runtime.normalizeClientSerogroup;
  maxClientNmRisk = runtime.maxClientNmRisk;
  nmTypingRiskLabel = runtime.nmTypingRiskLabel;
  nmTypingRiskTone = runtime.nmTypingRiskTone;
  buildClientNmSummary = runtime.buildClientNmSummary;
  renderSampleResultInsightCards = runtime.renderSampleResultInsightCards;
  renderSampleStatusBadge = runtime.renderSampleStatusBadge;
  sampleResultReadableBp = runtime.sampleResultReadableBp;
  renderAlleleStrip = runtime.renderAlleleStrip;
  renderTypingEvidenceSummary = runtime.renderTypingEvidenceSummary;
  sampleResultLocusRows = runtime.sampleResultLocusRows;
  cleanLocusValue = runtime.cleanLocusValue;
  cleanAlleleValue = runtime.cleanAlleleValue;
  sampleResultLocusCategory = runtime.sampleResultLocusCategory;
  sampleResultEvidenceLevel = runtime.sampleResultEvidenceLevel;
  sampleResultCoverageDisplay = runtime.sampleResultCoverageDisplay;
  renderLocusTypingCards = runtime.renderLocusTypingCards;
  sampleResultEvidenceTone = runtime.sampleResultEvidenceTone;
  renderMiniBars = runtime.renderMiniBars;
  renderResultTable = runtime.renderResultTable;
  renderMobileResultEvidenceList = runtime.renderMobileResultEvidenceList;
  mobileEvidenceTitleKey = runtime.mobileEvidenceTitleKey;
  mobileEvidenceSubtitle = runtime.mobileEvidenceSubtitle;
  mobileEvidenceTone = runtime.mobileEvidenceTone;
  mobileEvidenceBadge = runtime.mobileEvidenceBadge;
  stripHtml = runtime.stripHtml;
  sampleResultCellHtml = runtime.sampleResultCellHtml;
  sampleResultFilterText = runtime.sampleResultFilterText;
  sampleResultFileRows = runtime.sampleResultFileRows;
  sampleResultReadableBytes = runtime.sampleResultReadableBytes;
  handleSampleResultAction = runtime.handleSampleResultAction;
  handleSampleResultFilter = runtime.handleSampleResultFilter;
  exportSampleAnalysisResultJson = runtime.exportSampleAnalysisResultJson;
  exportSampleAnalysisResultTable = runtime.exportSampleAnalysisResultTable;
  sampleAnalysisExportTable = runtime.sampleAnalysisExportTable;
  rowsToCsv = runtime.rowsToCsv;
  csvCell = runtime.csvCell;
  openSampleEditor = runtime.openSampleEditor;
  renderAnalysisMetadata = runtime.renderAnalysisMetadata;
  renderSampleResearchInterpretation = runtime.renderSampleResearchInterpretation;
  buildSampleResearchInterpretation = runtime.buildSampleResearchInterpretation;
  sampleResearchReadinessScore = runtime.sampleResearchReadinessScore;
  sampleResearchActions = runtime.sampleResearchActions;
  renderSampleEvidenceChain = runtime.renderSampleEvidenceChain;
  renderEvidenceMetric = runtime.renderEvidenceMetric;
  renderEvidenceItem = runtime.renderEvidenceItem;
  sampleLogMatches = runtime.sampleLogMatches;
  releaseContainsSample = runtime.releaseContainsSample;
  renderSampleStatic = runtime.renderSampleStatic;
  renderMetadataEditor = runtime.renderMetadataEditor;
  renderMetadataInput = runtime.renderMetadataInput;
  collectMetadata = runtime.collectMetadata;
  collectLocalImportPayload = runtime.collectLocalImportPayload;
  renderLocalFastaSelection = runtime.renderLocalFastaSelection;
  inferSampleNameFromFasta = runtime.inferSampleNameFromFasta;
  batchFastaFiles = runtime.batchFastaFiles;
  chunkBatchFastaFiles = runtime.chunkBatchFastaFiles;
  renderBatchImportProgress = runtime.renderBatchImportProgress;
  resetBatchImportProgress = runtime.resetBatchImportProgress;
  renderBatchCompleteProgress = runtime.renderBatchCompleteProgress;
  resetBatchCompleteProgress = runtime.resetBatchCompleteProgress;
  setBatchImportMode = runtime.setBatchImportMode;
  renderBatchFastaFolderSelection = runtime.renderBatchFastaFolderSelection;
  collectSampleEditPayload = runtime.collectSampleEditPayload;
  renderStats = runtime.renderStats;
  renderMobileSurveillanceDashboard = runtime.renderMobileSurveillanceDashboard;
  renderMobileSurveillanceKpi = runtime.renderMobileSurveillanceKpi;
  renderMobileSurveillanceInsightCards = runtime.renderMobileSurveillanceInsightCards;
  renderMobileTopSummaryCard = runtime.renderMobileTopSummaryCard;
  renderMobileSurveillanceMiniIssueList = runtime.renderMobileSurveillanceMiniIssueList;
  renderMobileSurveillanceSectionDrawer = runtime.renderMobileSurveillanceSectionDrawer;
  renderTypingStackedCharts = runtime.renderTypingStackedCharts;
  renderGenomeQualityDistributionChart = runtime.renderGenomeQualityDistributionChart;
  buildGenomeQualityDistribution = runtime.buildGenomeQualityDistribution;
  parseQualityNumber = runtime.parseQualityNumber;
  genomeQualityCategory = runtime.genomeQualityCategory;
  renderGenomeQualityDistributionSvg = runtime.renderGenomeQualityDistributionSvg;
  histogramBins = runtime.histogramBins;
  renderQualityTopHistogram = runtime.renderQualityTopHistogram;
  renderQualityRightHistogram = runtime.renderQualityRightHistogram;
  sampleQualityPoints = runtime.sampleQualityPoints;
  qualityAxisTicks = runtime.qualityAxisTicks;
  renderQualityInlineLegend = runtime.renderQualityInlineLegend;
  formatRatio = runtime.formatRatio;
  formatQualityValue = runtime.formatQualityValue;
  renderHighRiskCombinationPanel = runtime.renderHighRiskCombinationPanel;
  buildHighRiskCombinationMonitor = runtime.buildHighRiskCombinationMonitor;
  renderHighRiskComboItem = runtime.renderHighRiskComboItem;
  buildNmClusterSignals = runtime.buildNmClusterSignals;
  renderHighRiskClusterSignal = runtime.renderHighRiskClusterSignal;
  buildServerSummaryAlerts = runtime.buildServerSummaryAlerts;
  renderServerTopCard = runtime.renderServerTopCard;
  renderResearchQuestionPanel = runtime.renderResearchQuestionPanel;
  buildResearchQuestions = runtime.buildResearchQuestions;
  renderCohortQcPanel = runtime.renderCohortQcPanel;
  renderCohortQcIssueCard = runtime.renderCohortQcIssueCard;
  buildCohortQcIssues = runtime.buildCohortQcIssues;
  duplicateSampleGroups = runtime.duplicateSampleGroups;
  qcToneRank = runtime.qcToneRank;
  focusCohortQcIssue = runtime.focusCohortQcIssue;
  renderResearchComparePanel = runtime.renderResearchComparePanel;
  researchCompareConfig = runtime.researchCompareConfig;
  buildResearchCompareRows = runtime.buildResearchCompareRows;
  renderResearchCompareModeSwitch = runtime.renderResearchCompareModeSwitch;
  renderResearchCompareTags = runtime.renderResearchCompareTags;
  buildSurveillanceAlerts = runtime.buildSurveillanceAlerts;
  renderSurveillanceAlertStrip = runtime.renderSurveillanceAlertStrip;
  normalizeToneClass = runtime.normalizeToneClass;
  countValues = runtime.countValues;
  renderStackedTypingChart = runtime.renderStackedTypingChart;
  renderStackedTypingRow = runtime.renderStackedTypingRow;
  renderGeneHeatmap = runtime.renderGeneHeatmap;
  renderGeneHeatmapRow = runtime.renderGeneHeatmapRow;
  buildGeneHeatmapRows = runtime.buildGeneHeatmapRows;
  heatmapLevel = runtime.heatmapLevel;
  renderHeatmapModeSwitch = runtime.renderHeatmapModeSwitch;
  heatmapGroupValue = runtime.heatmapGroupValue;
  heatmapGroupModeLabel = runtime.heatmapGroupModeLabel;
  normalizeHeatmapGroupMode = runtime.normalizeHeatmapGroupMode;
  renderChartLegend = runtime.renderChartLegend;
  topGenes = runtime.topGenes;
  parseGeneList = runtime.parseGeneList;
  parseAmrMutationList = runtime.parseAmrMutationList;
  normalizeTypingLabel = runtime.normalizeTypingLabel;
  getRecordMeta = runtime.getRecordMeta;
  chartPalette = runtime.chartPalette;
  renderReport = runtime.renderReport;
  renderKnowledgeChrome = runtime.renderKnowledgeChrome;
  renderKnowledge = runtime.renderKnowledge;
  renderUserKnowledgeBoard = runtime.renderUserKnowledgeBoard;
  renderMobileKnowledgeDashboard = runtime.renderMobileKnowledgeDashboard;
  renderMobileKnowledgeStatus = runtime.renderMobileKnowledgeStatus;
  renderMobileKnowledgeEvidenceCards = runtime.renderMobileKnowledgeEvidenceCards;
  renderMobilePubmlstKnowledgeCard = runtime.renderMobilePubmlstKnowledgeCard;
  renderMobileTypingKnowledgeCard = runtime.renderMobileTypingKnowledgeCard;
  renderMobileAmrKnowledgeCard = runtime.renderMobileAmrKnowledgeCard;
  UserTypingKnowledgePage = runtime.UserTypingKnowledgePage;
  UserResistanceKnowledgePage = runtime.UserResistanceKnowledgePage;
  UserResistanceSiteTable = runtime.UserResistanceSiteTable;
  renderReadonlyAmrKnowledgeRow = runtime.renderReadonlyAmrKnowledgeRow;
  ReadonlySiteDetailDrawer = runtime.ReadonlySiteDetailDrawer;
  UserPubmlstReferencePage = runtime.UserPubmlstReferencePage;
  KnowledgeReadonlyNotice = runtime.KnowledgeReadonlyNotice;
  PubmlstOverview = runtime.PubmlstOverview;
  PubmlstVersionPanel = runtime.PubmlstVersionPanel;
  TypingKnowledgePage = runtime.TypingKnowledgePage;
  TypingKnowledgeReviewPanel = runtime.TypingKnowledgeReviewPanel;
  renderTypingMetric = runtime.renderTypingMetric;
  renderSerogroupCard = runtime.renderSerogroupCard;
  renderClonalComplexRow = runtime.renderClonalComplexRow;
  filterTypingKnowledgeItems = runtime.filterTypingKnowledgeItems;
  ResistanceSitePage = runtime.ResistanceSitePage;
  PageHeader = runtime.PageHeader;
  SearchFilterPanel = runtime.SearchFilterPanel;
  renderAmrFilterSelect = runtime.renderAmrFilterSelect;
  ActiveFilterTags = runtime.ActiveFilterTags;
  ResistanceSiteTable = runtime.ResistanceSiteTable;
  renderAmrSortableTh = runtime.renderAmrSortableTh;
  EvidenceBadge = runtime.EvidenceBadge;
  SourceLink = runtime.SourceLink;
  TablePagination = runtime.TablePagination;
  SiteDetailDrawer = runtime.SiteDetailDrawer;
  renderDetailSection = runtime.renderDetailSection;
  EditSiteModal = runtime.EditSiteModal;
  ImportModal = runtime.ImportModal;
  ImportStepBar = runtime.ImportStepBar;
  ImportModeSelector = runtime.ImportModeSelector;
  FileUploadBox = runtime.FileUploadBox;
  PasteTableInput = runtime.PasteTableInput;
  FieldMappingHelp = runtime.FieldMappingHelp;
  ImportValidationSummary = runtime.ImportValidationSummary;
  ImportPreviewTable = runtime.ImportPreviewTable;
  ImportResultPanel = runtime.ImportResultPanel;
  importStatusLabel = runtime.importStatusLabel;
  formatFileSize = runtime.formatFileSize;
  downloadAmrImportTemplate = runtime.downloadAmrImportTemplate;
  downloadAmrImportErrorReport = runtime.downloadAmrImportErrorReport;
  renderKnowledgeMetric = runtime.renderKnowledgeMetric;
  renderKnowledgeBar = runtime.renderKnowledgeBar;
  renderKnowledgeCountBar = runtime.renderKnowledgeCountBar;
  renderKnowledgeStatus = runtime.renderKnowledgeStatus;
  renderKnowledgeRow = runtime.renderKnowledgeRow;
  PubmlstFastaLink = runtime.PubmlstFastaLink;
  renderAmrKnowledgeRow = runtime.renderAmrKnowledgeRow;
  renderAmrRuleEditor = runtime.renderAmrRuleEditor;
  renderAmrEditorField = runtime.renderAmrEditorField;
  cloneAmrSiteRows = runtime.cloneAmrSiteRows;
  normalizeAmrSiteRow = runtime.normalizeAmrSiteRow;
  buildAmrFilterOptions = runtime.buildAmrFilterOptions;
  buildAmrEditorSuggestions = runtime.buildAmrEditorSuggestions;
  renderDatalist = runtime.renderDatalist;
  filterAmrSiteRows = runtime.filterAmrSiteRows;
  sortAmrSiteRows = runtime.sortAmrSiteRows;
  buildAmrActiveFilters = runtime.buildAmrActiveFilters;
  displayFilterOption = runtime.displayFilterOption;
  displayDrugName = runtime.displayDrugName;
  displayDrugClass = runtime.displayDrugClass;
  displayInterpretation = runtime.displayInterpretation;
  normalizeEvidence = runtime.normalizeEvidence;
  extractPmid = runtime.extractPmid;
  splitSourceEntries = runtime.splitSourceEntries;
  canonicalSourceUrl = runtime.canonicalSourceUrl;
  displaySourceId = runtime.displaySourceId;
  parseSourceInfo = runtime.parseSourceInfo;
  inferSourceType = runtime.inferSourceType;
  inferMutationType = runtime.inferMutationType;
  formatAmrDate = runtime.formatAmrDate;
  versionLabelFromDate = runtime.versionLabelFromDate;
  titleCase = runtime.titleCase;
  highlightText = runtime.highlightText;
  copyAmrSiteDraftRow = runtime.copyAmrSiteDraftRow;
  loadAmrImportFile = runtime.loadAmrImportFile;
  loadAmrImportDroppedFile = runtime.loadAmrImportDroppedFile;
  previewAmrImport = runtime.previewAmrImport;
  applyAmrImport = runtime.applyAmrImport;
  parseAmrImportText = runtime.parseAmrImportText;
  detectDelimitedSeparator = runtime.detectDelimitedSeparator;
  parseDelimitedTable = runtime.parseDelimitedTable;
  normalizeImportHeader = runtime.normalizeImportHeader;
  normalizeAmrImportRow = runtime.normalizeAmrImportRow;
  normalizeImportAssociation = runtime.normalizeImportAssociation;
  validateAmrImportRow = runtime.validateAmrImportRow;
  hasInvalidSourceUrl = runtime.hasInvalidSourceUrl;
  isValidUrl = runtime.isValidUrl;
  buildAmrImportSummary = runtime.buildAmrImportSummary;
  buildAmrImportRuleId = runtime.buildAmrImportRuleId;
  amrImportNaturalKey = runtime.amrImportNaturalKey;
  mergeAmrImportRows = runtime.mergeAmrImportRows;
  uniqueAmrRuleId = runtime.uniqueAmrRuleId;
  exportAmrSiteRows = runtime.exportAmrSiteRows;
  updateAmrSiteDraftField = runtime.updateAmrSiteDraftField;
  addAmrSiteDraftRow = runtime.addAmrSiteDraftRow;
  deleteAmrSiteDraftRow = runtime.deleteAmrSiteDraftRow;
  openAmrSiteEditor = runtime.openAmrSiteEditor;
  closeAmrSiteEditor = runtime.closeAmrSiteEditor;
  saveAmrSiteRules = runtime.saveAmrSiteRules;
  renderMiniReportCard = runtime.renderMiniReportCard;
  renderSubmissionsInline = runtime.renderSubmissionsInline;
  renderSubmissions = runtime.renderSubmissions;
  renderGovernanceBoard = runtime.renderGovernanceBoard;
  renderAdminGovernanceBoard = runtime.renderAdminGovernanceBoard;
  renderUserSubmissionBoard = runtime.renderUserSubmissionBoard;
  renderSubmissionStepList = runtime.renderSubmissionStepList;
  reviewedText = runtime.reviewedText;
  submittedText = runtime.submittedText;
  submissionStatusSummary = runtime.submissionStatusSummary;
  renderSubmissionSecondaryMeta = runtime.renderSubmissionSecondaryMeta;
  renderSubmissionIdentifiers = runtime.renderSubmissionIdentifiers;
  renderSubmissionStatusPanel = runtime.renderSubmissionStatusPanel;
  renderSubmissionMainPanel = runtime.renderSubmissionMainPanel;
  renderUserSubmissionRow = runtime.renderUserSubmissionRow;
  renderUserSubmissionEmptyState = runtime.renderUserSubmissionEmptyState;
  renderMobileGovernanceBoard = runtime.renderMobileGovernanceBoard;
  renderMobileGovernanceSummary = runtime.renderMobileGovernanceSummary;
  renderMobileGovernanceKpi = runtime.renderMobileGovernanceKpi;
  renderMobileReviewQueue = runtime.renderMobileReviewQueue;
  renderMobileReviewCard = runtime.renderMobileReviewCard;
  renderMobileReleaseCards = runtime.renderMobileReleaseCards;
  renderMobileReleaseCard = runtime.renderMobileReleaseCard;
  renderMobileVersionTimeline = runtime.renderMobileVersionTimeline;
  renderMobileVersionLogCard = runtime.renderMobileVersionLogCard;
  renderMobileUserSubmissionBoard = runtime.renderMobileUserSubmissionBoard;
  renderMobileUserSubmissionCard = runtime.renderMobileUserSubmissionCard;
  submissionStatusTone = runtime.submissionStatusTone;
  renderSubmissionCard = runtime.renderSubmissionCard;
  userSubmissionStatusMessage = runtime.userSubmissionStatusMessage;
  renderReleaseCard = runtime.renderReleaseCard;
  renderVersionTimeline = runtime.renderVersionTimeline;
  renderLogMetric = runtime.renderLogMetric;
  filteredVersionLogs = runtime.filteredVersionLogs;
  logTimeCutoff = runtime.logTimeCutoff;
  renderVersionLogCard = runtime.renderVersionLogCard;
  handleReviewAction = runtime.handleReviewAction;
  handleRestoreRelease = runtime.handleRestoreRelease;
  renderRestorePreview = runtime.renderRestorePreview;
  renderRestoreChangeList = runtime.renderRestoreChangeList;
  confirmRestoreRelease = runtime.confirmRestoreRelease;
  renderReleaseSummary = runtime.renderReleaseSummary;
  renderDictionary = runtime.renderDictionary;
  renderDictionaryMetric = runtime.renderDictionaryMetric;
  renderMetadataTemplateVersionPanel = runtime.renderMetadataTemplateVersionPanel;
  renderMetadataTemplateVersionItem = runtime.renderMetadataTemplateVersionItem;
  renderMobileFieldTemplateDashboard = runtime.renderMobileFieldTemplateDashboard;
  renderMobileTemplateVersionPanel = runtime.renderMobileTemplateVersionPanel;
  renderMobileTemplateVersionItem = runtime.renderMobileTemplateVersionItem;
  renderMobileDictionaryRow = runtime.renderMobileDictionaryRow;
  renderDictionaryRow = runtime.renderDictionaryRow;
  collectTemplateRows = runtime.collectTemplateRows;
  isTemplateRowVisibleForCollection = runtime.isTemplateRowVisibleForCollection;
  handleDictionaryAction = runtime.handleDictionaryAction;
  loadMetadataTemplateVersions = runtime.loadMetadataTemplateVersions;
  restoreMetadataTemplateVersion = runtime.restoreMetadataTemplateVersion;
  deleteMetadataTemplateVersion = runtime.deleteMetadataTemplateVersion;
  renderTemplateSaveStatus = runtime.renderTemplateSaveStatus;
  dictionaryRequirementClass = runtime.dictionaryRequirementClass;
  dictionaryTypeLabel = runtime.dictionaryTypeLabel;
  requestJson = runtime.requestJson;
  renderOperationResult = runtime.renderOperationResult;
  clearDatabaseOperationResult = runtime.clearDatabaseOperationResult;
  renderOperationError = runtime.renderOperationError;
  buildDatabaseOperationKey = runtime.buildDatabaseOperationKey;
  dismissDatabaseOperationResult = runtime.dismissDatabaseOperationResult;
  buildTaskCenterKey = runtime.buildTaskCenterKey;
  dismissTaskCenterCard = runtime.dismissTaskCenterCard;
  readStoredDismissedKey = runtime.readStoredDismissedKey;
  storeDismissedKey = runtime.storeDismissedKey;
  clearStoredDismissedKey = runtime.clearStoredDismissedKey;
  renderKnowledgeOperationResult = runtime.renderKnowledgeOperationResult;
  clearKnowledgeOperationResult = runtime.clearKnowledgeOperationResult;
  beginKnowledgeProgress = runtime.beginKnowledgeProgress;
  setKnowledgeProgress = runtime.setKnowledgeProgress;
  animateKnowledgeProgress = runtime.animateKnowledgeProgress;
  finishKnowledgeProgress = runtime.finishKnowledgeProgress;
  stopKnowledgeProgress = runtime.stopKnowledgeProgress;
  openModal = runtime.openModal;
  closeModal = runtime.closeModal;
  appConfirm = runtime.appConfirm;
  resolveAppConfirm = runtime.resolveAppConfirm;
  showToast = runtime.showToast;
  value = runtime.value;
  setValue = runtime.setValue;
  parseArray = runtime.parseArray;
  parseObject = runtime.parseObject;
  locationToText = runtime.locationToText;
  textToLocation = runtime.textToLocation;
  countBy = runtime.countBy;
  unique = runtime.unique;
  metric = runtime.metric;
  formatPercentMetric = runtime.formatPercentMetric;
  pathogenLabel = runtime.pathogenLabel;
  statusLabel = runtime.statusLabel;
  versionActionLabel = runtime.versionActionLabel;
  knowledgeStatusLabel = runtime.knowledgeStatusLabel;
  knowledgeStatusClass = runtime.knowledgeStatusClass;
  typingRiskLabel = runtime.typingRiskLabel;
  nmReviewStatusLabel = runtime.nmReviewStatusLabel;
  amrEvidenceClass = runtime.amrEvidenceClass;
  requirementLabel = runtime.requirementLabel;
  escapeHtml = runtime.escapeHtml;
  escapeAttr = runtime.escapeAttr;
  formatNumber = runtime.formatNumber;
  humanReadableBp = runtime.humanReadableBp;
  safeDownloadName = runtime.safeDownloadName;
  compactDateStamp = runtime.compactDateStamp;
  createZipBlob = runtime.createZipBlob;
  zipHeader = runtime.zipHeader;
  writeU16 = runtime.writeU16;
  writeU32 = runtime.writeU32;
  crc32 = runtime.crc32;
  downloadClientBlob = runtime.downloadClientBlob;
  formatDateTime = runtime.formatDateTime;
  bootstrap = runtime.bootstrap;
}
