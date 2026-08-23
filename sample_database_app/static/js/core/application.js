let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, loadAll, loadUsers, loadTemplates, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, renderStatsLoading, loadGovernance, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, renderUser, renderGovernanceChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, csvCell, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

let toggleSurveillanceReviewed, focusHighRiskSample, focusHighRiskMasterRecord, focusHighRiskBatch, focusHighRiskCluster;
let resetBatchFastaSelection, selectBatchFastaFiles, scanBatchFastaDrop;

export function installCoreApplication(runtime) {
  function clearDatabaseSelection() {
    state.selectedSampleKeys.clear();
    state.selectedAllMatching = false;
    state.pendingBatchAnalysisConfirmToken = "";
    state.pendingBatchAnalysisConfirmLabel = "";
  }

  function selectedDeliveryRecord({ requireAnalysis = false } = {}) {
    const selected = state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key));
    if (requireAnalysis) return selected.find((record) => hasFastaAnalysis(record)) || selected[0] || null;
    return selected[0] || null;
  }

  function bindDeliveryWorkflow() {
    $$(".delivery-workflow [data-delivery-action]").forEach((button) => {
      button.addEventListener("click", async () => {
        const action = button.dataset.deliveryAction;
        if (action === "local-import") {
          openModal($("#database-local-import-modal"));
          return;
        }
        if (action === "batch-import") {
          openModal($("#database-batch-import-modal"));
          return;
        }
        if (action === "focus-samples") {
          activateMainTab("database-tab");
          activateDatabaseSection("database-samples-panel");
          $("#database-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
          showToast("请在样本列表中勾选要分析或查看的样本");
          return;
        }
        if (action === "analyze") {
          await analyzeSelectedSamples();
          return;
        }
        if (action === "view-result") {
          const record = selectedDeliveryRecord({ requireAnalysis: true });
          if (!record?.sample_key) {
            renderOperationError("查看结果失败", "请先勾选一个已经分析或准备查看的样本。");
            return;
          }
          await openSampleAnalysisResult(record.sample_key, { returnTarget: "database-tab" });
          return;
        }
        if (action === "review-package") {
          const record = selectedDeliveryRecord({ requireAnalysis: true });
          if (!record?.sample_key) {
            renderOperationError("导出复核包失败", "请先勾选一个样本，再导出复核包。");
            return;
          }
          window.location.href = `/api/database/samples/${encodeURIComponent(record.sample_key)}/review-package`;
        }
      });
    });
  }
  
  function bindDatabasePanel() {
    $("#refresh-database-button")?.addEventListener("click", loadAll);
    $("#open-database-field-template")?.addEventListener("click", () => {
      $(".database-head-dropdown")?.removeAttribute("open");
      activateMainTab("field-template-view");
      renderDictionary();
      window.history.replaceState(null, "", "#field-template-view");
    });
    $("#return-database-from-template")?.addEventListener("click", () => {
      activateMainTab("database-tab");
      activateDatabaseSection("database-samples-panel");
      window.history.replaceState(null, "", "#database-tab");
    });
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
        state.scope = "main";
        clearDatabaseSelection();
        resetDatabaseTableWindow();
        $$(".database-library-tab").forEach((item) => item.classList.toggle("active", item.dataset.databaseLibrary === "main"));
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
    $("#database-filter-panel")?.addEventListener("toggle", (event) => {
      const stateText = event.currentTarget.querySelector(".database-filter-panel-state");
      if (stateText) stateText.textContent = event.currentTarget.open ? "收起" : "展开";
    });
    renderAdvancedFilterBuilder();
    bindAdvancedFilterBuilder();
    bindDeliveryWorkflow();
  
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
      const mobileKnowledgeSearch = event.target?.closest?.("[data-mobile-knowledge-search]");
      if (mobileKnowledgeSearch) {
        const searchScope = mobileKnowledgeSearch.dataset.mobileKnowledgeSearch || "pubmlst";
        const value = mobileKnowledgeSearch.value.trim().toLowerCase();
        if (searchScope === "typing") {
          state.nmTypingSearch = value;
        } else if (searchScope === "amr") {
          state.amrKnowledgeSearch = value;
        } else {
          state.knowledgeSearch = value;
        }
        renderKnowledge();
        return;
      }
      if (event.target?.id === "knowledge-locus-search") {
        state.knowledgeSearch = event.target.value.trim().toLowerCase();
      } else if (event.target?.id === "knowledge-amr-search") {
        state.amrKnowledgeSearch = event.target.value.trim().toLowerCase();
      } else if (event.target?.id === "knowledge-typing-search") {
        state.nmTypingSearch = event.target.value.trim().toLowerCase();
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
      const reviewNmTypingButton = event.target.closest("[data-nm-typing-review]");
      if (reviewNmTypingButton) {
        saveNmTypingReview(reviewNmTypingButton.dataset.nmTypingReview || "reviewed");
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
        state.heatmapGroupMode = normalizeHeatmapGroupMode(heatmapButton.dataset.heatmapGroupMode);
        renderStats();
        return;
      }
      const compareButton = event.target.closest("[data-research-compare-mode]");
      if (compareButton) {
        state.researchCompareMode = compareButton.dataset.researchCompareMode || "mlst";
        renderStats();
        return;
      }
      const reviewedToggleButton = event.target.closest("[data-high-risk-reviewed-toggle]");
      if (reviewedToggleButton) {
        state.showReviewedSurveillanceRisks = reviewedToggleButton.dataset.highRiskReviewedToggle === "1";
        renderStats();
        return;
      }
      const reviewButton = event.target.closest("[data-high-risk-review-toggle]");
      if (reviewButton) {
        toggleSurveillanceReviewed(reviewButton.dataset.highRiskReviewToggle);
        renderStats();
        return;
      }
      const sampleFocusButton = event.target.closest("[data-high-risk-sample-focus]");
      if (sampleFocusButton) {
        focusHighRiskSample(sampleFocusButton.dataset.highRiskSampleFocus);
        return;
      }
      const masterFocusButton = event.target.closest("[data-high-risk-master-focus]");
      if (masterFocusButton) {
        focusHighRiskMasterRecord(masterFocusButton.dataset.highRiskMasterFocus);
        return;
      }
      const batchFocusButton = event.target.closest("[data-high-risk-batch-focus]");
      if (batchFocusButton) {
        focusHighRiskBatch(batchFocusButton.dataset.highRiskBatchFocus);
        return;
      }
      const clusterFocusButton = event.target.closest("[data-high-risk-cluster-focus]");
      if (clusterFocusButton) {
        focusHighRiskCluster(clusterFocusButton.dataset.highRiskClusterFocus);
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
      renderLocalFastaSelection();
      renderMetadataEditor("#database-local-metadata-rows", []);
    });
    bindOpenClose("open-batch-import-modal", "database-batch-import-modal", ["close-database-batch-import-modal", "cancel-database-batch-import", "database-batch-import-backdrop"], () => {
      $("#database-batch-import-form")?.reset();
      resetBatchFastaSelection();
      setBatchImportMode($("#database_batch_fasta_folder") ? "folder" : "table");
      resetBatchImportProgress();
      clearBatchImportPreview();
    });
    ["close-database-batch-import-modal", "cancel-database-batch-import", "database-batch-import-backdrop"].forEach((id) => {
      $(`#${id}`)?.addEventListener("click", resetBatchFastaSelection);
    });
    bindOpenClose(null, "database-batch-complete-modal", ["close-database-batch-complete-modal", "cancel-database-batch-complete", "database-batch-complete-backdrop"]);
    bindOpenClose("open-database-release-modal", "database-release-modal", ["close-database-release-modal", "cancel-database-release", "database-release-backdrop"], renderReleaseSummary);
    bindOpenClose("open-database-release-modal-secondary", "database-release-modal", ["close-database-release-modal", "cancel-database-release", "database-release-backdrop"], renderReleaseSummary);
    bindOpenClose(null, "database-restore-modal", ["close-database-restore-modal", "cancel-database-restore", "database-restore-backdrop"]);
    bindOpenClose(null, "database-sample-modal", ["close-database-sample-modal", "cancel-database-sample", "database-sample-backdrop"]);
    bindOpenClose(null, "database-delete-modal", ["close-database-delete-modal", "cancel-database-delete", "database-delete-backdrop"]);
    bindOpenClose(null, "database-batch-delete-modal", ["close-database-batch-delete-modal", "cancel-database-batch-delete", "database-batch-delete-backdrop"]);
    bindOpenClose(null, "user-delete-modal", ["close-user-delete-modal", "cancel-user-delete", "user-delete-backdrop"]);
    ["close-app-confirm-modal", "cancel-app-confirm", "app-confirm-backdrop"].forEach((id) => {
      $(`#${id}`)?.addEventListener("click", () => resolveAppConfirm(false));
    });
    $("#confirm-app-confirm")?.addEventListener("click", () => resolveAppConfirm(true));
    bindOpenClose(null, "database-analysis-result-modal", ["close-database-analysis-result-modal", "database-analysis-result-backdrop"]);
    $("#database-analysis-detail-back")?.addEventListener("click", closeSampleAnalysisDetail);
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
    $("#save-database-tree-template")?.addEventListener("click", saveTreeParameterTemplate);
    $("#apply-database-tree-template")?.addEventListener("click", applySelectedTreeParameterTemplate);
    $("#delete-database-tree-template")?.addEventListener("click", deleteSelectedTreeParameterTemplate);
    $("#database_tree_template_picker")?.addEventListener("change", syncTreeTemplateNameFromSelection);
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
      openGeneNeighborhoodRun(button.dataset.geneRunOpen || "");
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

  function renderBatchImportPreview(preview) {
    const target = $("#database-batch-import-precheck");
    if (!target) return;
    const summary = preview?.summary || {};
    const flaggedItems = (preview?.items || []).filter((item) => item.status === "failed" || item.duplicate).slice(0, 12);
    target.classList.remove("hidden", "operation-result-pending", "operation-result-error", "operation-result-success");
    target.classList.add(Number(summary.failed_count || 0) ? "operation-result-error" : "operation-result-success");
    const metrics = [
      ["总样本数", summary.total_samples],
      ["可导入数", summary.importable_count],
      ["失败数", summary.failed_count],
      ["重复样本", summary.duplicate_count],
      ["缺 FASTA", summary.missing_fasta_count],
      ["非法 FASTA", summary.invalid_fasta_count],
    ];
    target.innerHTML = `
      <strong>批量导入预检摘要</strong>
      <div class="import-precheck-summary">
        ${metrics.map(([label, value]) => `<article><span>${escapeHtml(label)}</span><strong>${formatNumber(value || 0)}</strong></article>`).join("")}
      </div>
      <p class="import-precheck-policy">${escapeHtml(preview?.duplicate_policy || "")}</p>
      ${flaggedItems.length ? `
        <div class="import-precheck-list" aria-label="失败或重复样本">
          ${flaggedItems.map((item) => `
            <div>
              <b>${escapeHtml(item.sample_name || "-")}</b>
              <span>${escapeHtml(item.row_or_file || "-")}</span>
              <small>${escapeHtml(item.reason || (item.duplicate ? "重复样本" : "需复核"))}</small>
            </div>
          `).join("")}
        </div>
      ` : ""}
      <p class="import-precheck-policy">${escapeHtml(preview?.retry_hint || "修正失败项后可重新选择文件或重新上传表格。")}</p>
    `;
  }

  function clearBatchImportPreview() {
    const target = $("#database-batch-import-precheck");
    if (!target) return;
    target.classList.add("hidden");
    target.innerHTML = "";
  }
  
  function scheduleDatabaseTableLoad(options = {}) {
    window.clearTimeout(state.pendingTableLoadTimer);
    state.pendingTableLoadTimer = window.setTimeout(() => {
      state.pendingTableLoadTimer = 0;
      loadRecords(options);
    }, DATABASE_FILTER_DEBOUNCE_MS);
  }
  
  function bindForms() {
    const localFastaInput = $("#database_local_final_fasta");
    const localFastaDropzone = $("#database-local-fasta-dropzone");
    localFastaInput?.addEventListener("change", renderLocalFastaSelection);
    ["dragenter", "dragover"].forEach((eventName) => localFastaDropzone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      localFastaDropzone.classList.add("is-dragover");
    }));
    ["dragleave", "drop"].forEach((eventName) => localFastaDropzone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      localFastaDropzone.classList.remove("is-dragover");
    }));
    localFastaDropzone?.addEventListener("drop", (event) => {
      const file = event.dataTransfer?.files?.[0];
      if (!file || !localFastaInput) return;
      const transfer = new DataTransfer();
      transfer.items.add(file);
      localFastaInput.files = transfer.files;
      renderLocalFastaSelection();
    });
  
    $("#database-local-import-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const file = $("#database_local_final_fasta")?.files?.[0];
      if (!file) {
        renderOperationError("本地导入失败", "请先选择最终组装 FASTA 文件。");
        return;
      }
      const payload = collectLocalImportPayload();
      const formData = new FormData();
      formData.append("file", file);
      formData.append("payload", JSON.stringify(payload));
      const result = await requestJson("/api/database/local-import", { method: "POST", formData });
      renderOperationResult("本地样本导入完成", `已写入 ${result.imported_count || 0} 个样本。`);
      closeModal($("#database-local-import-modal"));
      showToast("本地样本已导入");
      await loadRecords();
    });
  
    $$("[data-batch-import-mode]").forEach((button) => button.addEventListener("click", () => {
      setBatchImportMode(button.dataset.batchImportMode);
      clearBatchImportPreview();
    }));
    const batchFastaInput = $("#database_batch_fasta_folder");
    const batchFastaDropzone = $("#database-batch-folder-dropzone");
    batchFastaInput?.addEventListener("change", () => {
      clearBatchImportPreview();
      selectBatchFastaFiles(batchFastaInput.files);
    });
    $("#database_batch_import_file")?.addEventListener("change", clearBatchImportPreview);
    ["dragenter", "dragover"].forEach((eventName) => batchFastaDropzone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      batchFastaDropzone.classList.add("is-dragover");
    }));
    ["dragleave", "drop"].forEach((eventName) => batchFastaDropzone?.addEventListener(eventName, (event) => {
      event.preventDefault();
      batchFastaDropzone.classList.remove("is-dragover");
    }));
    batchFastaDropzone?.addEventListener("drop", (event) => {
      clearBatchImportPreview();
      scanBatchFastaDrop(event.dataTransfer);
    });
  
    $("#database-batch-import-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const mode = $("#database-batch-mode-folder")?.classList.contains("active") ? "folder" : "table";
      if (mode === "folder") {
        let files = batchFastaFiles();
        if (!files.length) {
          renderOperationError("批量导入失败", "所选内容中没有可识别的 FASTA 文件。");
          return;
        }
        const submit = $("#submit-database-batch-import");
        const imported = [];
        const skippedItems = [];
        if (submit) submit.disabled = true;
        renderBatchImportProgress({
          stage: "正在预检所选 FASTA",
          detail: "检查数量、重复样本和 FASTA 合法性",
          completed: 0,
          total: files.length,
          imported: 0,
          skipped: 0,
        });
        try {
          const previewForm = new FormData();
          files.forEach((file) => previewForm.append("files", file, file.name));
          previewForm.append("library_scope", state.scope);
          const preview = await requestJson("/api/database/batch-fasta-import/preview", { method: "POST", formData: previewForm });
          renderBatchImportPreview(preview);
          const readyNames = new Set((preview.items || []).filter((item) => item.status === "ready").map((item) => item.row_or_file));
          files = files.filter((file) => readyNames.has(file.name));
          if (!files.length) {
            renderBatchImportProgress({
              stage: "预检未通过",
              detail: "没有可导入的 FASTA，请修正失败项后重试",
              completed: Number(preview.summary?.total_samples || 0),
              total: Number(preview.summary?.total_samples || 0),
              imported: 0,
              skipped: Number(preview.summary?.failed_count || 0),
            });
            return;
          }
          const chunks = chunkBatchFastaFiles(files);
          let processed = 0;
          for (let index = 0; index < chunks.length; index += 1) {
            if (submit) submit.textContent = `正在导入第 ${index + 1} / ${chunks.length} 批`;
            renderBatchImportProgress({
              stage: `正在导入第 ${index + 1} 批`,
              detail: chunks[index].slice(0, 2).map((file) => inferSampleNameFromFasta(file.name)).join("、"),
              completed: processed,
              total: files.length,
              imported: imported.length,
              skipped: skippedItems.length,
            });
            const formData = new FormData();
            chunks[index].forEach((file) => formData.append("files", file, file.name));
            formData.append("library_scope", state.scope);
            const result = await requestJson("/api/database/batch-fasta-import", { method: "POST", formData });
            imported.push(...(result.items || []));
            skippedItems.push(...(result.skipped || []));
            processed += chunks[index].length;
            renderBatchImportProgress({
              stage: "FASTA 批量导入中",
              detail: `第 ${index + 1} / ${chunks.length} 批已完成`,
              completed: processed,
              total: files.length,
              imported: imported.length,
              skipped: skippedItems.length,
            });
          }
          renderBatchImportProgress({
            stage: "导入完成",
            detail: "样本库记录已写入，正在刷新列表",
            completed: files.length,
            total: files.length,
            imported: imported.length,
            skipped: skippedItems.length,
          });
          renderOperationResult("FASTA 批量导入完成", `成功导入 ${imported.length} 个样本${skippedItems.length ? `，跳过 ${skippedItems.length} 个` : ""}。`, skippedItems);
          if (!skippedItems.length && !Number(preview.summary?.failed_count || 0) && !Number(preview.summary?.duplicate_count || 0)) {
            resetBatchFastaSelection();
            closeModal($("#database-batch-import-modal"));
          }
          await loadRecords();
        } finally {
          if (submit) {
            submit.disabled = false;
            submit.textContent = "导入所选 FASTA";
          }
        }
        return;
      }
      const file = $("#database_batch_import_file")?.files?.[0];
      if (!file) {
        renderOperationError("批量导入失败", "请先选择 CSV / TSV 文件。");
        return;
      }
      const formData = new FormData();
      formData.append("file", file);
      formData.append("library_scope", state.scope);
      const submit = $("#submit-database-batch-import");
      if (submit) submit.disabled = true;
      renderBatchImportProgress({
        stage: "正在预检表格",
        detail: "检查数量、重复样本、缺 FASTA 和非法 FASTA",
        total: 0,
        indeterminate: true,
      });
      try {
        const previewForm = new FormData();
        previewForm.append("file", file);
        previewForm.append("library_scope", state.scope);
        const preview = await requestJson("/api/database/batch-import/preview", { method: "POST", formData: previewForm });
        renderBatchImportPreview(preview);
        if (!Number(preview.summary?.importable_count || 0)) {
          renderBatchImportProgress({
            stage: "预检未通过",
            detail: "没有可导入的样本，请修正失败项后重新上传",
            completed: Number(preview.summary?.total_samples || 0),
            total: Number(preview.summary?.total_samples || 0),
            imported: 0,
            skipped: Number(preview.summary?.failed_count || 0),
          });
          return;
        }
        const result = await requestJson("/api/database/batch-import", { method: "POST", formData });
        const skipped = Number(result.skipped_count || 0);
        renderBatchImportProgress({
          stage: "导入完成",
          detail: "样本库记录已写入，正在刷新列表",
          completed: Number(result.imported_count || 0) + skipped,
          total: Number(result.imported_count || 0) + skipped,
          imported: Number(result.imported_count || 0),
          skipped,
        });
        renderOperationResult("批量样本导入完成", skipped ? `成功 ${result.imported_count || 0} 个，跳过 ${skipped} 个。` : "所有可导入记录已写入样本数据库。", result.skipped);
        if (!skipped && !Number(preview.summary?.failed_count || 0) && !Number(preview.summary?.duplicate_count || 0)) {
          closeModal($("#database-batch-import-modal"));
        }
        await loadRecords();
      } finally {
        if (submit) submit.disabled = false;
      }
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
      const submitButton = event.submitter || $("#database-dictionary-form .primary-button[type='submit']");
      if (submitButton) submitButton.disabled = true;
      try {
        const result = await requestJson("/api/database/metadata-templates", { method: "PUT", body: { items: collectTemplateRows() } });
        state.templates = result.items || [];
        state.metadataTemplateVersions = result.versions || [];
        renderDictionary();
        if (result.changed === false) {
          renderTemplateSaveStatus("字段模板没有变化", "当前配置与已保存版本一致，没有生成新的版本快照。", "success");
        } else {
          renderTemplateSaveStatus("字段模板已保存", "已生成新的版本快照，可在版本记录中恢复。", "success");
          renderOperationResult("数据库字段模板已保存", "后续导入模板、样本编辑和主档完整性校验会使用新的 meta 字段配置。");
        }
      } catch (error) {
        renderTemplateSaveStatus("字段模板保存失败", error.message || "请检查字段键、必填规则或网络连接。", "error");
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  
    $("#add-template-row")?.addEventListener("click", () => {
      state.templates.push({ key: "", label: "", type: "text", group: "custom", requirement: "", options: [], placeholder: "", help_text: "", dictionary_name: "" });
      renderDictionary();
    });
    $("#database-dictionary-rows")?.addEventListener("click", handleDictionaryAction);
  
    $("#confirm-database-restore")?.addEventListener("click", confirmRestoreRelease);
    $("#database-delete-form")?.addEventListener("submit", confirmDeleteSample);
    $("#database-batch-delete-form")?.addEventListener("submit", confirmBatchDeleteSamples);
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
  
  function pubmlstJobDetails(job) {
    if (job.result?.updated_loci?.length) return job.result.updated_loci;
    if (job.preview?.changed_loci?.length) return job.preview.changed_loci;
    return [];
  }
  
  function renderPhylogenyChrome(role = state.currentUser?.role) {
    const kicker = $("#database-phylogeny-kicker");
    const heading = $("#database-phylogeny-heading");
    const note = $("#database-phylogeny-note");
    if (role === "admin") {
      if (kicker) kicker.textContent = "全局进化树治理";
      if (heading) heading.textContent = "进化树任务与结果治理";
      if (note) note.textContent = "查看全库进化树任务，打开树预览、下载结果或清理服务器历史文件。";
      return;
    }
    if (role === "group_admin") {
      if (kicker) kicker.textContent = "组内进化树治理";
      if (heading) heading.textContent = "本组进化树任务与结果";
      if (note) note.textContent = "查看本人和本机构创建的进化树；组管理员可停止本组任务并清理本组结果。";
      return;
    }
    if (kicker) kicker.textContent = "进化树";
    if (heading) heading.textContent = "我的/本组进化树结果";
    if (note) note.textContent = "基于可见样本创建和查看进化树；服务器结果由管理员或组管理员维护。";
  }
  
  function renderGeneNeighborhoodChrome(role = state.currentUser?.role) {
    const kicker = $("#database-gene-neighborhood-kicker");
    const heading = $("#database-gene-neighborhood-heading");
    const note = $("#database-gene-neighborhood-note");
    if (role === "admin") {
      if (kicker) kicker.textContent = "全局基因邻域";
      if (heading) heading.textContent = "基因邻域任务与导出";
      if (note) note.textContent = "查看当前基因邻域图，导出 SVG/PNG，并管理本机保存的结果记录。";
      return;
    }
    if (role === "group_admin") {
      if (kicker) kicker.textContent = "组内基因邻域";
      if (heading) heading.textContent = "本组基因邻域结果";
      if (note) note.textContent = "基于本组可见样本生成基因邻域图；历史记录保存在当前浏览器。";
      return;
    }
    if (kicker) kicker.textContent = "基因邻域";
    if (heading) heading.textContent = "我的基因邻域结果";
    if (note) note.textContent = "从样本列表选择可见样本生成基因邻域图；历史记录仅保存在当前浏览器。";
  }

  Object.assign(runtime, {
    clearDatabaseSelection,
    bindDatabasePanel,
    activateDatabaseSection,
    bindModals,
    bindOpenClose,
    bindComposedInput,
    scheduleDatabaseTableLoad,
    bindForms,
    bindTypingFilterInput,
    bindQualityFilterInput,
    bindAdvancedFilterBuilder,
    addAdvancedFilterCondition,
    updateAdvancedFilterCondition,
    renderAdvancedFilterBuilder,
    renderAdvancedFilterConditionRow,
    normalizedAdvancedFilterState,
    advancedFilterUiState,
    advancedFilterField,
    advancedFilterOp,
    advancedFilterValuePlaceholder,
    advancedFilterSuggestions,
    advancedFilterFacetKey,
    mergeAdvancedFilterSuggestedValue,
    advancedFilterFields,
    pubmlstJobDetails,
    renderPhylogenyChrome,
    renderGeneNeighborhoodChrome,
  });
}

export function linkCoreApplication(runtime) {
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
  setText = runtime.setText;
  setupInformationArchitecture = runtime.setupInformationArchitecture;
  bindChrome = runtime.bindChrome;
  resolveIATarget = runtime.resolveIATarget;
  activateMainTab = runtime.activateMainTab;
  activateIAView = runtime.activateIAView;
  renderIARoleAccess = runtime.renderIARoleAccess;
  activateTabFromHash = runtime.activateTabFromHash;
  loadAll = runtime.loadAll;
  loadUsers = runtime.loadUsers;
  loadTemplates = runtime.loadTemplates;
  loadRecords = runtime.loadRecords;
  buildSampleQueryPayload = runtime.buildSampleQueryPayload;
  nextFrame = runtime.nextFrame;
  captureDatabaseScrollSnapshot = runtime.captureDatabaseScrollSnapshot;
  restoreDatabaseScrollSnapshot = runtime.restoreDatabaseScrollSnapshot;
  renderDatabaseLoading = runtime.renderDatabaseLoading;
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
  renderUser = runtime.renderUser;
  renderGovernanceChrome = runtime.renderGovernanceChrome;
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
  filteredRecords = runtime.filteredRecords;
  matchesColumnFilters = runtime.matchesColumnFilters;
  sortRecords = runtime.sortRecords;
  tableSortValue = runtime.tableSortValue;
  compareSortValues = runtime.compareSortValues;
  parseComparableNumber = runtime.parseComparableNumber;
  hasFastaAnalysis = runtime.hasFastaAnalysis;
  fastaAnalysisMetaValue = runtime.fastaAnalysisMetaValue;
  fastaAnalysisStatusLabel = runtime.fastaAnalysisStatusLabel;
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
  renderAnalysisResultCard = runtime.renderAnalysisResultCard;
  shouldVirtualizeDatabaseTable = runtime.shouldVirtualizeDatabaseTable;
  databaseVirtualWindow = runtime.databaseVirtualWindow;
  renderDatabaseVirtualBody = runtime.renderDatabaseVirtualBody;
  renderDatabaseMobileList = runtime.renderDatabaseMobileList;
  mobileSampleActionState = runtime.mobileSampleActionState;
  renderDatabaseMobileControlBar = runtime.renderDatabaseMobileControlBar;
  renderDatabaseMobileCard = runtime.renderDatabaseMobileCard;
  renderDatabaseMobileSelectionBar = runtime.renderDatabaseMobileSelectionBar;
  renderDatabaseMobileDrawer = runtime.renderDatabaseMobileDrawer;
  renderDatabaseMobileActionDrawer = runtime.renderDatabaseMobileActionDrawer;
  renderDatabaseMobileFilterDrawer = runtime.renderDatabaseMobileFilterDrawer;
  renderDatabaseMobileSampleActionDrawer = runtime.renderDatabaseMobileSampleActionDrawer;
  openDatabaseMobileDrawer = runtime.openDatabaseMobileDrawer;
  closeDatabaseMobileDrawer = runtime.closeDatabaseMobileDrawer;
  lockDatabaseMobileDrawerScroll = runtime.lockDatabaseMobileDrawerScroll;
  unlockDatabaseMobileDrawerScroll = runtime.unlockDatabaseMobileDrawerScroll;
  syncDatabaseMobileDrawerScrollLock = runtime.syncDatabaseMobileDrawerScrollLock;
  setMobileArchiveFilter = runtime.setMobileArchiveFilter;
  applyMobileQuickFilter = runtime.applyMobileQuickFilter;
  handleMobileBatchAction = runtime.handleMobileBatchAction;
  applyMobileDatabaseFilters = runtime.applyMobileDatabaseFilters;
  mobileDatabaseScrollContainer = runtime.mobileDatabaseScrollContainer;
  rememberMobileDatabaseScroll = runtime.rememberMobileDatabaseScroll;
  restoreMobileDatabaseScrollIfNeeded = runtime.restoreMobileDatabaseScrollIfNeeded;
  revealMobileDatabasePanel = runtime.revealMobileDatabasePanel;
  renderDatabaseVirtualSpacer = runtime.renderDatabaseVirtualSpacer;
  renderRecords = runtime.renderRecords;
  renderCohortViews = runtime.renderCohortViews;
  saveCurrentCohortView = runtime.saveCurrentCohortView;
  applySelectedCohortView = runtime.applySelectedCohortView;
  deleteSelectedCohortView = runtime.deleteSelectedCohortView;
  cohortViewSuggestedName = runtime.cohortViewSuggestedName;
  cohortViewSummary = runtime.cohortViewSummary;
  loadCohortViews = runtime.loadCohortViews;
  persistCohortViews = runtime.persistCohortViews;
  saveCurrentResearchCohort = runtime.saveCurrentResearchCohort;
  applySelectedResearchCohort = runtime.applySelectedResearchCohort;
  deleteSelectedResearchCohort = runtime.deleteSelectedResearchCohort;
  researchCohortSuggestedName = runtime.researchCohortSuggestedName;
  loadResearchCohorts = runtime.loadResearchCohorts;
  loadLocalResearchCohorts = runtime.loadLocalResearchCohorts;
  migrateLocalResearchCohorts = runtime.migrateLocalResearchCohorts;
  renderSortableHeader = runtime.renderSortableHeader;
  renderColumnFilterPopover = runtime.renderColumnFilterPopover;
  updateDatabaseClearFiltersButton = runtime.updateDatabaseClearFiltersButton;
  renderDatabaseEmptyRow = runtime.renderDatabaseEmptyRow;
  renderDatabaseLoadingRow = runtime.renderDatabaseLoadingRow;
  renderDatabaseTableOverlay = runtime.renderDatabaseTableOverlay;
  bindDatabaseTableRowEvents = runtime.bindDatabaseTableRowEvents;
  bindDatabaseTableVirtualScroll = runtime.bindDatabaseTableVirtualScroll;
  renderSelectedAllMatchingNotice = runtime.renderSelectedAllMatchingNotice;
  renderSelectAllMatchingPrompt = runtime.renderSelectAllMatchingPrompt;
  renderDatabasePager = runtime.renderDatabasePager;
  resetDatabaseTableWindow = runtime.resetDatabaseTableWindow;
  resetDatabaseTableScroll = runtime.resetDatabaseTableScroll;
  renderActiveFilterStrip = runtime.renderActiveFilterStrip;
  tableActiveFilters = runtime.tableActiveFilters;
  clearTableFilter = runtime.clearTableFilter;
  sortLabel = runtime.sortLabel;
  columnFilterLabel = runtime.columnFilterLabel;
  archiveFilterLabel = runtime.archiveFilterLabel;
  renderRecordRow = runtime.renderRecordRow;
  analyzeSelectedSamples = runtime.analyzeSelectedSamples;
  startBatchAnalysisPreviewPolling = runtime.startBatchAnalysisPreviewPolling;
  stopBatchAnalysisPreviewPolling = runtime.stopBatchAnalysisPreviewPolling;
  pollBatchAnalysisPreview = runtime.pollBatchAnalysisPreview;
  batchAnalysisConfirmLabel = runtime.batchAnalysisConfirmLabel;
  batchAnalysisSelectionToken = runtime.batchAnalysisSelectionToken;
  filteredSelectionToken = runtime.filteredSelectionToken;
  renderSelectedResearchWorkbench = runtime.renderSelectedResearchWorkbench;
  selectedResearchSummary = runtime.selectedResearchSummary;
  selectedResearchSignal = runtime.selectedResearchSignal;
  topCategoricalValues = runtime.topCategoricalValues;
  renderInlineTopTags = runtime.renderInlineTopTags;
  formatPercent = runtime.formatPercent;
  renderBatchAnalysisPrecheckProgress = runtime.renderBatchAnalysisPrecheckProgress;
  renderBatchAnalysisPreview = runtime.renderBatchAnalysisPreview;
  groupBatchAnalysisPreviewItems = runtime.groupBatchAnalysisPreviewItems;
  openBatchCompleteModal = runtime.openBatchCompleteModal;
  submitBatchCompleteForm = runtime.submitBatchCompleteForm;
  batchCompleteMetadataItems = runtime.batchCompleteMetadataItems;
  metadataBatchItem = runtime.metadataBatchItem;
  openBatchDeleteModal = runtime.openBatchDeleteModal;
  confirmBatchDeleteSamples = runtime.confirmBatchDeleteSamples;
  exportResearchCohortPackage = runtime.exportResearchCohortPackage;
  pollDatabaseExportJob = runtime.pollDatabaseExportJob;
  researchCohortTable = runtime.researchCohortTable;
  researchFastaManifest = runtime.researchFastaManifest;
  researchGeneHitsLongTable = runtime.researchGeneHitsLongTable;
  researchAmrMutationsLongTable = runtime.researchAmrMutationsLongTable;
  researchLongBase = runtime.researchLongBase;
  researchGroupComparisonTables = runtime.researchGroupComparisonTables;
  researchTopItemsForRecords = runtime.researchTopItemsForRecords;
  researchTopMutationsForRecords = runtime.researchTopMutationsForRecords;
  researchCandidateSignal = runtime.researchCandidateSignal;
  sampleCollectionYear = runtime.sampleCollectionYear;
  researchCohortReadme = runtime.researchCohortReadme;
  researchVariableDictionary = runtime.researchVariableDictionary;
  variableSource = runtime.variableSource;
  variableResearchUse = runtime.variableResearchUse;
  variableMissingNote = runtime.variableMissingNote;
  metadataValue = runtime.metadataValue;
  researchHitListValue = runtime.researchHitListValue;
  researchGeneValue = runtime.researchGeneValue;
  researchGeneList = runtime.researchGeneList;
  researchMutationValue = runtime.researchMutationValue;
  researchMutationList = runtime.researchMutationList;
  stripUiSummarySuffix = runtime.stripUiSummarySuffix;
  splitResearchList = runtime.splitResearchList;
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
  resetBatchFastaSelection = runtime.resetBatchFastaSelection;
  selectBatchFastaFiles = runtime.selectBatchFastaFiles;
  scanBatchFastaDrop = runtime.scanBatchFastaDrop;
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
  toggleSurveillanceReviewed = runtime.toggleSurveillanceReviewed;
  focusHighRiskSample = runtime.focusHighRiskSample;
  focusHighRiskMasterRecord = runtime.focusHighRiskMasterRecord;
  focusHighRiskBatch = runtime.focusHighRiskBatch;
  focusHighRiskCluster = runtime.focusHighRiskCluster;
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
