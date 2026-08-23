let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadAll, loadUsers, loadTemplates, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, renderStatsLoading, loadGovernance, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, pubmlstJobDetails, renderUser, renderGovernanceChrome, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

export function installFeaturesAnalysisResults(runtime) {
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
      await loadTreeRuns({ force: true });
      showToast(job.failed ? "批量分析完成，存在失败项" : "批量分析完成");
    }
  }
  
  function isAnalysisJobActive(job) {
    return job && ["queued", "running", "pausing", "paused", "stopping"].includes(job.status);
  }
  
  function analysisLockedSampleKeys(job = state.analysisJob) {
    if (!isAnalysisJobActive(job)) return new Set();
    return new Set(
      (job.items || [])
        .filter((item) => ["queued", "running"].includes(item.status))
        .map((item) => String(item.sample_key || "").trim())
        .filter(Boolean),
    );
  }
  
  function isSampleAnalysisLocked(sampleKey, job = state.analysisJob) {
    return analysisLockedSampleKeys(job).has(String(sampleKey || "").trim());
  }
  
  function renderTaskCenterCard(job) {
    const isActive = isAnalysisJobActive(job);
    const total = Number(job.total || 0);
    const completed = Number(job.completed || 0);
    const failed = Number(job.failed || 0);
    const percent = total ? Math.round((completed / total) * 100) : 0;
    const isPaused = job.status === "paused";
    const isPausing = job.status === "pausing";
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
    const tone = job.status === "failed" || failed ? "queue-progress-danger" : (isPaused || isPausing) ? "queue-progress-paused" : isActive ? "" : "queue-progress-success";
    const statusTitle = isPaused
      ? "FASTA 批量分析已暂停"
      : isPausing
        ? "FASTA 批量分析等待暂停"
        : isStopping
          ? "FASTA 批量分析停止中"
          : isActive
            ? "FASTA 批量分析进行中"
            : "FASTA 批量分析已结束";
    const currentText = (isPausing || isStopping)
      ? (job.message || "等待当前样本结束")
      : job.current_sample_name
        ? `当前样本：${job.current_sample_name}`
        : (job.message || "等待任务状态");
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
            ${isPaused || isPausing ? `
              <button class="database-action-button database-action-button-primary ${pendingAction === "resume" ? "is-submitting" : ""}" type="button" data-analysis-job-control="resume" data-analysis-job-id="${escapeAttr(job.job_id || "")}" ${isControlPending ? "disabled" : ""}>${pendingAction === "resume" ? "继续中..." : isPausing ? "取消暂停" : "继续"}</button>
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
      if (action === "pause") {
        showToast("暂停请求已收到，当前样本完成后暂停");
      } else if (action === "resume") {
        showToast("批量分析已继续");
      } else if (action === "stop") {
        showToast("停止请求已收到，当前样本完成后停止");
      }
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
      const title = job.status === "paused"
        ? "FASTA 批量分析已暂停"
        : job.status === "pausing"
          ? "FASTA 批量分析等待暂停"
          : job.status === "stopping"
            ? "FASTA 批量分析停止中"
            : "FASTA 批量分析中";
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
        : "将从待审核样本中删除；已提交的审核记录不会自动删除。";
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
      await loadRecords({ preserveScroll: true, showLoading: false, tableOnly: true });
    } finally {
      if (button) button.disabled = false;
    }
  }
  
  async function openSampleAnalysisResult(sampleKey, options = {}) {
    const inline = $("#database-analysis-detail-inline");
    const content = $("#database-analysis-detail-content") || $("#database-analysis-result-content");
    const modal = $("#database-analysis-result-modal");
    if (!content) return;
    const fromAnalysisWorkspace = $("#analysis-visualization-tab")?.classList.contains("active");
    state.sampleAnalysisReturnTarget = options.returnTarget || (fromAnalysisWorkspace ? "analysis-results-view" : "database-tab");
    if (state.sampleAnalysisReturnTarget === "analysis-results-view") rememberMobileAnalysisScroll();
    else rememberMobileDatabaseScroll();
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
          <div class="sample-result-empty-actions">
            <button class="sample-result-back-button" type="button" data-sample-result-back>返回样本列表</button>
          </div>
        </div>
      `;
    }
  }
  
  function openSampleAnalysisDetail() {
    const inline = $("#database-analysis-detail-inline");
    if (!inline) return;
    state.sampleAnalysisPreviousView = $(".database-sample-view-tab.active")?.dataset.databaseSampleView || "business";
    activateMainTab("analysis-results-view", { skipLoad: true });
    window.history.replaceState(null, "", "#analysis-results-view");
    inline.classList.remove("hidden");
    inline.scrollIntoView({ behavior: "smooth", block: "start" });
    scrollMobileSampleResultIntoView();
  }
  
  function closeSampleAnalysisDetail() {
    const inline = $("#database-analysis-detail-inline");
    if (!inline || inline.classList.contains("hidden")) return;
    const returnTarget = state.sampleAnalysisReturnTarget || "database-tab";
    state.sampleAnalysisDetailKey = "";
    state.sampleAnalysisResult = null;
    inline.classList.add("hidden");
    if (returnTarget === "analysis-results-view") {
      state.sampleAnalysisReturnTarget = "database-tab";
      activateMainTab("analysis-results-view", { skipLoad: true });
      window.history.replaceState(null, "", "#analysis-results-view");
      state.mobileAnalysisRestoreScroll = true;
      restoreMobileAnalysisScrollIfNeeded();
      return;
    }
    if (returnTarget === "surveillance-overview-view") {
      state.sampleAnalysisReturnTarget = "database-tab";
      activateMainTab("surveillance-overview-view", { skipLoad: true });
      window.history.replaceState(null, "", "#surveillance-insight-tab");
      return;
    }
    activateMainTab("database-tab", { skipLoad: true });
    window.history.replaceState(null, "", "#database-tab");
    state.sampleAnalysisReturnTarget = "database-tab";
    $(".database-sample-view-tabs")?.classList.remove("hidden");
    const activeView = state.sampleAnalysisPreviousView || "business";
    $$(".database-sample-view-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.databaseSampleView === activeView));
    $$(".database-sample-view-panel").forEach((panel) => {
      const isActive = panel.id === `database-sample-view-${activeView}`;
      panel.classList.toggle("active", isActive);
      panel.classList.toggle("hidden", !isActive);
    });
    if (activeView === "governance") renderSubmissionsInline();
    state.mobileDatabaseRestoreScroll = true;
    restoreMobileDatabaseScrollIfNeeded();
  }
  
  function renderSampleAnalysisResult(result, targetContent = null) {
    const content = targetContent || $("#database-analysis-detail-content") || $("#database-analysis-result-content");
    if (!content) return;
    const sample = result.sample || {};
    const ownerLabel = sampleAnalysisOwnerLabel(sample);
    if (result.status !== "ok") {
      state.sampleAnalysisResult = result;
      content.innerHTML = `
        <section class="sample-result-hero">
          <div>
            <span>样本</span>
            <h3>${escapeHtml(sample.sample_name || "-")}</h3>
            <p class="sample-result-owner">${escapeHtml(ownerLabel)}</p>
            <p>${escapeHtml(result.message || "未找到分析结果。")}</p>
            ${renderRelatedAnalysisResults(result.related_analysis_results || [])}
            <div class="sample-result-empty-actions">
              <button class="sample-result-back-button" type="button" data-sample-result-back>返回样本列表</button>
            </div>
          </div>
        </section>
      `;
      return;
    }
    const metrics = result.metrics || {};
    const mlst = result.typing?.mlst || {};
    const cgmlst = result.typing?.cgmlst_v3 || {};
    const serotype = result.typing?.serotype || {};
    const serotypeSummary = result.typing?.serotype_summary || {};
    const serogroupDisplay = serotypeSummary.serogroup_display || metrics.serogroup || "";
    const nmInterpretation = result.typing?.nm_interpretation || buildClientNmTypingInterpretation({
      st: mlst.st || metrics.mlst_st || sample.mlst_st,
      serogroup: serogroupDisplay,
      sampleSource: sample.sample_source,
    });
    const amr = result.amr || {};
    const virulence = result.virulence || {};
    const mge = result.mge || {};
    const provenance = result.provenance || {};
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
        <nav class="sample-result-mobile-nav" aria-label="手机结果分区">
          <button class="active" type="button" data-sample-result-section="overview">摘要</button>
          <button type="button" data-sample-result-section="typing">分型</button>
          <button type="button" data-sample-result-section="amr">风险</button>
          <button type="button" data-sample-result-section="assembly">证据</button>
        </nav>
        <div class="sample-result-main">
          <section id="sample-result-overview" class="sample-result-section">
            ${renderMobileTypingDashboard(result)}
            <div class="sample-result-hero">
              <div>
                <span>${escapeHtml(sample.species_name || "Neisseria meningitidis")}</span>
                <h3>${escapeHtml(sample.sample_name || "-")}</h3>
                <p>${escapeHtml([sample.genome_id, sample.sample_source, sample.collection_date].filter(Boolean).join(" · ") || "最新 fasta-only 分析结果")}</p>
                <p class="sample-result-owner">${escapeHtml(ownerLabel)}</p>
              </div>
              <div class="sample-result-run">
                <strong>${escapeHtml(result.run?.run_id || "-")}</strong>
                <span title="${escapeAttr(result.run?.sample_dir || "")}">${escapeHtml(result.run?.sample_dir || "")}</span>
                <button class="sample-result-export-button" type="button" data-sample-result-export="all">导出完整结果 JSON</button>
                <button class="sample-result-export-button" type="button" data-sample-result-export="review-package">导出复核包 ZIP</button>
              </div>
            </div>
            <p class="field-note">本页结果用于科研和监测分析，不作为临床诊断结论。复核包包含证据表、版本信息、日志和输入 FASTA 指纹。</p>
            <div class="sample-result-metrics">
              ${renderSampleMetric("样本编号", sample.genome_id || sample.sample_key || "-")}
              ${renderSampleMetric("分析状态", provenance.analysis_status || result.status || "-")}
              ${renderSampleMetric("基因组长度", sampleResultReadableBp(metrics.total_length) || metrics.total_length || "-")}
              ${renderSampleMetric("Contig / N50", `${metrics.contigs || "-"} / ${sampleResultReadableBp(metrics.n50) || metrics.n50 || "-"}`)}
              ${renderSampleMetric("GC%", metrics.gc_percent || "-")}
              ${renderSampleMetric("MLST / 血清群", [metrics.mlst_st && `ST${metrics.mlst_st}`, serogroupDisplay].filter(Boolean).join(" / ") || "-")}
              ${renderSampleMetric("cgMLST v3", cgmlst.cgST && cgmlst.cgST !== "-" ? `cgST ${cgmlst.cgST}` : sampleCgmlstStatusLabel(cgmlst.status))}
              ${renderSampleMetric("耐药突变", `${formatNumber(metrics.amr_mutation_count)} 条`)}
              ${renderSampleMetric("CARD / VFDB", `${formatNumber(metrics.card_count)} / ${formatNumber(metrics.vfdb_count)}`)}
              ${renderSampleMetric("MGE", `${formatNumber(metrics.mge_risk_count)} 条`)}
              ${renderSampleMetric("分析时间", formatDateTime(provenance.analysis_time) || provenance.analysis_time || "-")}
            </div>
            ${renderSampleProvenancePanel(provenance)}
            ${renderNmTypingInterpretation(nmInterpretation, { compact: true })}
            ${renderSampleResultInsightCards(result)}
          </section>
          <section id="sample-result-typing" class="sample-result-section">
            <article class="sample-result-card">
          <div class="sample-result-card-head"><h4>分型画像</h4><span>MLST、cgMLST v3 与血清型</span></div>
          <div class="sample-result-typing">
            <strong>ST${escapeHtml(mlst.st || metrics.mlst_st || "-")}</strong>
            <span>${escapeHtml([serogroupDisplay && `血清群 ${serogroupDisplay}`, serotypeSummary.porA && `PorA ${serotypeSummary.porA}`, serotypeSummary.fetA && `FetA ${serotypeSummary.fetA}`, serotypeSummary.fHbp && `fHbp ${serotypeSummary.fHbp}`].filter(Boolean).join(" · ") || "未检出血清型字段")}</span>
          </div>
          ${renderCgmlstV3Summary(cgmlst)}
          ${renderNmTypingInterpretation(nmInterpretation)}
          ${renderSerotypeIssue(serotypeSummary)}
          ${renderTypingEvidenceSummary(locusRows, result.typing || {})}
          ${renderAlleleStrip(mlst.loci || [])}
          <div class="sample-result-card-head sample-result-subhead"><h4>Locus 分型结果</h4><span>MLST 证据与 PubMLST 每个位点最佳命中</span></div>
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
    scrollMobileSampleResultIntoView();
  }

  function sampleAnalysisOwnerLabel(sample) {
    const owner = String(sample?.owner || "").trim() || "未标注账号";
    const group = String(sample?.owner_group || "").trim();
    const scope = String(sample?.library_scope || "").trim();
    return `归属：${[owner, group, scope && `${scope}库`].filter(Boolean).join(" · ")}`;
  }

  function renderRelatedAnalysisResults(items) {
    const related = Array.isArray(items) ? items.filter((item) => item?.sample?.sample_key) : [];
    if (!related.length) return "";
    return `
      <div class="sample-result-related">
        <strong>同名样本存在可用分析结果</strong>
        <span>当前记录没有自己的 fasta-only 目录；管理员可打开下列账号对应的结果。</span>
        <div>
          ${related.map((item) => {
            const sample = item.sample || {};
            const metrics = item.metrics || {};
            const label = sampleAnalysisOwnerLabel(sample).replace(/^归属：/, "");
            const typing = [metrics.mlst_st && `ST ${metrics.mlst_st}`, metrics.serogroup].filter(Boolean).join(" / ") || "分型见详情";
            return `
              <button type="button" data-related-analysis-sample="${escapeAttr(sample.sample_key || "")}">
                <b>${escapeHtml(label)}</b>
                <span>${escapeHtml(typing)}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }
  
  function scrollMobileSampleResultIntoView() {
    if (window.matchMedia?.("(max-width: 720px)")?.matches !== true) return;
    window.requestAnimationFrame(() => {
      const inline = $("#database-analysis-detail-inline");
      const scroller = $(".app-content");
      if (!inline || !scroller) return;
      scroller.scrollTop = Math.max(0, inline.offsetTop - 6);
    });
  }
  
  function renderMobileTypingDashboard(result = {}) {
    const sample = result.sample || {};
    const metrics = result.metrics || {};
    const typing = result.typing || {};
    const mlst = typing.mlst || {};
    const cgmlst = typing.cgmlst_v3 || {};
    const serotypeSummary = typing.serotype_summary || {};
    const locusRows = sampleResultLocusRows(typing.pubmlst_alleles || [], mlst.loci || []);
    const serogroupDisplay = serotypeSummary.serogroup_display || metrics.serogroup || "";
    const stValue = mlst.st || metrics.mlst_st || sample.mlst_st || "";
    const nmInterpretation = typing.nm_interpretation || buildClientNmTypingInterpretation({
      st: stValue,
      serogroup: serogroupDisplay,
      sampleSource: sample.sample_source,
    });
    return `
      <section class="sample-result-mobile-dashboard" aria-label="手机分型判读摘要">
        <div class="sample-result-mobile-topbar">
          <button class="sample-result-back-button" type="button" data-sample-result-back>返回</button>
          <div>
            <span>FASTA 分析结果</span>
            <strong>${escapeHtml(sample.sample_name || "-")}</strong>
          </div>
          ${renderSampleStatusBadge(nmInterpretation.risk_label || typingRiskLabel(nmInterpretation.risk_level), nmTypingRiskTone(nmInterpretation.risk_level))}
        </div>
        <div class="sample-result-mobile-dashboard-main">
          <article class="sample-result-mobile-primary">
            <span>血清型 / 血清群</span>
            <strong>${escapeHtml(serogroupDisplay || "未判定")}</strong>
            <p>${escapeHtml([serotypeSummary.porA && `PorA ${serotypeSummary.porA}`, serotypeSummary.fetA && `FetA ${serotypeSummary.fetA}`, serotypeSummary.fHbp && `fHbp ${serotypeSummary.fHbp}`].filter(Boolean).join(" · ") || "未检出 PorA / FetA / fHbp 字段")}</p>
          </article>
          <div class="sample-result-mobile-typing-strip">
            ${renderMobileMlstEvidence(result, locusRows)}
            ${renderMobileCgmlstEvidence(result)}
          </div>
        </div>
        <div class="sample-result-mobile-interpretation">
          <span>判读</span>
          <strong>${escapeHtml(nmInterpretation.summary || "当前样本缺少可用于 NM 分型解释的信息。")}</strong>
        </div>
      </section>
    `;
  }
  
  function renderMobileMlstEvidence(result = {}, locusRows = []) {
    const metrics = result.metrics || {};
    const mlst = result.typing?.mlst || {};
    const typing = result.typing || {};
    const expected = Number(typing.mlst_evidence_summary?.expected || 7);
    const present = Number(typing.mlst_evidence_summary?.present || locusRows.filter((row) => row.locus_category === "MLST").length);
    const strong = Number(typing.mlst_evidence_summary?.strong || locusRows.filter((row) => row.locus_category === "MLST" && row.evidence_level === "strong").length);
    const weak = Number(typing.mlst_evidence_summary?.needs_attention || Math.max(0, expected - strong));
    const percent = Math.max(0, Math.min(100, expected ? (strong / expected) * 100 : 0));
    const tone = strong >= expected && present >= expected ? "is-success" : weak ? "is-warning" : "is-neutral";
    return `
      <article class="sample-result-mobile-evidence-card ${tone}">
        <div class="sample-result-mobile-evidence-head">
          <span>MLST</span>
          ${renderSampleStatusBadge(tone === "is-success" ? "强证据" : "需复核", tone)}
        </div>
        <strong>${escapeHtml(mlst.st || metrics.mlst_st ? `ST${mlst.st || metrics.mlst_st}` : "未分型")}</strong>
        <div class="sample-result-mobile-meter" style="--meter:${percent}%"><b></b></div>
        <p>${formatNumber(strong)} / ${formatNumber(expected)} 强证据 · ${formatNumber(present)} 个位点有结果</p>
      </article>
    `;
  }
  
  function renderMobileCgmlstEvidence(result = {}) {
    const cgmlst = result.typing?.cgmlst_v3 || {};
    const matched = cgmlst.status === "matched";
    const tone = matched ? "is-success" : cgmlst.status === "incomplete" ? "is-warning" : "is-neutral";
    const completion = Number.parseFloat(String(cgmlst.completion_percent || "").replace("%", ""));
    const percent = Number.isFinite(completion) ? Math.max(0, Math.min(100, completion)) : 0;
    return `
      <article class="sample-result-mobile-evidence-card ${tone}">
        <div class="sample-result-mobile-evidence-head">
          <span>cgMLST v3</span>
          ${renderSampleStatusBadge(sampleCgmlstStatusLabel(cgmlst.status), tone)}
        </div>
        <strong>${escapeHtml(cgmlst.cgST && cgmlst.cgST !== "-" ? `cgST ${cgmlst.cgST}` : "未分配 cgST")}</strong>
        <div class="sample-result-mobile-meter" style="--meter:${percent}%"><b></b></div>
        <p>${escapeHtml(`${cgmlst.exact_loci || 0} / 1329 exact · 缺失 ${cgmlst.missing_loci || 0} · 模糊 ${cgmlst.ambiguous_loci || 0}`)}</p>
      </article>
    `;
  }
  
  function renderCgmlstV3Summary(cgmlst = {}) {
    if (!Object.keys(cgmlst).length) {
      return `<div class="database-empty-state compact">分析目录中暂无 cgMLST v3 分型结果。</div>`;
    }
    const matched = cgmlst.status === "matched";
    const tone = matched ? "is-success" : cgmlst.status === "incomplete" ? "is-warning" : "is-neutral";
    const completion = cgmlst.completion_percent ? `${cgmlst.completion_percent}%` : "-";
    return `
      <div class="sample-result-evidence-summary ${tone}">
        <article>
          <div class="sample-result-evidence-head">
            <span>N. meningitidis cgMLST v3</span>
            ${renderSampleStatusBadge(sampleCgmlstStatusLabel(cgmlst.status), tone)}
          </div>
          <strong>${escapeHtml(cgmlst.cgST && cgmlst.cgST !== "-" ? `cgST ${cgmlst.cgST}` : "未分配 cgST")}</strong>
          <p>${escapeHtml([cgmlst["clonal complex"], cgmlst.LINcode && `LINcode ${cgmlst.LINcode}`].filter(Boolean).join(" · ") || "未匹配克隆群或 LINcode")}</p>
        </article>
        <article>
          <div class="sample-result-evidence-head">
            <span>位点完成度</span>
            ${renderSampleStatusBadge(`${completion}`, tone)}
          </div>
          <strong>${escapeHtml(`${cgmlst.exact_loci || 0} / 1329`)}</strong>
          <p>${escapeHtml(`缺失 ${cgmlst.missing_loci || 0} · 模糊 ${cgmlst.ambiguous_loci || 0} · ${cgmlst.match_method === "compatible" ? "缺失容忍唯一匹配" : "精确 profile 匹配"}`)}</p>
        </article>
      </div>
    `;
  }
  
  function sampleCgmlstStatusLabel(status) {
    return {
      matched: "已匹配",
      unassigned: "未收录型别",
      incomplete: "位点不完整",
      ambiguous: "多候选",
    }[status] || "未分型";
  }
  
  function renderSampleMetric(label, value) {
    return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></article>`;
  }

  function renderSampleProvenancePanel(provenance = {}) {
    const software = provenance.software_versions || {};
    const databaseVersions = provenance.database_versions || {};
    const softwareLabels = Object.entries(software).slice(0, 4).map(([name, payload]) => {
      const version = typeof payload === "object" && payload ? payload.version || payload.error || payload.returncode : payload;
      return `${name}: ${version || "未记录"}`;
    });
    const dbLabels = [
      databaseVersions.pubmlst_blast_index?.path && `PubMLST: ${databaseVersions.pubmlst_blast_index.path}`,
      databaseVersions.cgmlst_v3_profiles?.path && `cgMLST: ${databaseVersions.cgmlst_v3_profiles.path}`,
    ].filter(Boolean);
    return `
      <section class="sample-result-card sample-result-provenance">
        <div class="sample-result-card-head"><h4>复核信息</h4><span>输入、版本与日志</span></div>
        <div class="sample-result-provenance-grid">
          <article><span>输入 FASTA MD5</span><strong>${escapeHtml(provenance.input_fasta_md5 || "-")}</strong></article>
          <article><span>输入 FASTA SHA256</span><strong>${escapeHtml(provenance.input_fasta_sha256 || "-")}</strong></article>
          <article><span>软件版本</span><strong>${escapeHtml(softwareLabels.join("；") || "未记录")}</strong></article>
          <article><span>知识库版本</span><strong>${escapeHtml(dbLabels.join("；") || "未记录")}</strong></article>
          <article><span>分析日志</span><strong title="${escapeAttr(provenance.pipeline_log_path || "")}">${escapeHtml(provenance.pipeline_log_path || "-")}</strong></article>
          <article><span>失败/跳过原因</span><strong>${escapeHtml(provenance.failed_reason || "未记录")}</strong></article>
        </div>
      </section>
    `;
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
  
  function renderNmTypingInterpretation(interpretation, options = {}) {
    const item = interpretation || {};
    const compact = Boolean(options.compact);
    const reasons = Array.isArray(item.reasons) ? item.reasons : [];
    const recommendations = Array.isArray(item.recommendations) ? item.recommendations : [];
    const tags = Array.isArray(item.tags) ? item.tags : [];
    const risk = String(item.risk_level || "unknown").toLowerCase();
    return `
      <section class="sample-result-nm-interpretation is-${escapeAttr(risk)} ${compact ? "is-compact" : ""}">
        <div class="sample-result-nm-interpretation-head">
          <div>
            <span>NM 分型判读</span>
            <strong>${escapeHtml(item.summary || "当前样本缺少可用于 NM 分型解释的信息。")}</strong>
          </div>
          ${renderSampleStatusBadge(item.risk_label || typingRiskLabel(risk), nmTypingRiskTone(risk))}
        </div>
        ${compact ? "" : `
          <div class="sample-result-nm-facts">
            <div><span>血清群</span><strong>${escapeHtml(item.normalized_serogroup || "-")}</strong></div>
            <div><span>ST</span><strong>${escapeHtml(item.normalized_st || "-")}</strong></div>
            <div><span>Clonal complex</span><strong>${escapeHtml(item.clonal_complex?.name || "-")}</strong></div>
            <div><span>Knowledge</span><strong>${escapeHtml(item.version || "-")}</strong></div>
          </div>
          <div class="sample-result-nm-columns">
            <div>
              <h5>判读依据</h5>
              <ul>${reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join("") || "<li>暂无可用依据。</li>"}</ul>
            </div>
            <div>
              <h5>复核建议</h5>
              <ul>${recommendations.map((text) => `<li>${escapeHtml(text)}</li>`).join("") || "<li>保留完整证据链。</li>"}</ul>
            </div>
          </div>
          ${tags.length ? `<div class="sample-result-nm-tags">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
        `}
      </section>
    `;
  }
  
  function buildClientNmTypingInterpretation({ st, serogroup, sampleSource } = {}) {
    const normalizedSt = normalizeClientSt(st);
    const normalizedSerogroup = normalizeClientSerogroup(serogroup);
    const loadedTyping = state.knowledge?.nm_typing || {};
    const typing = {
      ...FALLBACK_NM_TYPING_KNOWLEDGE,
      ...loadedTyping,
      serogroups: Array.isArray(loadedTyping.serogroups) && loadedTyping.serogroups.length ? loadedTyping.serogroups : FALLBACK_NM_TYPING_KNOWLEDGE.serogroups,
      clonal_complexes: Array.isArray(loadedTyping.clonal_complexes) && loadedTyping.clonal_complexes.length ? loadedTyping.clonal_complexes : FALLBACK_NM_TYPING_KNOWLEDGE.clonal_complexes,
    };
    const serogroupRecord = (typing.serogroups || []).find((item) => normalizeClientSerogroup(item.id) === normalizedSerogroup) || null;
    const complexRecord = (typing.clonal_complexes || []).find((item) => (item.representative_sts || []).map(normalizeClientSt).includes(normalizedSt)) || null;
    const reasons = [];
    const recommendations = [];
    const tags = [];
    let risk = "routine";
    if (serogroupRecord) {
      risk = maxClientNmRisk(risk, serogroupRecord.priority);
      reasons.push(`血清群 ${normalizedSerogroup}：${serogroupRecord.global_signal || ""}`);
      tags.push(`serogroup:${normalizedSerogroup}`);
    }
    if (complexRecord) {
      risk = maxClientNmRisk(risk, complexRecord.risk_level);
      reasons.push(`${complexRecord.name || complexRecord.id}：${complexRecord.interpretation || ""}`);
      recommendations.push(...(complexRecord.watch_for || []));
      tags.push(complexRecord.id || "");
    }
    if (normalizedSerogroup && complexRecord) {
      const typical = new Set((complexRecord.typical_serogroups || []).map(normalizeClientSerogroup));
      if (typical.size && !typical.has(normalizedSerogroup)) {
        risk = maxClientNmRisk(risk, "high");
        reasons.push("血清群与该 clonal complex 的常见组合不一致，需排除 capsule switching、污染或混样。");
        recommendations.push("复核 cps 区域、组装完整性和样本混杂信号。");
        tags.push("capsule-switch-review");
      }
    }
    if (["C", "W"].includes(normalizedSerogroup) && complexRecord?.id === "cc11") {
      risk = "critical";
      reasons.push(`${normalizedSerogroup} 群 + ST-11 complex 是高优先级组合，需主动评估聚集性和传播风险。`);
      recommendations.push("立即核对同科室/同时间窗相似 ST 或血清群样本。");
      tags.push(`${normalizedSerogroup}:cc11`);
    }
    if (normalizedSerogroup === "C" && complexRecord?.id === "cc4821") {
      risk = "critical";
      reasons.push("C 群 + ST-4821 complex 是中国本地监测中必须抬高优先级的组合。");
      recommendations.push("联动查看耐药位点、PorA/FetA，并进行本地传播线索排查。");
      tags.push("C:cc4821");
    }
    if (/blood|csf|脑脊液|血液|无菌|sterile/i.test(String(sampleSource || ""))) {
      risk = maxClientNmRisk(risk, "high");
      reasons.push("样本来源提示侵袭性场景，少见或不可分群结果也不能降级处理。");
      recommendations.push("按侵袭性脑膜炎奈瑟菌结果进行临床与公共卫生复核。");
      tags.push("invasive-source");
    }
    if (!reasons.length) {
      risk = "unknown";
      reasons.push("当前样本缺少可用于 NM 分型解释的 ST 或血清群信息。");
      recommendations.push("补充分型结果后再生成公共卫生解释。");
    }
    return {
      risk_level: risk,
      risk_label: nmTypingRiskLabel(risk),
      normalized_st: normalizedSt,
      normalized_serogroup: normalizedSerogroup,
      clonal_complex: complexRecord || {},
      serogroup: serogroupRecord || {},
      summary: buildClientNmSummary(risk, normalizedSt, normalizedSerogroup, complexRecord),
      reasons: unique([...reasons]),
      recommendations: unique(recommendations.length ? recommendations : ["保留 ST、clonal complex、血清群、PorA/FetA 与样本来源共同解释。"]).slice(0, 6),
      tags: unique(tags).filter(Boolean),
      version: typing.version || "client-fallback",
    };
  }
  
  function normalizeClientSt(value) {
    const text = String(value || "").trim();
    if (!text || ["-", "未分型", "NA", "N/A"].includes(text)) return "";
    const match = text.match(/(?:ST[-_\s]*)?(\d+)/i);
    return match ? `ST-${match[1]}` : text.toUpperCase();
  }
  
  function normalizeClientSerogroup(value) {
    const text = String(value || "").trim();
    if (!text || ["-", "未判定", "NA", "N/A"].includes(text)) return "";
    const upper = text.toUpperCase();
    if (upper === "NG" || upper.includes("NON") || text.includes("不可") || text.includes("未分群")) return "NG";
    const match = upper.match(/(?:SEROGROUP|GROUP|血清群)?\s*([ABCWXY])\b/);
    return match ? match[1] : upper;
  }
  
  function maxClientNmRisk(current, candidate) {
    const order = { unknown: 0, routine: 1, moderate: 2, high: 3, critical: 4 };
    const currentKey = String(current || "routine").toLowerCase();
    const candidateKey = String(candidate || "routine").toLowerCase();
    return (order[candidateKey] || 1) > (order[currentKey] || 1) ? candidateKey : currentKey;
  }
  
  function nmTypingRiskLabel(value) {
    return ({ critical: "高优先级", high: "需关注", moderate: "中等关注", routine: "常规解释", unknown: "信息不足" }[String(value || "").toLowerCase()] || "常规解释");
  }
  
  function nmTypingRiskTone(value) {
    return ({ critical: "is-danger", high: "is-warning", moderate: "is-neutral", routine: "is-success", unknown: "is-neutral" }[String(value || "").toLowerCase()] || "is-neutral");
  }
  
  function buildClientNmSummary(risk, st, serogroup, complexRecord) {
    const parts = [serogroup && `${serogroup} 群`, st, complexRecord?.name].filter(Boolean);
    if (!parts.length) return "当前样本缺少 ST/血清群信息，暂不能生成可靠 NM 分型解释。";
    const lead = parts.join(" / ");
    if (risk === "critical") return `${lead} 命中高优先级分型组合，应立即纳入聚集性和传播风险复核。`;
    if (risk === "high") return `${lead} 具有明确公共卫生解释价值，建议同步查看来源、时间窗和耐药/抗原位点。`;
    return `${lead} 已匹配本地 NM 分型知识库，可作为报告解释和后续监测标签。`;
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
        ${renderMobileResultEvidenceList(exportKey, rows, { keys, labels, limit })}
      </div>
    `;
  }
  
  function renderMobileResultEvidenceList(exportKey, rows, config = {}) {
    const keys = config.keys || [];
    const labels = config.labels || keys;
    const limit = Number(config.limit || 8);
    const cardRows = rows.slice(0, Math.min(rows.length, limit));
    return `
      <div class="sample-result-mobile-evidence-cards" data-result-card-list="${escapeAttr(exportKey)}">
        ${cardRows.map((row, index) => {
          const titleKey = mobileEvidenceTitleKey(exportKey, keys);
          const title = row?.[titleKey] || row?.[keys[0]] || "-";
          const subtitle = mobileEvidenceSubtitle(exportKey, row, keys);
          const tone = mobileEvidenceTone(exportKey, row);
          const fields = keys.filter((key) => key !== titleKey).slice(0, 4);
          return `
            <article class="${tone}" data-result-card data-filter-text="${escapeAttr(sampleResultFilterText(row, keys))}" data-default-hidden="${index >= limit ? "true" : "false"}" ${index >= limit ? "hidden" : ""}>
              <div class="sample-result-mobile-card-head">
                <div>
                  <span>${escapeHtml(labels[keys.indexOf(titleKey)] || labels[0] || "证据")}</span>
                  <strong>${escapeHtml(title)}</strong>
                  ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}
                </div>
                ${mobileEvidenceBadge(exportKey, row)}
              </div>
              <dl>
                ${fields.map((key) => `
                  <div>
                    <dt>${escapeHtml(labels[keys.indexOf(key)] || key)}</dt>
                    <dd>${stripHtml(sampleResultCellHtml(row, key))}</dd>
                  </div>
                `).join("")}
              </dl>
            </article>
          `;
        }).join("")}
        ${rows.length > cardRows.length ? `<p class="sample-result-mobile-evidence-more">手机端先显示 ${formatNumber(cardRows.length)} 条摘要；完整 ${formatNumber(rows.length)} 条可用筛选表或 CSV 导出查看。</p>` : ""}
      </div>
    `;
  }
  
  function mobileEvidenceTitleKey(exportKey, keys) {
    return {
      pubmlst_alleles: "locus_display",
      amr_mutations: "gene",
      card_genes: "基因名称",
      vfdb_genes: "基因名称",
      mge_risk: "gene_name",
      assembly_contigs: "序列名称",
      evidence_files: "label",
    }[exportKey] || keys[0];
  }
  
  function mobileEvidenceSubtitle(exportKey, row, keys) {
    if (exportKey === "pubmlst_alleles") return [row.allele_display && `等位基因 ${row.allele_display}`, row.pident_display && `${row.pident_display}%`, row.allele_coverage_display && `覆盖 ${row.allele_coverage_display}%`].filter(Boolean).join(" · ");
    if (exportKey === "amr_mutations") return [row.drug, row.protein_change].filter(Boolean).join(" · ");
    if (exportKey === "card_genes") return [row["耐药药物"], row["一致性%"] && `一致性 ${row["一致性%"]}%`].filter(Boolean).join(" · ");
    if (exportKey === "vfdb_genes") return [row["VF名称"], row["一致性%"] && `一致性 ${row["一致性%"]}%`].filter(Boolean).join(" · ");
    if (exportKey === "mge_risk") return [row.gene_type, row.risk_statement].filter(Boolean).join(" · ");
    if (exportKey === "evidence_files") return [row.filename, row.size_label].filter(Boolean).join(" · ");
    return keys.slice(1, 3).map((key) => row?.[key]).filter(Boolean).join(" · ");
  }
  
  function mobileEvidenceTone(exportKey, row) {
    if (exportKey === "pubmlst_alleles") return `evidence-${escapeAttr(row.evidence_level || "neutral")}`;
    if (exportKey === "amr_mutations" && String(row.evidence_strength || "").toLowerCase() === "strong") return "is-danger";
    if (exportKey === "mge_risk" && /high|高|yes|true|是/i.test(`${row.risk_level || ""} ${row.within_mge_boundary || ""}`)) return "is-danger";
    if (exportKey === "evidence_files" && !row.exists) return "is-warning";
    return "is-neutral";
  }
  
  function mobileEvidenceBadge(exportKey, row) {
    if (exportKey === "pubmlst_alleles") return renderSampleStatusBadge(row.evidence_label || "证据", sampleResultEvidenceTone(row.evidence_level));
    if (exportKey === "amr_mutations") return renderSampleStatusBadge(row.evidence_strength || "证据", String(row.evidence_strength || "").toLowerCase() === "strong" ? "is-danger" : "is-neutral");
    if (exportKey === "mge_risk") return renderSampleStatusBadge(row.risk_level || "风险", mobileEvidenceTone(exportKey, row) === "is-danger" ? "is-danger" : "is-neutral");
    if (exportKey === "evidence_files") return renderSampleStatusBadge(row.exists_label || "文件", row.exists ? "is-success" : "is-warning");
    return "";
  }
  
  function stripHtml(value) {
    const template = document.createElement("template");
    template.innerHTML = String(value ?? "");
    return template.content.textContent || "";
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
    const relatedButton = event.target.closest("[data-related-analysis-sample]");
    if (relatedButton) {
      const sampleKey = relatedButton.dataset.relatedAnalysisSample || "";
      if (sampleKey) openSampleAnalysisResult(sampleKey, { returnTarget: state.sampleAnalysisReturnTarget || "analysis-results-view" });
      return;
    }
    const sectionButton = event.target.closest("[data-sample-result-section]");
    if (sectionButton) {
      const key = sectionButton.dataset.sampleResultSection;
      const section = $(`#sample-result-${CSS.escape(key)}`);
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
      sectionButton.closest(".sample-result-shell")?.querySelectorAll("[data-sample-result-section]").forEach((button) => button.classList.toggle("active", button.dataset.sampleResultSection === key));
      return;
    }
    const button = event.target.closest("[data-sample-result-export]");
    if (!button) return;
    const exportKey = button.dataset.sampleResultExport;
    if (exportKey === "review-package") {
      exportSampleReviewPackage();
      return;
    }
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
    wrap.querySelectorAll("[data-result-card]").forEach((card) => {
      const matched = query ? card.dataset.filterText.includes(query) : card.dataset.defaultHidden !== "true";
      card.hidden = !matched;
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

  function exportSampleReviewPackage() {
    const result = state.sampleAnalysisResult;
    const sampleKey = result?.sample?.sample_key;
    if (!sampleKey) return;
    window.location.href = `/api/database/samples/${encodeURIComponent(sampleKey)}/review-package`;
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

  Object.assign(runtime, {
    loadLatestAnalysisJob,
    startAnalysisJobPolling,
    stopAnalysisJobPolling,
    pollAnalysisJob,
    isAnalysisJobActive,
    analysisLockedSampleKeys,
    isSampleAnalysisLocked,
    renderTaskCenterCard,
    bindAnalysisJobControlButtons,
    controlAnalysisJob,
    updateAnalysisJobInline,
    renderAnalysisJobProgress,
    handleRecordAction,
    renderAnalysisPreviewResult,
    openDeleteSampleModal,
    confirmDeleteSample,
    openSampleAnalysisResult,
    openSampleAnalysisDetail,
    closeSampleAnalysisDetail,
    renderSampleAnalysisResult,
    scrollMobileSampleResultIntoView,
    renderMobileTypingDashboard,
    renderMobileMlstEvidence,
    renderMobileCgmlstEvidence,
    renderCgmlstV3Summary,
    sampleCgmlstStatusLabel,
    renderSampleMetric,
    renderSerotypeIssue,
    renderNmTypingInterpretation,
    buildClientNmTypingInterpretation,
    normalizeClientSt,
    normalizeClientSerogroup,
    maxClientNmRisk,
    nmTypingRiskLabel,
    nmTypingRiskTone,
    buildClientNmSummary,
    renderSampleResultInsightCards,
    renderSampleStatusBadge,
    sampleResultReadableBp,
    renderAlleleStrip,
    renderTypingEvidenceSummary,
    sampleResultLocusRows,
    cleanLocusValue,
    cleanAlleleValue,
    sampleResultLocusCategory,
    sampleResultEvidenceLevel,
    sampleResultCoverageDisplay,
    renderLocusTypingCards,
    sampleResultEvidenceTone,
    renderMiniBars,
    renderResultTable,
    renderMobileResultEvidenceList,
    mobileEvidenceTitleKey,
    mobileEvidenceSubtitle,
    mobileEvidenceTone,
    mobileEvidenceBadge,
    stripHtml,
    sampleResultCellHtml,
    sampleResultFilterText,
    sampleResultFileRows,
    sampleResultReadableBytes,
    handleSampleResultAction,
    handleSampleResultFilter,
    exportSampleAnalysisResultJson,
    exportSampleAnalysisResultTable,
    sampleAnalysisExportTable,
    rowsToCsv,
    csvCell,
  });
}

export function linkFeaturesAnalysisResults(runtime) {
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
