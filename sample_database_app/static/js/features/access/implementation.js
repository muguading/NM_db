let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadAll, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, renderStatsLoading, loadGovernance, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, pubmlstJobDetails, renderUser, renderGovernanceChrome, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, csvCell, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

export function installFeaturesAccessImplementation(runtime) {
  async function loadUsers() {
    if (state.currentUser?.role !== "admin") {
      const data = await requestJson("/api/me/account");
      state.selfAccount = data;
      state.users = [];
      renderUserManagement();
      return;
    }
    state.selfAccount = null;
    const data = await requestJson("/api/admin/users");
    state.users = data.items || [];
    renderUserManagement();
  }
  
  async function loadTemplates() {
    const data = await requestJson("/api/database/metadata-templates");
    state.templates = data.items || [];
    state.metadataTemplateVersions = data.versions || [];
    renderDictionary();
    renderMetadataEditor("#database-local-metadata-rows", []);
    await loadSystemStatus({ silent: true });
  }

  async function loadSystemStatus(options = {}) {
    const summary = $("#system-status-summary");
    if (summary && !options.silent) {
      summary.innerHTML = `<div class="database-empty-state compact">正在检查数据库、资源与后台任务。</div>`;
    }
    try {
      state.systemStatus = await requestJson("/api/system/status", { silent: true });
    } catch (error) {
      state.systemStatus = {
        status: "degraded",
        error: error.message || "系统状态读取失败",
        checks: [],
        summary: {},
        active_jobs: {},
        recommendations: ["无法读取系统状态，请检查登录会话或后端服务。"],
      };
    }
    renderSystemStatus();
  }

  function renderSystemStatus() {
    const summary = $("#system-status-summary");
    const checks = $("#system-status-checks");
    if (!summary || !checks) return;
    const status = state.systemStatus || {};
    const data = status.summary || {};
    const activeJobs = status.active_jobs || {};
    const recommendations = status.recommendations || [];
    const ready = status.status === "ready";
    summary.innerHTML = `
      <section class="system-status-pass ${ready ? "is-ready" : "is-degraded"}">
        <div>
          <span>${ready ? "可交付" : "需复核"}</span>
          <strong>${ready ? "核心资源检查通过" : "系统存在交付风险"}</strong>
          <p>${escapeHtml(status.error || (ready ? "数据库、静态资源和关键知识库资源均可访问。" : "请按下方建议修复后再进行正式演示。"))}</p>
        </div>
        <time>${escapeHtml(formatDateTime(status.generated_at) || "-")}</time>
      </section>
      <div class="system-status-metrics">
        ${renderSystemStatusMetric("主库样本", data.main_samples)}
        ${renderSystemStatusMetric("个人样本", data.personal_samples)}
        ${renderSystemStatusMetric("字段模板", data.field_templates)}
        ${renderSystemStatusMetric("待审提交", data.pending_submissions)}
        ${renderSystemStatusMetric("发布版本", data.releases)}
        ${renderSystemStatusMetric("活跃任务", Object.values(activeJobs).reduce((sum, value) => sum + Number(value || 0), 0))}
      </div>
      ${recommendations.length ? `
        <div class="system-status-recommendations">
          ${recommendations.map((item) => `<p>${escapeHtml(item)}</p>`).join("")}
        </div>
      ` : ""}
    `;
    checks.innerHTML = `
      <div class="system-status-job-grid">
        ${renderSystemStatusMetric("FASTA 分析", activeJobs.analysis, "运行中")}
        ${renderSystemStatusMetric("进化树", activeJobs.tree, "运行中")}
        ${renderSystemStatusMetric("PubMLST", activeJobs.pubmlst, "运行中")}
        ${renderSystemStatusMetric("导出任务", activeJobs.export, "运行中")}
      </div>
      <div class="system-status-check-list">
        ${(status.checks || []).map(renderSystemStatusCheck).join("") || `<div class="database-empty-state compact">暂无资源检查结果。</div>`}
      </div>
    `;
    $("#refresh-system-status-button")?.addEventListener("click", () => loadSystemStatus());
  }

  function renderSystemStatusMetric(label, value, note = "") {
    return `
      <article>
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value ?? 0))}</strong>
        ${note ? `<p>${escapeHtml(note)}</p>` : ""}
      </article>
    `;
  }

  function renderSystemStatusCheck(item) {
    const ok = item.status === "ok";
    const statusLabel = ok ? "通过" : item.status === "read_only" ? "只读" : "缺失";
    return `
      <article class="system-status-check ${ok ? "is-ok" : "is-warning"}">
        <div>
          <strong>${escapeHtml(item.label || "-")}</strong>
          <span>${escapeHtml(item.path || "")}</span>
        </div>
        <b>${escapeHtml(statusLabel)}</b>
      </article>
    `;
  }
  
  function renderUserManagement() {
    const summary = $("#user-management-summary");
    const list = $("#user-management-list");
    if (!summary || !list) return;
    const isAdmin = state.currentUser?.role === "admin";
    $("#user-management-kicker").textContent = isAdmin ? "访问控制" : "个人账号";
    $("#user-management-heading").textContent = isAdmin ? "用户管理" : "我的账号";
    $("#user-management-note").textContent = isAdmin
      ? "维护登录账号、角色与机构归属。新建用户后可直接使用登录页进入系统。"
      : "维护自己的显示名称与登录密码。用户名、角色和机构由管理员统一维护。";
    const openButton = $("#open-user-management-modal");
    if (openButton) {
      openButton.hidden = false;
      openButton.textContent = isAdmin ? "新建用户" : "修改账号信息";
    }
    if (state.currentUser?.role !== "admin") {
      const user = state.selfAccount || state.currentUser || {};
      const displayName = user.display_name || user.username || "当前用户";
      const roleLabel = currentRoleLabel(user);
      const groupName = user.group_name || "未分配机构";
      summary.innerHTML = `
        <article><span>登录账号</span><strong>${escapeHtml(user.username || "-")}</strong><p>账号 ID 由管理员维护</p></article>
        <article><span>显示名称</span><strong>${escapeHtml(displayName)}</strong><p>用于侧边栏和操作记录展示</p></article>
        <article><span>角色</span><strong>${escapeHtml(roleLabel)}</strong><p>权限范围由管理员维护</p></article>
        <article><span>机构 / 组</span><strong>${escapeHtml(groupName)}</strong><p>样本访问归属</p></article>
      `;
      list.innerHTML = `
        ${renderMobileUserAccessDashboard({ isAdmin, selfUser: user })}
        <article class="user-card self-account-card">
          <div class="user-card-head">
            <div class="user-card-identity">
              <strong>${escapeHtml(displayName)}</strong>
              <small>${escapeHtml([user.username, roleLabel, groupName].filter(Boolean).join(" · "))}</small>
            </div>
            <span class="account-role-badge ${user.role === "admin" ? "is-admin" : user.role === "group_admin" ? "is-group-admin" : "is-user"}">${escapeHtml(roleLabel)}</span>
          </div>
          <div class="user-card-meta">
            <div><span>用户名</span><strong>${escapeHtml(user.username || "-")}</strong></div>
            <div><span>最近更新</span><strong>${escapeHtml(formatDateTime(user.updated_at) || "-")}</strong></div>
          </div>
          <div class="user-card-actions">
            <p class="field-note">如需调整机构、角色或登录账号，请联系管理员。</p>
            <button class="user-action-button" type="button" data-self-account-edit>修改账号信息</button>
          </div>
        </article>
      `;
      list.querySelector("[data-self-account-edit]")?.addEventListener("click", openSelfAccountModal);
      return;
    }
    const adminCount = state.users.filter((item) => item.role === "admin").length;
    const groupAdminCount = state.users.filter((item) => item.role === "group_admin").length;
    const userCount = state.users.length - adminCount - groupAdminCount;
    const groupCount = new Set(state.users.map((item) => item.group_name || "未分组")).size;
    const currentLabel = summary.dataset.currentUserLabel || "当前会话";
    summary.innerHTML = `
      <article><span>账号总数</span><strong>${state.users.length}</strong><p>当前已录入的系统账号</p></article>
      <article><span>管理员</span><strong>${adminCount}</strong><p>拥有审核与发布权限</p></article>
      <article><span>组管理员</span><strong>${groupAdminCount}</strong><p>管理本组任务与结果</p></article>
      <article><span>普通用户</span><strong>${userCount}</strong><p>样本查看与结果复核</p></article>
      <article><span>机构数</span><strong>${groupCount}</strong><p>${escapeHtml(currentLabel)}</p></article>
    `;
    list.innerHTML = state.users.length
      ? `${renderMobileUserAccessDashboard({ isAdmin, adminCount, groupAdminCount, userCount, groupCount, currentLabel })}${state.users.map(renderManagedUserCard).join("")}`
      : `<div class="database-empty-state compact">还没有系统用户，先创建第一个账号。</div>`;
    list.querySelectorAll("[data-user-edit]").forEach((button) => {
      button.addEventListener("click", () => openEditUserModal(button.dataset.userEdit));
    });
    list.querySelectorAll("[data-user-delete]").forEach((button) => {
      button.addEventListener("click", () => deleteManagedUser(button.dataset.userDelete));
    });
  }
  
  function renderMobileUserAccessDashboard({ isAdmin, selfUser, adminCount = 0, groupAdminCount = 0, userCount = 0, groupCount = 0, currentLabel = "" }) {
    if (!isAdmin) {
      return renderMobileSelfAccountCard(selfUser || {});
    }
    return `
      <section class="mobile-user-access-dashboard" aria-label="手机账号权限">
        <div class="mobile-user-access-kpis">
          ${renderMobileAccessKpi("账号总数", state.users.length, "系统账号")}
          ${renderMobileAccessKpi("管理员", adminCount, "审核与发布")}
          ${renderMobileAccessKpi("组管理员", groupAdminCount, "本组任务")}
          ${renderMobileAccessKpi("普通用户", userCount, "查看与复核")}
          ${renderMobileAccessKpi("机构数", groupCount, currentLabel || "当前会话")}
        </div>
        <section class="mobile-user-access-section">
          <div class="mobile-config-section-head">
            <div>
              <span>账号列表</span>
              <strong>权限巡检</strong>
            </div>
            <b>${escapeHtml(String(state.users.length))}</b>
          </div>
          <div class="mobile-user-access-list">
            ${state.users.length ? state.users.map(renderMobileManagedUserCard).join("") : `
              <article class="mobile-config-empty">
                <strong>还没有系统用户</strong>
                <p>先创建第一个账号，再配置角色与机构。</p>
              </article>
            `}
          </div>
        </section>
      </section>
    `;
  }
  
  function renderMobileAccessKpi(label, value, note) {
    return `
      <article>
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value))}</strong>
        <small>${escapeHtml(note)}</small>
      </article>
    `;
  }
  
  function renderMobileManagedUserCard(user) {
    const displayName = user.display_name || "未设置显示名称";
    const roleLabel = currentRoleLabel(user);
    const groupName = user.group_name || (user.role === "admin" ? "全局管理" : "未分配机构");
    const canDelete = user.role !== "admin";
    return `
      <article class="mobile-user-card ${user.role === "admin" ? "is-admin" : user.role === "group_admin" ? "is-group-admin" : "is-user"}">
        <div class="mobile-user-card-head">
          <div>
            <span>${escapeHtml(user.username || "-")}</span>
            <strong>${escapeHtml(displayName)}</strong>
          </div>
          <b class="account-role-badge ${user.role === "admin" ? "is-admin" : user.role === "group_admin" ? "is-group-admin" : "is-user"}">${escapeHtml(roleLabel)}</b>
        </div>
        <dl class="mobile-config-facts">
          <div><dt>机构 / 组</dt><dd>${escapeHtml(groupName)}</dd></div>
          <div><dt>最近更新</dt><dd>${escapeHtml(formatDateTime(user.updated_at) || "-")}</dd></div>
          <div><dt>创建时间</dt><dd>${escapeHtml(formatDateTime(user.created_at) || "-")}</dd></div>
          <div><dt>状态</dt><dd>${user.is_expired ? "已过期" : "正常"}</dd></div>
        </dl>
        <div class="mobile-config-card-actions">
          <button class="user-action-button" type="button" data-user-edit="${escapeAttr(user.username)}">编辑</button>
          <button class="user-action-button user-action-danger" type="button" data-user-delete="${escapeAttr(user.username)}" title="${canDelete ? "删除这个用户" : "管理员账号不可删除"}" ${canDelete ? "" : "disabled"}>${canDelete ? "删除" : "不可删"}</button>
        </div>
      </article>
    `;
  }
  
  function renderMobileSelfAccountCard(user) {
    const displayName = user.display_name || user.username || "当前用户";
    const roleLabel = currentRoleLabel(user);
    const groupName = user.group_name || "未分配机构";
    return `
      <section class="mobile-user-access-dashboard mobile-self-account-dashboard" aria-label="手机我的账号">
        <div class="mobile-self-account-pass">
          <span>我的账号</span>
          <strong>${escapeHtml(displayName)}</strong>
          <p>${escapeHtml([user.username, roleLabel, groupName].filter(Boolean).join(" · "))}</p>
        </div>
        <dl class="mobile-config-facts">
          <div><dt>用户名</dt><dd>${escapeHtml(user.username || "-")}</dd></div>
          <div><dt>显示名称</dt><dd>${escapeHtml(displayName)}</dd></div>
          <div><dt>角色</dt><dd>${escapeHtml(roleLabel)}</dd></div>
          <div><dt>机构 / 组</dt><dd>${escapeHtml(groupName)}</dd></div>
          <div><dt>最近更新</dt><dd>${escapeHtml(formatDateTime(user.updated_at) || "-")}</dd></div>
        </dl>
        <div class="mobile-config-card-actions">
          <button class="user-action-button" type="button" data-self-account-edit>修改账号信息</button>
        </div>
      </section>
    `;
  }
  
  function renderManagedUserCard(user) {
    const displayName = user.display_name || "未设置显示名称";
    const roleLabel = currentRoleLabel(user);
    const groupName = user.group_name || (user.role === "admin" ? "全局管理" : "未分配机构");
    const canDelete = user.role !== "admin";
    return `
      <article class="user-card">
        <div class="user-card-head">
          <div class="user-card-identity">
            <strong>${escapeHtml(displayName)}</strong>
            <small>${escapeHtml(user.username)} · ${escapeHtml(roleLabel)}</small>
          </div>
          <span class="account-role-badge ${user.role === "admin" ? "is-admin" : user.role === "group_admin" ? "is-group-admin" : "is-user"}">${escapeHtml(roleLabel)}</span>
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
  
  function setUserManagementFormMode(mode) {
    state.userManagementMode = mode;
    const isSelf = mode === "self";
    const form = $("#user-management-form");
    if (form) form.dataset.mode = mode;
    $("#user-management-modal-kicker").textContent = isSelf ? "我的账号" : "系统账号";
    $("#user-management-modal-note").textContent = isSelf
      ? "修改自己的显示名称或登录密码。用户名、角色和机构由管理员维护。"
      : "创建或编辑用户的登录信息、角色与机构归属。";
    $("#managed_user_username").readOnly = isSelf;
    $("#managed_user_role").disabled = isSelf;
    $("#managed_user_group_name").readOnly = isSelf;
    $("#managed_user_current_password_field")?.classList.toggle("hidden", !isSelf);
    $("#managed_user_current_password").disabled = !isSelf;
    $("#managed_user_password").placeholder = isSelf ? "不修改密码时留空" : "新建时必填，编辑时留空表示不修改";
  }
  
  function prepareCreateUserModal() {
    if (state.currentUser?.role !== "admin") {
      openSelfAccountModal({ skipOpen: true });
      return;
    }
    setUserManagementFormMode("admin-create");
    state.editingManagedUser = null;
    $("#user-management-title").textContent = "新建用户";
    $("#managed_user_original_username").value = "";
    $("#managed_user_username").value = "";
    $("#managed_user_display_name").value = "";
    $("#managed_user_role").value = "user";
    $("#managed_user_group_name").value = state.currentUser?.group_name || "闵中心医院";
    $("#managed_user_current_password").value = "";
    $("#managed_user_password").value = "";
    $("#submit-user-management-form").textContent = "创建用户";
  }
  
  function openEditUserModal(username) {
    const user = state.users.find((item) => item.username === username);
    if (!user) return;
    setUserManagementFormMode("admin-edit");
    state.editingManagedUser = user.username;
    $("#user-management-title").textContent = "编辑用户";
    $("#managed_user_original_username").value = user.username;
    $("#managed_user_username").value = user.username;
    $("#managed_user_display_name").value = user.display_name || "";
    $("#managed_user_role").value = user.role || "user";
    $("#managed_user_group_name").value = user.group_name || state.currentUser?.group_name || "闵中心医院";
    $("#managed_user_current_password").value = "";
    $("#managed_user_password").value = "";
    $("#submit-user-management-form").textContent = "保存修改";
    openModal($("#user-management-modal"));
  }
  
  function openSelfAccountModal(options = {}) {
    const user = state.selfAccount || state.currentUser || {};
    setUserManagementFormMode("self");
    state.editingManagedUser = user.username || state.currentUser?.username || "";
    $("#user-management-title").textContent = "修改账号信息";
    $("#managed_user_original_username").value = user.username || state.currentUser?.username || "";
    $("#managed_user_username").value = user.username || state.currentUser?.username || "";
    $("#managed_user_display_name").value = user.display_name || "";
    $("#managed_user_role").value = user.role || state.currentUser?.role || "user";
    $("#managed_user_group_name").value = user.group_name || state.currentUser?.group_name || "闵中心医院";
    $("#managed_user_current_password").value = "";
    $("#managed_user_password").value = "";
    $("#submit-user-management-form").textContent = "保存账号";
    if (!options.skipOpen) openModal($("#user-management-modal"));
  }
  
  async function submitManagedUserForm(event) {
    event.preventDefault();
    const submitButton = $("#submit-user-management-form");
    const formMode = $("#user-management-form")?.dataset.mode || state.userManagementMode || "";
    const originalUsername = $("#managed_user_original_username").value.trim();
    const isSelf = formMode === "self";
    if (!isSelf && state.currentUser?.role !== "admin") {
      showToast("仅管理员可创建或编辑其他账号");
      return;
    }
    const payload = {
      username: $("#managed_user_username").value.trim(),
      display_name: $("#managed_user_display_name").value.trim(),
      role: $("#managed_user_role").value || "user",
      group_name: $("#managed_user_group_name").value.trim(),
      current_password: $("#managed_user_current_password").value,
      password: $("#managed_user_password").value,
    };
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = isSelf || originalUsername ? "保存中..." : "创建中...";
    }
    try {
      if (isSelf) {
        const updated = await requestJson("/api/me/account", {
          method: "PUT",
          body: {
            display_name: payload.display_name,
            current_password: payload.current_password,
            password: payload.password,
          },
        });
        state.selfAccount = updated;
        state.currentUser = { ...state.currentUser, ...updated };
        renderUser(state.currentUser);
        showToast("账号信息已更新");
      } else if (originalUsername) {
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
        submitButton.textContent = isSelf ? "保存账号" : originalUsername ? "保存修改" : "创建用户";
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
  
  function renderDictionary() {
    const target = $("#database-dictionary-rows");
    if (!target) return;
    const templates = state.templates || [];
    const requiredCount = templates.filter((item) => item.requirement === "required").length;
    const recommendedCount = templates.filter((item) => item.requirement === "recommended").length;
    const dictionaryCount = templates.filter((item) => Array.isArray(item.options) && item.options.length).length;
    const fixedCount = templates.filter((item) => FIXED_METADATA[item.key]).length;
    target.innerHTML = `
      ${renderMobileFieldTemplateDashboard({ templates, requiredCount, recommendedCount, dictionaryCount, fixedCount })}
      <section class="database-dictionary-overview" aria-label="字段模板概览">
        <div class="database-dictionary-overview-copy">
          <span>Template Control</span>
          <strong>${escapeHtml(String(templates.length))} 个 Meta 字段正在参与数据库治理</strong>
          <p>字段模板会同时影响导入模板、样本编辑、完整性校验和后续统计分层。这里不是配置杂物间，是主档质量的闸门。</p>
        </div>
        <div class="database-dictionary-metrics" aria-label="字段模板状态">
          ${renderDictionaryMetric("必填", requiredCount, "影响完整性判定")}
          ${renderDictionaryMetric("推荐", recommendedCount, "影响补齐提醒")}
          ${renderDictionaryMetric("词表", dictionaryCount, "限制自由文本漂移")}
          ${renderDictionaryMetric("锁定", fixedCount, "系统固定规则")}
        </div>
      </section>
      ${renderMetadataTemplateVersionPanel()}
      <section class="database-dictionary-list" aria-label="字段模板列表">
        <div class="database-dictionary-list-head">
          <div>
            <span>Field Rules</span>
            <strong>字段规则</strong>
          </div>
          <div class="database-dictionary-list-actions">
            <button class="database-action-button database-action-button-subtle" type="button" data-template-expand-all>展开全部</button>
            <button class="database-action-button database-action-button-subtle" type="button" data-template-collapse-all>收起全部</button>
          </div>
        </div>
        ${templates.map(renderDictionaryRow).join("") || `<div class="database-empty-state compact">还没有字段模板。</div>`}
      </section>
    `;
  }
  
  function renderDictionaryMetric(label, value, note) {
    return `
      <article>
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value))}</strong>
        <p>${escapeHtml(note)}</p>
      </article>
    `;
  }
  
  function renderMetadataTemplateVersionPanel() {
    const versions = state.metadataTemplateVersions || [];
    const collapsed = state.metadataTemplateVersionsCollapsed !== false;
    return `
      <section class="database-template-version-panel ${collapsed ? "is-collapsed" : ""}" aria-label="字段模板版本记录">
        <div class="database-template-version-head">
          <div>
            <span>Version Control</span>
            <strong>字段模板版本记录${versions.length ? ` · ${versions.length}` : ""}</strong>
          </div>
          <div class="database-template-version-actions">
            <button class="database-action-button database-action-button-subtle" type="button" data-template-version-toggle>${collapsed ? "展开版本" : "收起版本"}</button>
            <button class="database-action-button database-action-button-subtle" type="button" data-template-version-refresh>刷新版本</button>
          </div>
        </div>
        <div class="database-template-version-list ${collapsed ? "hidden" : ""}">
          ${versions.length ? versions.map(renderMetadataTemplateVersionItem).join("") : `<div class="database-empty-state compact">还没有字段模板版本。保存一次模板后会自动生成快照。</div>`}
        </div>
      </section>
    `;
  }
  
  function renderMetadataTemplateVersionItem(version) {
    const counts = [
      `${version.field_count || 0} 字段`,
      `${version.required_count || 0} 必填`,
      `${version.dictionary_count || 0} 词表`,
    ];
    return `
      <article class="database-template-version-item">
        <div>
          <strong>${escapeHtml(version.version_label || version.version_id || "字段模板版本")}</strong>
          <span>${escapeHtml([version.summary, version.operator, formatDateTime(version.created_at)].filter(Boolean).join(" · "))}</span>
        </div>
        <p>${escapeHtml(counts.join(" / "))}</p>
        <div class="database-template-version-item-actions">
          <button class="database-action-button database-action-button-subtle" type="button" data-template-version-restore="${escapeAttr(version.version_id || "")}">恢复</button>
          <button class="database-action-button database-action-button-subtle danger" type="button" data-template-version-delete="${escapeAttr(version.version_id || "")}">删除</button>
        </div>
      </article>
    `;
  }
  
  function renderMobileFieldTemplateDashboard({ templates, requiredCount, recommendedCount, dictionaryCount, fixedCount }) {
    return `
      <section class="mobile-field-template-dashboard" aria-label="手机字段模板">
        <section class="mobile-field-template-summary">
          <div class="mobile-user-access-kpis">
            ${renderMobileAccessKpi("字段总数", templates.length, "Meta 字段")}
            ${renderMobileAccessKpi("必填", requiredCount, "完整性判定")}
            ${renderMobileAccessKpi("推荐", recommendedCount, "补齐提醒")}
            ${renderMobileAccessKpi("词表", dictionaryCount, "标准选项")}
            ${renderMobileAccessKpi("锁定", fixedCount, "系统规则")}
          </div>
        </section>
        ${renderMobileTemplateVersionPanel()}
        <section class="mobile-field-template-section">
          <div class="mobile-config-section-head">
            <div>
              <span>字段规则</span>
              <strong>主档字段治理</strong>
            </div>
            <b>${escapeHtml(String(templates.length))}</b>
          </div>
          <div class="mobile-config-card-actions mobile-template-list-actions">
            <button class="database-action-button database-action-button-subtle" type="button" data-template-expand-all>展开全部</button>
            <button class="database-action-button database-action-button-subtle" type="button" data-template-collapse-all>收起全部</button>
          </div>
          <div class="mobile-dictionary-list">
            ${templates.length ? templates.map(renderMobileDictionaryRow).join("") : `
              <article class="mobile-config-empty">
                <strong>还没有字段模板</strong>
                <p>新增字段后，导入模板、样本编辑和完整性校验会使用这套规则。</p>
              </article>
            `}
          </div>
        </section>
      </section>
    `;
  }
  
  function renderMobileTemplateVersionPanel() {
    const versions = state.metadataTemplateVersions || [];
    const collapsed = state.metadataTemplateVersionsCollapsed !== false;
    return `
      <section class="mobile-template-version-panel ${collapsed ? "is-collapsed" : ""}" aria-label="手机字段模板版本">
        <div class="mobile-config-section-head">
          <div>
            <span>版本记录</span>
            <strong>${versions.length ? `${versions.length} 个快照` : "暂无版本"}</strong>
          </div>
          <b>${escapeHtml(String(versions.length))}</b>
        </div>
        <div class="mobile-config-card-actions">
          <button class="database-action-button database-action-button-subtle" type="button" data-template-version-toggle>${collapsed ? "展开版本" : "收起版本"}</button>
          <button class="database-action-button database-action-button-subtle" type="button" data-template-version-refresh>刷新版本</button>
        </div>
        <div class="mobile-template-version-list ${collapsed ? "hidden" : ""}">
          ${versions.length ? versions.map(renderMobileTemplateVersionItem).join("") : `<article class="mobile-config-empty"><strong>还没有版本记录</strong><p>保存字段模板后会自动生成快照。</p></article>`}
        </div>
      </section>
    `;
  }
  
  function renderMobileTemplateVersionItem(version) {
    const counts = [
      `${version.field_count || 0} 字段`,
      `${version.required_count || 0} 必填`,
      `${version.dictionary_count || 0} 词表`,
    ];
    return `
      <article class="mobile-template-version-card">
        <div>
          <span>${escapeHtml(formatDateTime(version.created_at) || "时间未记录")}</span>
          <strong>${escapeHtml(version.version_label || version.version_id || "字段模板版本")}</strong>
          <p>${escapeHtml([version.summary, version.operator].filter(Boolean).join(" · ") || counts.join(" / "))}</p>
        </div>
        <p>${escapeHtml(counts.join(" / "))}</p>
        <div class="mobile-config-card-actions">
          <button class="database-action-button database-action-button-subtle" type="button" data-template-version-restore="${escapeAttr(version.version_id || "")}">恢复</button>
          <button class="database-action-button database-action-button-subtle danger" type="button" data-template-version-delete="${escapeAttr(version.version_id || "")}">删除</button>
        </div>
      </article>
    `;
  }
  
  function renderMobileDictionaryRow(item, index) {
    const fixedValue = FIXED_METADATA[item.key];
    const fixedAttr = fixedValue ? "readonly aria-readonly=\"true\"" : "";
    const fixedSelectAttr = fixedValue ? "disabled aria-disabled=\"true\"" : "";
    const optionsText = fixedValue ? fixedValue : (item.options || []).join("\n");
    const optionCount = fixedValue ? 1 : (item.options || []).filter(Boolean).length;
    return `
      <details class="mobile-dictionary-row database-dictionary-row ${fixedValue ? "is-fixed" : ""} ${dictionaryRequirementClass(item.requirement)}" data-index="${index}" data-fixed="${fixedValue ? "true" : "false"}" ${state.metadataTemplateRowsExpanded ? "open" : ""}>
        <summary class="mobile-dictionary-row-head">
          <div>
            <span>${escapeHtml(item.group || "meta")}</span>
            <strong>${escapeHtml(item.label || item.key || "新字段")}</strong>
            <code>${escapeHtml(item.key || "未设置字段键")}</code>
          </div>
          <div class="mobile-dictionary-badges">
            <b>${escapeHtml(requirementLabel(item.requirement))}</b>
            <b>${escapeHtml(dictionaryTypeLabel(item.type))}</b>
            ${optionCount ? `<b>${escapeHtml(String(optionCount))} 词</b>` : ""}
            ${fixedValue ? `<b>锁定</b>` : ""}
          </div>
        </summary>
        <div class="database-dictionary-grid mobile-dictionary-grid">
          <label><span>字段键</span><input class="dictionary-key" value="${escapeAttr(item.key || "")}" placeholder="case_id" ${fixedAttr}></label>
          <label><span>显示名称</span><input class="dictionary-label" value="${escapeAttr(item.label || "")}" placeholder="病例/事件编号" ${fixedAttr}></label>
          <label><span>分组</span><input class="dictionary-group" value="${escapeAttr(item.group || "")}" placeholder="case / epi / sampling"></label>
          <label><span>类型</span><select class="dictionary-type dictionary-native-select" ${fixedSelectAttr}>${["text", "select", "location", "number", "date", "json"].map((type) => `<option value="${type}" ${type === item.type ? "selected" : ""}>${dictionaryTypeLabel(type)}</option>`).join("")}</select></label>
          <label><span>要求</span><select class="dictionary-requirement dictionary-native-select" ${fixedSelectAttr}>${["", "required", "recommended"].map((type) => `<option value="${type}" ${type === (item.requirement || "") ? "selected" : ""}>${requirementLabel(type)}</option>`).join("")}</select></label>
          <label><span>词表名称</span><input class="dictionary-name" value="${escapeAttr(item.dictionary_name || "")}" placeholder="监测来源标准词表"></label>
          <label class="wide"><span>占位提示</span><input class="dictionary-placeholder" value="${escapeAttr(item.placeholder || "")}" placeholder="例如 HP-CDC-2026-001"></label>
          <label class="wide"><span>字段说明</span><textarea class="dictionary-help" rows="2">${escapeHtml(item.help_text || "")}</textarea></label>
          <label class="wide"><span>标准词表</span><textarea class="dictionary-options" rows="3" placeholder="每行一个选项" ${fixedAttr}>${escapeHtml(optionsText)}</textarea></label>
        </div>
        <div class="database-dictionary-row-actions mobile-config-card-actions">
          <button class="database-action-button database-action-button-subtle" type="button" data-template-duplicate="${index}">复制字段</button>
          <button class="database-action-button database-action-button-subtle ${fixedValue ? "" : "danger"}" type="button" data-template-remove="${index}" ${fixedValue ? "disabled" : ""}>${fixedValue ? "已锁定" : "删除字段"}</button>
        </div>
      </details>
    `;
  }
  
  function renderDictionaryRow(item, index) {
      const fixedValue = FIXED_METADATA[item.key];
      const fixedAttr = fixedValue ? "readonly aria-readonly=\"true\"" : "";
      const fixedSelectAttr = fixedValue ? "disabled aria-disabled=\"true\"" : "";
      const optionsText = fixedValue ? fixedValue : (item.options || []).join("\n");
      const optionCount = fixedValue ? 1 : (item.options || []).filter(Boolean).length;
      return `
      <details class="database-dictionary-row ${fixedValue ? "is-fixed" : ""} ${dictionaryRequirementClass(item.requirement)}" data-index="${index}" data-fixed="${fixedValue ? "true" : "false"}" ${state.metadataTemplateRowsExpanded ? "open" : ""}>
        <summary class="database-dictionary-row-head">
          <div class="database-dictionary-row-title">
            <span>${escapeHtml(item.group || "meta")}</span>
            <strong>${escapeHtml(item.label || item.key || "新字段")}</strong>
            <code>${escapeHtml(item.key || "未设置字段键")}</code>
          </div>
          <div class="database-dictionary-row-badges">
            <b>${escapeHtml(requirementLabel(item.requirement))}</b>
            <b>${escapeHtml(dictionaryTypeLabel(item.type))}</b>
            ${optionCount ? `<b>${escapeHtml(String(optionCount))} 个词</b>` : ""}
            ${fixedValue ? `<b>系统锁定</b>` : ""}
          </div>
        </summary>
        <div class="database-dictionary-grid">
          <label><span>字段键</span><input class="dictionary-key" value="${escapeAttr(item.key || "")}" placeholder="case_id" ${fixedAttr}></label>
          <label><span>显示名称</span><input class="dictionary-label" value="${escapeAttr(item.label || "")}" placeholder="病例/事件编号" ${fixedAttr}></label>
          <label><span>分组</span><input class="dictionary-group" value="${escapeAttr(item.group || "")}" placeholder="case / epi / sampling"></label>
          <label><span>类型</span><select class="dictionary-type dictionary-native-select" ${fixedSelectAttr}>${["text", "select", "location", "number", "date", "json"].map((type) => `<option value="${type}" ${type === item.type ? "selected" : ""}>${dictionaryTypeLabel(type)}</option>`).join("")}</select></label>
          <label><span>要求</span><select class="dictionary-requirement dictionary-native-select" ${fixedSelectAttr}>${["", "required", "recommended"].map((type) => `<option value="${type}" ${type === (item.requirement || "") ? "selected" : ""}>${requirementLabel(type)}</option>`).join("")}</select></label>
          <label><span>词表名称</span><input class="dictionary-name" value="${escapeAttr(item.dictionary_name || "")}" placeholder="监测来源标准词表"></label>
          <label class="wide"><span>占位提示</span><input class="dictionary-placeholder" value="${escapeAttr(item.placeholder || "")}" placeholder="例如 HP-CDC-2026-001"></label>
          <label class="wide"><span>字段说明</span><textarea class="dictionary-help" rows="2">${escapeHtml(item.help_text || "")}</textarea></label>
          <label class="wide"><span>标准词表</span><textarea class="dictionary-options" rows="3" placeholder="每行一个选项" ${fixedAttr}>${escapeHtml(optionsText)}</textarea></label>
        </div>
        <div class="database-dictionary-row-actions">
          <button class="database-action-button database-action-button-subtle" type="button" data-template-duplicate="${index}">复制字段</button>
          <button class="database-action-button database-action-button-subtle ${fixedValue ? "" : "danger"}" type="button" data-template-remove="${index}" ${fixedValue ? "disabled" : ""}>${fixedValue ? "已锁定" : "删除字段"}</button>
        </div>
      </details>
    `;
  }
  
  function collectTemplateRows() {
    return $$(".database-dictionary-row").filter(isTemplateRowVisibleForCollection).map((row) => ({
      key: row.querySelector(".dictionary-key").value.trim(),
      label: row.querySelector(".dictionary-label").value.trim(),
      type: row.dataset.fixed === "true" ? "select" : row.querySelector(".dictionary-type").value,
      requirement: row.dataset.fixed === "true" ? "required" : row.querySelector(".dictionary-requirement").value,
      group: row.querySelector(".dictionary-group")?.value.trim() || "",
      dictionary_name: row.querySelector(".dictionary-name")?.value.trim() || "",
      placeholder: row.querySelector(".dictionary-placeholder")?.value.trim() || "",
      help_text: row.querySelector(".dictionary-help").value.trim(),
      options: row.dataset.fixed === "true" && row.querySelector(".dictionary-key").value.trim() === "suspected_syndrome"
        ? [FIXED_SUSPECTED_SYNDROME]
        : row.querySelector(".dictionary-options").value.split(/\n|,|，|、/).map((item) => item.trim()).filter(Boolean),
    })).filter((item) => item.key);
  }
  
  function isTemplateRowVisibleForCollection(row) {
    if (!row) return false;
    const style = window.getComputedStyle(row);
    if (style.display === "none" || style.visibility === "hidden") return false;
    return row.getClientRects().length > 0;
  }
  
  function handleDictionaryAction(event) {
    const toggleVersionsButton = event.target.closest("[data-template-version-toggle]");
    if (toggleVersionsButton) {
      state.metadataTemplateVersionsCollapsed = state.metadataTemplateVersionsCollapsed === false;
      renderDictionary();
      return;
    }
    const refreshButton = event.target.closest("[data-template-version-refresh]");
    if (refreshButton) {
      state.metadataTemplateVersionsCollapsed = false;
      loadMetadataTemplateVersions();
      return;
    }
    const deleteVersionButton = event.target.closest("[data-template-version-delete]");
    if (deleteVersionButton) {
      deleteMetadataTemplateVersion(deleteVersionButton.dataset.templateVersionDelete || "", deleteVersionButton);
      return;
    }
    const restoreButton = event.target.closest("[data-template-version-restore]");
    if (restoreButton) {
      restoreMetadataTemplateVersion(restoreButton.dataset.templateVersionRestore || "", restoreButton);
      return;
    }
    if (event.target.closest("[data-template-expand-all]")) {
      state.metadataTemplateRowsExpanded = true;
      renderDictionary();
      return;
    }
    if (event.target.closest("[data-template-collapse-all]")) {
      state.metadataTemplateRowsExpanded = false;
      renderDictionary();
      return;
    }
    const duplicateButton = event.target.closest("[data-template-duplicate]");
    if (duplicateButton) {
      const index = Number(duplicateButton.dataset.templateDuplicate);
      const source = state.templates[index];
      if (!source) return;
      state.templates.splice(index + 1, 0, {
        ...source,
        key: source.key ? `${source.key}_copy` : "",
        label: source.label ? `${source.label} 副本` : "",
        requirement: "",
      });
      renderDictionary();
      return;
    }
    const removeButton = event.target.closest("[data-template-remove]");
    if (removeButton) {
      const index = Number(removeButton.dataset.templateRemove);
      const source = state.templates[index];
      if (!source || FIXED_METADATA[source.key]) return;
      state.templates.splice(index, 1);
      renderDictionary();
    }
  }
  
  async function loadMetadataTemplateVersions() {
    const result = await requestJson("/api/database/metadata-template-versions");
    state.metadataTemplateVersions = result.items || [];
    renderDictionary();
    renderTemplateSaveStatus("版本记录已刷新", "字段模板历史已更新到最新状态。", "success");
  }
  
  async function restoreMetadataTemplateVersion(versionId, button) {
    if (!versionId) return;
    const version = (state.metadataTemplateVersions || []).find((item) => item.version_id === versionId) || {};
    const label = version.version_label || versionId;
    const confirmed = await appConfirm({
      kicker: "版本恢复",
      title: "恢复字段模板版本",
      message: "当前未保存的模板改动会被覆盖，恢复后会生成新的恢复快照。",
      subtitle: "将恢复到",
      subject: label,
      detail: version.version_id ? `版本 ID：${version.version_id}` : "请确认后继续。",
      confirmText: "恢复版本",
      cancelText: "取消",
      danger: false,
      tone: "warning",
    });
    if (!confirmed) return;
    if (button) button.disabled = true;
    try {
      const result = await requestJson(`/api/database/metadata-template-versions/${encodeURIComponent(versionId)}/restore`, { method: "POST", body: {} });
      state.templates = result.items || [];
      state.metadataTemplateVersions = result.versions || [];
      renderDictionary();
      renderTemplateSaveStatus("字段模板版本已恢复", `已恢复到 ${label}，并生成新的恢复快照。`, "success");
      renderMetadataEditor("#database-local-metadata-rows", []);
    } catch (error) {
      renderTemplateSaveStatus("字段模板恢复失败", error.message || "无法恢复该版本。", "error");
    } finally {
      if (button) button.disabled = false;
    }
  }
  
  async function deleteMetadataTemplateVersion(versionId, button) {
    if (!versionId) return;
    const version = (state.metadataTemplateVersions || []).find((item) => item.version_id === versionId) || {};
    const label = version.version_label || versionId;
    const confirmed = await appConfirm({
      kicker: "版本删除",
      title: "删除字段模板版本",
      message: "只会删除这条历史快照，不会改变当前正在使用的字段模板。",
      subtitle: "将删除",
      subject: label,
      detail: version.version_id ? `版本 ID：${version.version_id}` : "该历史版本删除后不可恢复。",
      confirmText: "删除版本",
      cancelText: "取消",
      danger: true,
      tone: "danger",
    });
    if (!confirmed) return;
    if (button) button.disabled = true;
    try {
      const result = await requestJson(`/api/database/metadata-template-versions/${encodeURIComponent(versionId)}`, { method: "DELETE" });
      state.metadataTemplateVersions = result.versions || [];
      renderDictionary();
      renderTemplateSaveStatus("字段模板版本已删除", `已删除历史快照 ${label}，当前模板未改变。`, "success");
    } catch (error) {
      renderTemplateSaveStatus("字段模板版本删除失败", error.message || "无法删除该版本。", "error");
    } finally {
      if (button) button.disabled = false;
    }
  }
  
  function renderTemplateSaveStatus(title, message, tone = "success") {
    const target = $("#database-template-save-status");
    if (!target) return;
    target.className = `database-template-save-status is-${tone}`;
    target.innerHTML = `
      <strong>${escapeHtml(title || "")}</strong>
      <span>${escapeHtml(message || "")}</span>
    `;
  }
  
  function dictionaryRequirementClass(requirement) {
    if (requirement === "required") return "is-required";
    if (requirement === "recommended") return "is-recommended";
    return "is-optional";
  }
  
  function dictionaryTypeLabel(type) {
    return {
      text: "文本",
      select: "词表",
      location: "地点",
      number: "数值",
      date: "日期",
      json: "JSON",
    }[type] || "文本";
  }

  Object.assign(runtime, {
    loadUsers,
    loadTemplates,
    loadSystemStatus,
    renderSystemStatus,
    renderSystemStatusMetric,
    renderSystemStatusCheck,
    renderUserManagement,
    renderMobileUserAccessDashboard,
    renderMobileAccessKpi,
    renderMobileManagedUserCard,
    renderMobileSelfAccountCard,
    renderManagedUserCard,
    setUserManagementFormMode,
    prepareCreateUserModal,
    openEditUserModal,
    openSelfAccountModal,
    submitManagedUserForm,
    deleteManagedUser,
    confirmDeleteManagedUser,
    renderDictionary,
    renderDictionaryMetric,
    renderMetadataTemplateVersionPanel,
    renderMetadataTemplateVersionItem,
    renderMobileFieldTemplateDashboard,
    renderMobileTemplateVersionPanel,
    renderMobileTemplateVersionItem,
    renderMobileDictionaryRow,
    renderDictionaryRow,
    collectTemplateRows,
    isTemplateRowVisibleForCollection,
    handleDictionaryAction,
    loadMetadataTemplateVersions,
    restoreMetadataTemplateVersion,
    deleteMetadataTemplateVersion,
    renderTemplateSaveStatus,
    dictionaryRequirementClass,
    dictionaryTypeLabel,
  });
}

export function linkFeaturesAccessImplementation(runtime) {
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
