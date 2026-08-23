let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadAll, loadUsers, loadTemplates, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, renderStatsLoading, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, pubmlstJobDetails, renderUser, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, csvCell, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

export function installFeaturesGovernanceImplementation(runtime) {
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
  
  function renderGovernanceChrome(role = state.currentUser?.role) {
    const isAdmin = role === "admin";
    const isGroup = role === "group_admin";
    const kicker = $("#database-governance-kicker");
    const heading = $("#database-governance-heading");
    const note = $("#database-governance-note");
    const releaseButton = $("#open-database-release-modal-secondary");
    if (kicker) kicker.textContent = isAdmin ? "全局审核发布" : isGroup ? "本组提交" : "我的提交";
    if (heading) heading.textContent = isAdmin ? "审核与版本" : isGroup ? "本组提交进度" : "我的提交进度";
    if (note) {
      note.textContent = isAdmin
        ? "审核入库、发布快照与回退审计集中在这里完成。"
        : isGroup
          ? "查看本机构样本提交与入库状态；全局审批和主库发布由管理员处理。"
          : "查看自己提交到主数据库的审核进度；审批和主库发布由管理员处理。";
    }
    if (releaseButton) releaseButton.hidden = !isAdmin;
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
    target.querySelectorAll("[data-log-action-filter]").forEach((control) => control.addEventListener("change", (event) => {
      state.logActionFilter = event.target.value;
      renderSubmissions();
    }));
    target.querySelectorAll("[data-log-time-filter]").forEach((control) => control.addEventListener("change", (event) => {
      state.logTimeFilter = event.target.value;
      renderSubmissions();
    }));
    target.querySelectorAll("[data-log-search]").forEach((control) => control.addEventListener("input", (event) => {
      state.logSearch = event.target.value.trim().toLowerCase();
      renderSubmissions();
    }));
  }
  
  function renderGovernanceBoard(includeReleases) {
    if (state.currentUser?.role !== "admin") return renderUserSubmissionBoard();
    return renderAdminGovernanceBoard(includeReleases);
  }
  
  function renderAdminGovernanceBoard(includeReleases) {
    const actionCounts = countBy(state.logs, (item) => item.action || "unknown");
    const pendingItems = state.submissions.filter((item) => !["approved", "rejected"].includes(item.status));
    const handledItems = state.submissions.filter((item) => ["approved", "rejected"].includes(item.status));
    const orderedSubmissions = [...pendingItems, ...handledItems];
    const pendingCount = pendingItems.length;
    const latestRelease = state.releases[0];
    const latestReleaseLabel = latestRelease?.version_label || "尚未发布";
    const latestReleaseTime = latestRelease?.created_at ? formatDateTime(latestRelease.created_at) : "";
    const focusTitle = pendingCount ? `${pendingCount} 条申请等待审核` : "审核队列已清空";
    const focusBody = pendingCount
      ? "先处理待审核提交，再发布主库版本，避免把未审核样本混入正式快照。"
      : state.releases.length
        ? `当前主库最新版本为 ${latestReleaseLabel}${latestReleaseTime ? `，发布时间 ${latestReleaseTime}` : ""}。`
        : "确认主库样本后，可以发布首个命名版本。";
    return `
      ${renderMobileGovernanceBoard(includeReleases)}
      <section class="database-governance-command ${pendingCount ? "needs-review" : "is-clear"}" aria-label="治理状态控制台">
        <div class="database-governance-command-main">
          <span>当前治理状态</span>
          <strong>${escapeHtml(focusTitle)}</strong>
          <p>${escapeHtml(focusBody)}</p>
          <div class="database-governance-flow" aria-label="治理流程">
            <span>样本提交</span>
            <span>审核入库</span>
            <span>发布快照</span>
          </div>
        </div>
        <div class="database-governance-command-facts" aria-label="关键治理指标">
          ${renderGovernanceFact("待审核", pendingCount, pendingCount ? "需要处理" : "无待办", pendingCount ? "is-warning" : "is-calm")}
          ${renderGovernanceFact("最新版本", latestReleaseLabel, latestReleaseTime || "等待发布", latestRelease ? "is-calm" : "is-warning")}
          ${renderGovernanceFact("回退记录", actionCounts.rollback || 0, (actionCounts.rollback || 0) ? "已有回退" : "暂无回退", (actionCounts.rollback || 0) ? "is-warning" : "is-calm")}
        </div>
      </section>
      <div class="database-governance-grid">
        <div class="database-review-board database-review-board-primary">
          <div class="database-review-board-head">
            <div>
              <span class="database-board-kicker">行动收件箱</span>
              <h3>${pendingCount ? "待审核提交" : "审核队列"}</h3>
              <p>${pendingCount ? "先处理这些提交，再发布主库快照。" : "当前没有阻塞主库发布的审核申请。"}</p>
            </div>
            <strong class="database-board-count">${escapeHtml(String(pendingCount))}</strong>
          </div>
          <div class="database-review-list">
            ${orderedSubmissions.length ? orderedSubmissions.map((item) => renderSubmissionCard(item, "admin")).join("") : renderGovernanceEmptyCard("队列已清空", "没有待审核样本。可以查看版本账本，或发布当前主库快照。")}
          </div>
        </div>
        ${includeReleases ? `
          <div class="database-review-board database-release-board">
            <div class="database-review-board-head">
              <div>
                <span class="database-board-kicker">版本账本</span>
                <h3>主库版本</h3>
                <p>按发布时间追踪快照、差异与回退影响。</p>
              </div>
              <strong class="database-board-count">${escapeHtml(String(state.releases.length))}</strong>
            </div>
            <div class="database-review-list">
              ${state.releases.length ? state.releases.map((item, index) => renderReleaseCard(item, index)).join("") : renderGovernanceEmptyCard("尚未发布版本", "确认主库样本后，可以发布第一个命名快照。")}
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

  function renderGovernanceFact(label, value, note, tone = "is-calm") {
    return `
      <article class="${escapeAttr(tone)}">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value))}</strong>
        <small>${escapeHtml(note)}</small>
      </article>
    `;
  }

  function renderGovernanceEmptyCard(title, body) {
    return `
      <article class="database-review-card database-empty-card database-governance-empty-state">
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(body)}</p>
      </article>
    `;
  }
  
  function renderUserSubmissionBoard() {
    const pending = state.submissions.filter((item) => item.status === "pending");
    const approved = state.submissions.filter((item) => item.status === "approved");
    const rejected = state.submissions.filter((item) => item.status === "rejected");
    const total = state.submissions.length;
    const headline = pending.length
      ? `${pending.length} 个样本正在等待管理员审核`
      : total
        ? "我的提交都已处理"
        : "还没有提交到主数据库的样本";
    const orderedItems = [...pending, ...approved, ...rejected];
    return `
      ${renderMobileUserSubmissionBoard({ pending, approved, rejected, total, headline, orderedItems })}
      <div class="database-governance-summary database-user-submission-summary">
        <article class="${pending.length ? "is-warning" : "is-calm"}">
          <span>待审核</span>
          <strong>${escapeHtml(String(pending.length))}</strong>
          <small>${pending.length ? "等待管理员处理" : "当前无待办"}</small>
        </article>
        <article>
          <span>已通过</span>
          <strong>${escapeHtml(String(approved.length))}</strong>
          <small>已进入主数据库</small>
        </article>
        <article>
          <span>已拒绝</span>
          <strong>${escapeHtml(String(rejected.length))}</strong>
          <small>需根据备注调整</small>
        </article>
        <article>
          <span>我的提交</span>
          <strong>${escapeHtml(String(total))}</strong>
          <small>仅显示当前账号</small>
        </article>
      </div>
      <div class="database-user-submission-hero ${pending.length ? "needs-review" : "is-clear"}">
        <div>
          <span>提交总览</span>
          <strong>${escapeHtml(headline)}</strong>
          <p>${escapeHtml("每个样本独立流转：提交后等待管理员审核，通过后进入主数据库；被拒绝的样本按备注调整后可重新提交。")}</p>
        </div>
        <b>${escapeHtml(total ? `${total} 个提交` : "暂无提交")}</b>
      </div>
      <section class="database-review-board database-user-submission-board">
        <div class="database-review-board-head">
          <div>
            <span class="database-board-kicker">Submission Worklist</span>
            <h3>样本提交清单</h3>
            <p>每条样本都有独立审核进度，按待处理优先展示。</p>
          </div>
          <strong class="database-board-count">${escapeHtml(String(total))}</strong>
        </div>
        <div class="database-user-submission-statusbar" aria-label="提交状态汇总">
          <span class="is-pending">待审核 ${escapeHtml(String(pending.length))}</span>
          <span class="is-approved">已通过 ${escapeHtml(String(approved.length))}</span>
          <span class="is-rejected">已拒绝 ${escapeHtml(String(rejected.length))}</span>
        </div>
        <div class="database-user-submission-list">
          ${orderedItems.length ? orderedItems.map(renderUserSubmissionRow).join("") : renderUserSubmissionEmptyState()}
        </div>
      </section>
    `;
  }
  
  function renderSubmissionStepList(status) {
    const isApproved = status === "approved";
    const isRejected = status === "rejected";
    return `
      <ol class="database-user-submission-steps" aria-label="样本审核进度">
        <li class="is-done"><b>1</b><span>已提交</span></li>
        <li class="${isApproved || isRejected ? "is-done" : "is-current"}"><b>2</b><span>${escapeHtml(isApproved || isRejected ? "已审核" : "审核中")}</span></li>
        <li class="${isApproved ? "is-done" : isRejected ? "is-rejected" : ""}"><b>3</b><span>${escapeHtml(isApproved ? "已入主库" : isRejected ? "未入库" : "待入库")}</span></li>
      </ol>
    `;
  }
  
  function reviewedText(item) {
    if (!item.reviewed_by && !item.reviewed_at) return "";
    return [
      item.reviewed_by ? `审核人 ${item.reviewed_by}` : "",
      item.reviewed_at ? `审核时间 ${formatDateTime(item.reviewed_at) || item.reviewed_at}` : "",
    ].filter(Boolean).join(" · ");
  }
  
  function submittedText(item) {
    return [
      item.owner ? `提交人 ${item.owner}` : "",
      item.owner_group,
      item.created_at ? `提交时间 ${formatDateTime(item.created_at) || item.created_at}` : "",
    ].filter(Boolean).join(" · ");
  }
  
  function submissionStatusSummary(item) {
    const status = item.status || "pending";
    if (status === "approved") return "样本已通过审核并进入主数据库。";
    if (status === "rejected") return item.review_note ? `样本未进入主数据库：${item.review_note}` : "样本未进入主数据库，管理员未填写备注。";
    return "样本已提交，正在等待管理员审核。";
  }
  
  function renderSubmissionSecondaryMeta(item) {
    const reviewed = reviewedText(item);
    if (!reviewed) return "";
    return `<p class="database-user-submission-reviewed">${escapeHtml(reviewed)}</p>`;
  }
  
  function renderSubmissionIdentifiers(item) {
    const values = [
      item.personal_sample_key ? `个人库 ${item.personal_sample_key}` : "",
      item.request_id ? `申请 ${String(item.request_id).replace(/^submission::/, "").slice(0, 10)}` : "",
    ].filter(Boolean);
    if (!values.length) return "";
    return `
      <div class="database-user-submission-identifiers">
        ${values.map((value) => `<code>${escapeHtml(value)}</code>`).join("")}
      </div>
    `;
  }
  
  function renderSubmissionStatusPanel(item) {
    const status = item.status || "pending";
    return `
      <div class="database-user-submission-side">
        <span class="database-metadata-status-badge ${escapeAttr(submissionStatusTone(status))}">${escapeHtml(statusLabel(status))}</span>
        ${renderSubmissionStepList(status)}
      </div>
    `;
  }
  
  function renderSubmissionMainPanel(item) {
    const status = item.status || "pending";
    return `
      <div class="database-user-submission-main">
        <div class="database-user-submission-title">
          <strong>${escapeHtml(item.sample_name || "-")}</strong>
          <span>${escapeHtml(statusLabel(status))}</span>
        </div>
        <p>${escapeHtml(submittedText(item) || "提交信息未记录")}</p>
        ${renderSubmissionSecondaryMeta(item)}
        ${renderSubmissionIdentifiers(item)}
        <div class="database-submission-status-note">${escapeHtml(submissionStatusSummary(item))}</div>
      </div>
    `;
  }
  
  function renderUserSubmissionRow(item) {
    const status = item.status || "pending";
    return `
      <article class="database-user-submission-row is-${escapeAttr(status)}">
        ${renderSubmissionStatusPanel(item)}
        ${renderSubmissionMainPanel(item)}
      </article>
    `;
  }
  
  function renderUserSubmissionEmptyState() {
    return `
      <article class="database-user-submission-empty">
        <strong>还没有提交记录</strong>
        <p>从数据库中选择个人样本并提交主库审核后，每个样本的进度会显示在这里。</p>
      </article>
    `;
  }
  
  function renderMobileGovernanceBoard(includeReleases) {
    const actionCounts = countBy(state.logs, (item) => item.action || "unknown");
    const pending = state.submissions.filter((item) => !["approved", "rejected"].includes(item.status));
    const handled = state.submissions.filter((item) => ["approved", "rejected"].includes(item.status));
    const pendingCount = pending.length;
    const latestRelease = state.releases[0];
    const latestReleaseLabel = latestRelease?.version_label || "尚未发布";
    const latestReleaseTime = latestRelease?.created_at ? formatDateTime(latestRelease.created_at) : "";
    const focusTitle = pendingCount ? `${pendingCount} 条申请等待审核` : "审核队列已清空";
    const focusBody = pendingCount
      ? "先处理待审核提交，再发布主库版本，避免把未审核样本混入正式快照。"
      : state.releases.length
        ? `当前主库最新版本为 ${latestReleaseLabel}${latestReleaseTime ? `，发布时间 ${latestReleaseTime}` : ""}。`
        : "确认主库样本后，可以发布首个命名版本。";
    const orderedSubmissions = [...pending, ...handled];
    return `
      <section class="mobile-governance-dashboard" aria-label="手机审核发布">
        ${renderMobileGovernanceSummary({
          actionCounts,
          pendingCount,
          latestRelease,
          focusTitle,
          focusBody,
        })}
        ${renderMobileReviewQueue(orderedSubmissions, pendingCount)}
        ${includeReleases ? renderMobileReleaseCards(state.releases) : ""}
        ${includeReleases ? renderMobileVersionTimeline(filteredVersionLogs(), actionCounts) : ""}
      </section>
    `;
  }
  
  function renderMobileGovernanceSummary({ actionCounts, pendingCount, latestRelease, focusTitle, focusBody }) {
    const rollbackCount = Number(actionCounts.rollback || 0);
    return `
      <section class="mobile-governance-summary" aria-label="治理摘要">
        <div class="mobile-governance-kpis">
          ${renderMobileGovernanceKpi("待审核", pendingCount, pendingCount ? "需要处理" : "当前无待办", pendingCount ? "is-warning" : "is-calm")}
          ${renderMobileGovernanceKpi("当前版本", latestRelease?.version_label || "未发布", latestRelease?.created_at ? formatDateTime(latestRelease.created_at) : "等待发布", latestRelease ? "is-calm" : "is-warning")}
          ${renderMobileGovernanceKpi("发布记录", Number(actionCounts.release || 0), "命名快照", "is-calm")}
          ${renderMobileGovernanceKpi("回退风险", rollbackCount, rollbackCount ? "已有回退记录" : "暂无回退", rollbackCount ? "is-warning" : "is-calm")}
        </div>
        <article class="mobile-governance-focus ${pendingCount ? "needs-review" : "is-clear"}">
          <span>当前重点</span>
          <strong>${escapeHtml(focusTitle)}</strong>
          <p>${escapeHtml(focusBody)}</p>
          <div class="mobile-governance-actions" aria-label="治理快捷入口">
            <a href="#mobile-review-queue">处理审核</a>
            <a href="#mobile-release-snapshots">查看版本</a>
            <a href="#mobile-version-timeline">操作日志</a>
          </div>
        </article>
        <div class="mobile-governance-flow" aria-label="治理流程">
          <span>样本提交</span>
          <span>审核入库</span>
          <span>发布快照</span>
        </div>
      </section>
    `;
  }
  
  function renderMobileGovernanceKpi(label, value, note, tone = "is-calm") {
    return `
      <article class="${escapeAttr(tone)}">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value))}</strong>
        <small>${escapeHtml(note)}</small>
      </article>
    `;
  }
  
  function renderMobileReviewQueue(items, pendingCount) {
    return `
      <section class="mobile-governance-section" id="mobile-review-queue" aria-label="审核队列">
        <div class="mobile-governance-section-head">
          <div>
            <span>审核队列</span>
            <strong>${pendingCount ? `${pendingCount} 条待处理` : "当前无待办"}</strong>
          </div>
          <b>${escapeHtml(String(items.length))}</b>
        </div>
        <div class="mobile-governance-card-list">
          ${items.length ? items.map(renderMobileReviewCard).join("") : `
            <article class="mobile-governance-empty">
              <strong>暂无审核申请</strong>
              <p>队列清空后，可以继续查看版本快照或操作日志。</p>
            </article>
          `}
        </div>
      </section>
    `;
  }
  
  function renderMobileReviewCard(item) {
    const status = item.status || "pending";
    const isPending = !["approved", "rejected"].includes(status);
    return `
      <article class="mobile-governance-card mobile-review-card ${isPending ? "is-pending" : "is-muted"}">
        <div class="mobile-governance-card-head">
          <div>
            <span>${escapeHtml(item.owner_group || "提交机构未记录")}</span>
            <strong>${escapeHtml(item.sample_name || "-")}</strong>
          </div>
          <b class="database-metadata-status-badge ${escapeAttr(submissionStatusTone(status))}">${escapeHtml(statusLabel(status))}</b>
        </div>
        <p>${escapeHtml(submittedText(item) || "提交信息未记录")}</p>
        ${item.review_note ? `<p class="mobile-governance-note">${escapeHtml(item.review_note)}</p>` : ""}
        ${item.can_review ? `
          <div class="mobile-governance-card-actions">
            <button class="database-action-button database-action-button-primary" data-review="approve" data-id="${escapeAttr(item.request_id)}" type="button">通过</button>
            <button class="database-action-button database-action-button-subtle danger" data-review="reject" data-id="${escapeAttr(item.request_id)}" type="button">拒绝</button>
          </div>
        ` : ""}
      </article>
    `;
  }
  
  function renderMobileReleaseCards(releases) {
    return `
      <section class="mobile-governance-section" id="mobile-release-snapshots" aria-label="版本快照">
        <div class="mobile-governance-section-head">
          <div>
            <span>版本快照</span>
            <strong>${releases.length ? "主库版本" : "尚未发布"}</strong>
          </div>
          <b>${escapeHtml(String(releases.length))}</b>
        </div>
        <div class="mobile-governance-card-list">
          ${releases.length ? releases.map(renderMobileReleaseCard).join("") : `
            <article class="mobile-governance-empty">
              <strong>暂无发布版本</strong>
              <p>完成主库确认后，可以发布首个命名快照。</p>
            </article>
          `}
        </div>
      </section>
    `;
  }
  
  function renderMobileReleaseCard(item, index = 0) {
    const storageLabel = item.storage_mode === "delta" ? "增量差异" : "全量快照";
    const sampleCount = Number(item.snapshot_count || 0);
    return `
      <article class="mobile-governance-card mobile-release-card ${index === 0 ? "is-latest" : ""}">
        <div class="mobile-governance-card-head">
          <div>
            <span>${escapeHtml(storageLabel)}</span>
            <strong>${escapeHtml(item.version_label || "-")}</strong>
          </div>
          ${index === 0 ? `<b class="database-version-latest">最新</b>` : ""}
        </div>
        <p>${escapeHtml(item.summary || "未记录发布摘要")}</p>
        <dl class="mobile-governance-facts">
          <div><dt>样本</dt><dd>${escapeHtml(String(sampleCount))} 条</dd></div>
          <div><dt>操作者</dt><dd>${escapeHtml(item.operator || "-")}</dd></div>
          <div><dt>时间</dt><dd>${escapeHtml(item.created_at ? formatDateTime(item.created_at) : "-")}</dd></div>
        </dl>
        <div class="mobile-governance-card-actions">
          <button class="database-action-button database-action-button-subtle" data-restore-release="${escapeAttr(item.release_id || "")}" type="button">查看回退影响</button>
        </div>
      </article>
    `;
  }
  
  function renderMobileVersionTimeline(logs, actionCounts) {
    return `
      <section class="mobile-governance-section mobile-version-timeline" id="mobile-version-timeline" aria-label="操作时间线">
        <div class="mobile-governance-section-head">
          <div>
            <span>操作时间线</span>
            <strong>审计记录</strong>
          </div>
          <b>${escapeHtml(String(logs.length))}</b>
        </div>
        <div class="mobile-log-metrics">
          ${renderMobileGovernanceKpi("审核入库", Number(actionCounts.publish || 0), "publish", "is-calm")}
          ${renderMobileGovernanceKpi("发布", Number(actionCounts.release || 0), "release", "is-calm")}
          ${renderMobileGovernanceKpi("回退", Number(actionCounts.rollback || 0), "rollback", Number(actionCounts.rollback || 0) ? "is-warning" : "is-calm")}
        </div>
        <details class="mobile-log-filters">
          <summary>筛选日志</summary>
          <div class="mobile-log-filter-grid">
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
              <span>关键词</span>
              <input data-log-search type="search" value="${escapeAttr(state.logSearch)}" placeholder="样本、版本、操作者">
            </label>
          </div>
        </details>
        <p class="mobile-log-state">显示 ${escapeHtml(String(logs.length))} / ${escapeHtml(String(state.logs.length))} 条</p>
        <div class="mobile-governance-card-list">
          ${logs.length ? logs.map(renderMobileVersionLogCard).join("") : `
            <article class="mobile-governance-empty">
              <strong>没有匹配记录</strong>
              <p>调整动作、时间或关键词后再查看。</p>
            </article>
          `}
        </div>
      </section>
    `;
  }
  
  function renderMobileVersionLogCard(item) {
    const tone = item.action === "rollback" ? "is-danger" : item.action === "release" ? "is-success" : "is-warning";
    const payload = parseObject(item.payload_json);
    const changeText = [payload.added_count ? `新增 ${payload.added_count}` : "", payload.updated_count ? `更新 ${payload.updated_count}` : "", payload.deleted_count ? `删除 ${payload.deleted_count}` : ""].filter(Boolean).join(" · ");
    const identity = [item.sample_name, item.sample_key].filter(Boolean).join(" · ") || item.version_label || "-";
    return `
      <article class="mobile-governance-card mobile-log-card">
        <div class="mobile-governance-card-head">
          <div>
            <span>${escapeHtml(item.operator || "操作者未记录")}</span>
            <strong>${escapeHtml(identity)}</strong>
          </div>
          <b class="database-metadata-status-badge ${escapeAttr(tone)}">${escapeHtml(versionActionLabel(item.action))}</b>
        </div>
        <p>${escapeHtml(item.summary || "未记录摘要")}</p>
        ${changeText ? `<p class="mobile-governance-note">${escapeHtml(changeText)}</p>` : ""}
        <small>${escapeHtml(formatDateTime(item.created_at) || item.created_at || "")}</small>
      </article>
    `;
  }
  
  function renderMobileUserSubmissionBoard({ pending, approved, rejected, total, headline, orderedItems }) {
    return `
      <section class="mobile-governance-dashboard mobile-user-submission-dashboard" aria-label="手机提交审核">
        <section class="mobile-governance-summary">
          <div class="mobile-governance-kpis">
            ${renderMobileGovernanceKpi("待审核", pending.length, pending.length ? "等待管理员" : "无待办", pending.length ? "is-warning" : "is-calm")}
            ${renderMobileGovernanceKpi("已通过", approved.length, "已入主库", "is-calm")}
            ${renderMobileGovernanceKpi("已拒绝", rejected.length, rejected.length ? "需调整" : "无拒绝", rejected.length ? "is-warning" : "is-calm")}
            ${renderMobileGovernanceKpi("我的提交", total, "当前账号", "is-calm")}
          </div>
          <article class="mobile-governance-focus ${pending.length ? "needs-review" : "is-clear"}">
            <span>提交总览</span>
            <strong>${escapeHtml(headline)}</strong>
            <p>每个样本独立流转：提交后等待管理员审核，通过后进入主数据库。</p>
          </article>
        </section>
        <section class="mobile-governance-section">
          <div class="mobile-governance-section-head">
            <div>
              <span>样本提交清单</span>
              <strong>按待处理优先</strong>
            </div>
            <b>${escapeHtml(String(total))}</b>
          </div>
          <div class="mobile-governance-card-list">
            ${orderedItems.length ? orderedItems.map(renderMobileUserSubmissionCard).join("") : `
              <article class="mobile-governance-empty">
                <strong>还没有提交记录</strong>
                <p>从数据库中选择个人样本并提交主库审核后，进度会显示在这里。</p>
              </article>
            `}
          </div>
        </section>
      </section>
    `;
  }
  
  function renderMobileUserSubmissionCard(item) {
    const status = item.status || "pending";
    return `
      <article class="mobile-governance-card mobile-user-submission-card is-${escapeAttr(status)}">
        <div class="mobile-governance-card-head">
          <div>
            <span>${escapeHtml(item.owner_group || "提交机构未记录")}</span>
            <strong>${escapeHtml(item.sample_name || "-")}</strong>
          </div>
          <b class="database-metadata-status-badge ${escapeAttr(submissionStatusTone(status))}">${escapeHtml(statusLabel(status))}</b>
        </div>
        <p>${escapeHtml(submittedText(item) || "提交信息未记录")}</p>
        ${renderSubmissionIdentifiers(item)}
        <p class="mobile-governance-note">${escapeHtml(submissionStatusSummary(item))}</p>
      </article>
    `;
  }
  
  function submissionStatusTone(status) {
    return status === "approved" ? "is-success" : status === "rejected" ? "is-danger" : "is-warning";
  }
  
  function renderSubmissionCard(item, mode = "admin") {
    const badge = item.status === "approved" ? "is-success" : item.status === "rejected" ? "is-danger" : "is-warning";
    const isUserMode = mode === "user";
    const status = item.status || "pending";
    const isPending = !["approved", "rejected"].includes(status);
    const message = isUserMode ? userSubmissionStatusMessage(item) : "";
    return `
      <article class="database-review-card database-review-card-detailed ${isPending ? "is-pending" : "is-muted"}">
        <div class="database-review-card-head">
          <div>
            <strong>${escapeHtml(item.sample_name || "-")}</strong>
            <small>${escapeHtml(submittedText(item) || "提交信息未记录")}</small>
          </div>
          <span class="database-metadata-status-badge ${badge}">${escapeHtml(statusLabel(status))}</span>
        </div>
        ${message ? `<div class="database-submission-status-note">${escapeHtml(message)}</div>` : ""}
        ${!isUserMode && item.can_review ? `<div class="database-review-actions"><button class="database-action-button database-action-button-primary" data-review="approve" data-id="${escapeAttr(item.request_id)}" type="button">通过</button><button class="database-action-button database-action-button-subtle" data-review="reject" data-id="${escapeAttr(item.request_id)}" type="button">拒绝</button></div>` : ""}
      </article>
    `;
  }
  
  function userSubmissionStatusMessage(item) {
    if (item.status === "approved") return "已进入主数据库。";
    if (item.status === "rejected") return item.review_note || "管理员未填写备注。";
    return "已提交给管理员审核，当前账号不能审批。";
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
        <p title="${escapeAttr(item.summary || "未记录发布摘要")}">${escapeHtml(item.summary || "未记录发布摘要")}</p>
        <div class="database-version-meta">
          <span>${escapeHtml(storageLabel)}</span>
          <span>${escapeHtml(`${sampleCount} 条`)}</span>
          <small>${escapeHtml([item.operator, item.created_at ? formatDateTime(item.created_at) : ""].filter(Boolean).join(" · ") || "发布信息未记录")}</small>
        </div>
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
          <span class="database-board-kicker">审计流</span>
          <h3>操作时间线</h3>
          <p>按样本、版本、动作和时间追踪主库关键操作。</p>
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
        <span>显示 ${escapeHtml(String(logs.length))} / ${escapeHtml(String(state.logs.length))} 条</span>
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
            <div>
              <strong>${escapeHtml(identity)}</strong>
              <small>${escapeHtml([item.operator, formatDateTime(item.created_at)].filter(Boolean).join(" · ") || "操作信息未记录")}</small>
            </div>
            <span class="database-metadata-status-badge ${tone}">${escapeHtml(versionActionLabel(item.action))}</span>
          </div>
          <p>${escapeHtml(item.summary || "")}</p>
          ${changeText ? `<div class="database-log-change-line">${escapeHtml(changeText)}</div>` : ""}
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

  Object.assign(runtime, {
    loadGovernance,
    renderGovernanceChrome,
    renderSubmissionsInline,
    renderSubmissions,
    renderGovernanceBoard,
    renderAdminGovernanceBoard,
    renderUserSubmissionBoard,
    renderSubmissionStepList,
    reviewedText,
    submittedText,
    submissionStatusSummary,
    renderSubmissionSecondaryMeta,
    renderSubmissionIdentifiers,
    renderSubmissionStatusPanel,
    renderSubmissionMainPanel,
    renderUserSubmissionRow,
    renderUserSubmissionEmptyState,
    renderMobileGovernanceBoard,
    renderMobileGovernanceSummary,
    renderMobileGovernanceKpi,
    renderMobileReviewQueue,
    renderMobileReviewCard,
    renderMobileReleaseCards,
    renderMobileReleaseCard,
    renderMobileVersionTimeline,
    renderMobileVersionLogCard,
    renderMobileUserSubmissionBoard,
    renderMobileUserSubmissionCard,
    submissionStatusTone,
    renderSubmissionCard,
    userSubmissionStatusMessage,
    renderReleaseCard,
    renderVersionTimeline,
    renderLogMetric,
    filteredVersionLogs,
    logTimeCutoff,
    renderVersionLogCard,
    handleReviewAction,
    handleRestoreRelease,
    renderRestorePreview,
    renderRestoreChangeList,
    confirmRestoreRelease,
    renderReleaseSummary,
  });
}

export function linkFeaturesGovernanceImplementation(runtime) {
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
