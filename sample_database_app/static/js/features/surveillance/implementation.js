let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadAll, loadUsers, loadTemplates, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, loadGovernance, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, pubmlstJobDetails, renderUser, renderGovernanceChrome, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, csvCell, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

const SURVEILLANCE_REVIEW_STORAGE_KEY = "nm-surveillance-reviewed-risks-v1";

export function installFeaturesSurveillanceImplementation(runtime) {
  function renderStatsLoading() {
    const brief = $("#database-surveillance-brief");
    if (brief) {
      brief.innerHTML = `
        <article class="database-loading-stat">
          <span>当前范围</span>
          <strong>主数据库</strong>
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
  
  function renderStats() {
    const summary = state.sampleSummary || {};
    const records = filteredRecords();
    const total = Number(summary.total || 0);
    const complete = Number(summary.metadata_complete || 0);
    const missingRequired = Number(summary.missing_required || 0);
    const analyzed = Number(summary.analyzed || 0);
    const speciesCount = Number(summary.species_count || 0);
    const alerts = buildServerSummaryAlerts(summary);
    const monitor = buildHighRiskCombinationMonitor(records);
    const resistanceGenes = topGenes(records, "resistance_gene_hits", 14);
    const amrMutations = topGenes(records, "amr_mutation_hits", 14, parseAmrMutationList);
    const virulenceGenes = topGenes(records, "virulence_gene_hits", 14);
    const heatmapScopeNote = total > records.length
      ? `<p class="database-result-scope-note">探索图表基于当前已加载的 ${formatNumber(records.length)} 条样本绘制；上方研判指标来自完整筛选范围 ${formatNumber(total)} 条。</p>`
      : "";
  
    $("#database-surveillance-brief").innerHTML = `
      <article><span>当前范围</span><strong>主数据库</strong><p>共 ${formatNumber(total)} 条匹配样本记录</p></article>
    `;
    $("#database-surveillance-kpis").innerHTML = [
      ["样本总数", total],
      ["已分析", analyzed],
      ["病原物种", speciesCount],
      ["主档完整", complete],
      ["缺关键字段", missingRequired],
    ].map(([label, count]) => `<article><span>${label}</span><strong>${count}</strong></article>`).join("");
  
    $("#database-monitor-content").innerHTML = `
      ${renderMobileSurveillanceDashboard(summary, records)}
      ${renderSurveillanceCommandHeader(summary, records, monitor, alerts)}
      ${renderHighRiskCombinationPanel(records)}
      ${renderSurveillanceEvidenceMatrix(summary)}
      <section class="surveillance-evidence-row database-result-chart-card-wide" aria-label="数据质量与科研线索">
        ${renderGenomeQualityDistributionChart(records)}
        ${renderResearchQuestionPanel(records, resistanceGenes, amrMutations, virulenceGenes)}
      </section>
      ${renderCohortQcPanel(records)}
      ${renderSurveillanceExplorationSection(records, {
        resistanceGenes,
        amrMutations,
        virulenceGenes,
        heatmapScopeNote,
      })}
    `;
  }

  function renderSurveillanceCommandHeader(summary, records, monitor, alerts = []) {
    const total = Number(summary.total || 0);
    const analyzed = Number(summary.analyzed || 0);
    const complete = Number(summary.metadata_complete || 0);
    const missingRequired = Number(summary.missing_required || 0);
    const analyzedRate = formatSurveillanceRate(analyzed, total);
    const completeRate = formatSurveillanceRate(complete, total);
    const riskTone = monitor.tone === "danger" ? "danger" : monitor.tone === "warning" || missingRequired || analyzed < total ? "warning" : "success";
    const riskTitle = riskTone === "danger" ? "立即复核" : riskTone === "warning" ? "重点关注" : "当前平稳";
    const alert = alerts[0] || {};
    const highRiskCount = monitor.criticalCount + monitor.highCount;
    return `
      <section class="surveillance-command-panel is-${escapeAttr(riskTone)}" aria-label="监测结论">
        <div class="surveillance-command-verdict">
          <span>监测结论</span>
          <strong>${escapeHtml(riskTitle)}</strong>
          <p>${escapeHtml(alert.body || monitor.statusLabel || "当前筛选范围适合继续做常规监测。")}</p>
          <div class="surveillance-command-actions" aria-label="建议动作">
            <button type="button" data-high-risk-batch-focus="pending" ${highRiskCount ? "" : "disabled"}>处理待复核</button>
            <button type="button" data-high-risk-batch-focus="critical" ${monitor.criticalCount ? "" : "disabled"}>查看 Critical</button>
          </div>
        </div>
        <div class="surveillance-command-kpis" aria-label="关键指标">
          ${renderSurveillanceCommandKpi("匹配样本", total, "完整筛选范围")}
          ${renderSurveillanceCommandKpi("已分析", analyzedRate, `${formatNumber(analyzed)} 条`)}
          ${renderSurveillanceCommandKpi("主档完整", completeRate, `${formatNumber(complete)} 条`)}
          ${renderSurveillanceCommandKpi("缺关键字段", missingRequired, missingRequired ? "需补齐" : "无缺口", missingRequired ? "warning" : "")}
          ${renderSurveillanceCommandKpi("高风险命中", highRiskCount, `${formatNumber(monitor.clusterSignals.length)} 组聚集`, highRiskCount ? "danger" : "")}
          ${renderSurveillanceCommandKpi("当前读取", records.length, "下方探索样本", "")}
        </div>
      </section>
    `;
  }

  function renderSurveillanceCommandKpi(label, value, note, tone = "") {
    return `
      <article class="${tone ? `is-${escapeAttr(tone)}` : ""}">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value ?? 0))}</strong>
        <p>${escapeHtml(note || "")}</p>
      </article>
    `;
  }

  function formatSurveillanceRate(count, total) {
    const denominator = Number(total || 0);
    if (!denominator) return "0%";
    const ratio = (Number(count || 0) / denominator) * 100;
    if (ratio === 100) return "100%";
    if (ratio > 99 && ratio < 100) return `${ratio.toFixed(1)}%`;
    return `${Math.round(ratio)}%`;
  }

  function renderSurveillanceEvidenceMatrix(summary) {
    const groups = [
      ["ST Top", summary.st_top, "MLST 分型"],
      ["血清群 Top", summary.serotype_top, "血清群/型"],
      ["来源分布", summary.source_distribution, "样本来源"],
      ["耐药基因", summary.resistance_top, "基因命中"],
      ["毒力基因", summary.virulence_top, "毒力谱"],
      ["耐药突变", summary.amr_mutation_top, "突变位点"],
    ];
    return `
      <section class="surveillance-evidence-matrix database-result-chart-card-wide" aria-label="监测摘要矩阵">
        <div class="surveillance-section-head">
          <div>
            <span>证据摘要</span>
            <h4>当前筛选统计</h4>
            <p>后端按完整筛选条件聚合，避免当前页分页造成误判。</p>
          </div>
        </div>
        <div class="surveillance-evidence-grid">
          ${groups.map(([label, rows, eyebrow]) => `
            <article class="surveillance-evidence-group">
              ${renderSurveillanceEvidenceList(label, rows, eyebrow)}
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderSurveillanceEvidenceList(label, rows = [], eyebrow = "") {
    const items = Array.isArray(rows) ? rows.slice(0, 5) : [];
    return `
      <div class="surveillance-evidence-list">
        <div class="surveillance-evidence-list-head">
          <span>${escapeHtml(eyebrow || "Top")}</span>
          <strong>${escapeHtml(label)}</strong>
          <em>TOP ${items.length || 0}</em>
        </div>
        ${items.length ? items.map((item, index) => `
          <div class="surveillance-evidence-row-item">
            <b>${index + 1}</b>
            <em>${escapeHtml(item.label || item.name || item.value || "-")}</em>
            <strong>${formatNumber(item.count || 0)}</strong>
          </div>
        `).join("") : `<p class="database-result-empty">暂无数据</p>`}
      </div>
    `;
  }

  function renderSurveillanceExplorationSection(records, { resistanceGenes, amrMutations, virulenceGenes, heatmapScopeNote }) {
    return `
      <section class="surveillance-exploration-section database-result-chart-card-wide" aria-label="分型与基因谱探索">
        <div class="surveillance-section-head">
          <div>
            <span>探索分析</span>
            <h4>分型结构与基因谱</h4>
            <p>用于追踪风险解释、论文队列分层和后续复核，不抢占首屏研判权重。</p>
          </div>
        </div>
        ${heatmapScopeNote || ""}
        ${renderTypingStackedCharts(records)}
        ${renderResearchComparePanel(records)}
        ${renderGeneHeatmap("耐药基因谱", records, resistanceGenes, "resistance_gene_hits")}
        ${renderGeneHeatmap("耐药突变谱", records, amrMutations, "amr_mutation_hits", { itemLabel: "突变", parser: parseAmrMutationList })}
        ${renderGeneHeatmap("毒力基因谱", records, virulenceGenes, "virulence_gene_hits")}
      </section>
    `;
  }
  
  function renderMobileSurveillanceDashboard(summary, records) {
    const total = Number(summary.total || 0);
    const analyzed = Number(summary.analyzed || 0);
    const complete = Number(summary.metadata_complete || 0);
    const missingRequired = Number(summary.missing_required || 0);
    const alerts = buildServerSummaryAlerts(summary);
    const monitor = buildHighRiskCombinationMonitor(records);
    const qcIssues = buildCohortQcIssues(records);
    const analyzedRate = formatSurveillanceRate(analyzed, total);
    const completeRate = formatSurveillanceRate(complete, total);
    const mainAlert = alerts[0] || {};
    const verdict = monitor.tone === "danger"
      ? "需立即复核"
      : monitor.tone === "warning" || missingRequired || analyzed < total
        ? "可用但需补齐"
        : "当前范围可用";
    const verdictBody = monitor.items.length
      ? `命中 ${formatNumber(monitor.items.length)} 条高风险或异常组合，优先核对血清群、ST 与来源。`
      : mainAlert.body || "当前筛选范围适合继续做监测解读。";
    const resistanceGenes = topGenes(records, "resistance_gene_hits", 10);
    const amrMutations = topGenes(records, "amr_mutation_hits", 10, parseAmrMutationList);
    const virulenceGenes = topGenes(records, "virulence_gene_hits", 10);
  
    return `
      <section class="mobile-surveillance-dashboard" aria-label="手机监测判读">
        <article class="mobile-surveillance-verdict is-${escapeAttr(monitor.tone)}">
          <span>当前范围</span>
          <strong>${escapeHtml(verdict)}</strong>
          <p>${escapeHtml(verdictBody)}</p>
          <div class="mobile-surveillance-verdict-meta">
            <b>${formatNumber(total)} 条样本</b>
            <b>${formatNumber(analyzed)} 已分析</b>
            <b>${formatNumber(missingRequired)} 缺关键字段</b>
          </div>
        </article>
  
        <div class="mobile-surveillance-kpis" aria-label="关键指标">
          ${renderMobileSurveillanceKpi("样本总数", total, "当前筛选范围")}
          ${renderMobileSurveillanceKpi("已分析", analyzedRate, `${formatNumber(analyzed)} 条`)}
          ${renderMobileSurveillanceKpi("主档完整", completeRate, `${formatNumber(complete)} 条`)}
          ${renderMobileSurveillanceKpi("高风险", monitor.criticalCount + monitor.highCount, `${formatNumber(monitor.mismatchCount)} 异常组合`)}
        </div>
  
        ${renderMobileSurveillanceInsightCards(summary, records)}
  
        <div class="mobile-surveillance-sections" aria-label="深入图表">
          ${renderMobileSurveillanceSectionDrawer("quality", {
            title: "质量",
            note: "完整性、污染率和主档缺口",
            body: `
              ${renderMobileSurveillanceMiniIssueList(qcIssues.filter((issue) => ["missing_required", "analysis_pending", "missing_fasta"].includes(issue.key)))}
              <div class="mobile-surveillance-scroll-panel is-quality">${renderGenomeQualityDistributionChart(records)}</div>
            `,
          })}
          ${renderMobileSurveillanceSectionDrawer("typing", {
            title: "分型",
            note: "ST、血清群和来源构成",
            body: `
              <div class="mobile-surveillance-summary-grid">
                ${renderMobileTopSummaryCard("Top ST", summary.st_top)}
                ${renderMobileTopSummaryCard("血清型 Top", summary.serotype_top)}
              </div>
              <div class="mobile-surveillance-scroll-panel">${renderTypingStackedCharts(records)}</div>
            `,
          })}
          ${renderMobileSurveillanceSectionDrawer("risk", {
            title: "耐药毒力",
            note: "高频耐药、突变和毒力线索",
            body: `
              <div class="mobile-surveillance-summary-grid">
                ${renderMobileTopSummaryCard("耐药 Top", summary.resistance_top)}
                ${renderMobileTopSummaryCard("毒力 Top", summary.virulence_top)}
                ${renderMobileTopSummaryCard("耐药突变 Top", summary.amr_mutation_top)}
              </div>
              <div class="mobile-surveillance-scroll-panel">${renderGeneHeatmap("耐药基因 × 分组热图", records, resistanceGenes, "resistance_gene_hits")}</div>
              <div class="mobile-surveillance-scroll-panel">${renderGeneHeatmap("耐药突变 × 分组热图", records, amrMutations, "amr_mutation_hits", { itemLabel: "突变", parser: parseAmrMutationList })}</div>
              <div class="mobile-surveillance-scroll-panel">${renderGeneHeatmap("毒力基因 × 分组热图", records, virulenceGenes, "virulence_gene_hits")}</div>
            `,
          })}
          ${renderMobileSurveillanceSectionDrawer("qc", {
            title: "队列质控",
            note: "先处理会影响结论的样本",
            body: renderCohortQcPanel(records),
          })}
          ${renderMobileSurveillanceSectionDrawer("research", {
            title: "科研线索",
            note: "对比表和候选问题收纳在这里",
            body: `
              <div class="mobile-surveillance-scroll-panel">${renderResearchComparePanel(records)}</div>
              ${renderResearchQuestionPanel(records, resistanceGenes, amrMutations, virulenceGenes)}
            `,
          })}
        </div>
      </section>
    `;
  }
  
  function renderMobileSurveillanceKpi(label, value, note) {
    return `
      <article>
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(String(value))}</strong>
        <p>${escapeHtml(note || "")}</p>
      </article>
    `;
  }
  
  function renderMobileSurveillanceInsightCards(summary, records) {
    const monitor = buildHighRiskCombinationMonitor(records);
    const qcIssues = buildCohortQcIssues(records);
    const alerts = buildServerSummaryAlerts(summary);
    return `
      <div class="mobile-surveillance-insights" aria-label="判读摘要">
        <article class="mobile-surveillance-alert-card">
          <span>监测提示</span>
          <strong>${escapeHtml(alerts[0]?.title || "范围可用")}</strong>
          <p>${escapeHtml(alerts[0]?.body || "当前筛选范围暂无明显异常。")}</p>
        </article>
        ${renderMobileTopSummaryCard("Top ST", summary.st_top)}
        ${renderMobileTopSummaryCard("血清型 Top", summary.serotype_top)}
        ${renderMobileTopSummaryCard("来源分布", summary.source_distribution)}
        <article class="mobile-surveillance-risk-card is-${escapeAttr(monitor.tone)}">
          <div>
            <span>高风险组合</span>
            <strong>${escapeHtml(monitor.statusLabel)}</strong>
          </div>
          <p>${monitor.items.length ? `命中 ${formatNumber(monitor.items.length)} 条；聚集信号 ${formatNumber(monitor.clusterSignals.length)} 组。` : "未命中 W/C + ST-11、C + ST-4821 或异常血清群-ST 组合。"}</p>
          <div class="mobile-surveillance-risk-list">
            ${monitor.items.slice(0, 3).map((item) => {
              const record = item.record || {};
              const interpretation = item.interpretation || {};
              return `<span>${escapeHtml(record.sample_name || record.sample_key || "-")} · ${escapeHtml(interpretation.summary || interpretation.normalized_st || "-")}</span>`;
            }).join("") || `<span>暂无优先复核样本</span>`}
          </div>
        </article>
        <article class="mobile-surveillance-qc-card">
          <div>
            <span>队列质控</span>
            <strong>${qcIssues.length ? `${formatNumber(qcIssues.length)} 项需处理` : "当前质控良好"}</strong>
          </div>
          ${renderMobileSurveillanceMiniIssueList(qcIssues.slice(0, 3))}
        </article>
      </div>
    `;
  }
  
  function renderMobileTopSummaryCard(title, rows = []) {
    const items = Array.isArray(rows) ? rows : [];
    return `
      <article class="mobile-surveillance-top-card">
        <div>
          <span>${escapeHtml(title)}</span>
          <strong>${escapeHtml(items[0]?.label || items[0]?.value || "暂无数据")}</strong>
        </div>
        <ol>
          ${items.slice(0, 4).map((item, index) => `
            <li>
              <b>${index + 1}</b>
              <span>${escapeHtml(item.label || item.value || "-")}</span>
              <strong>${formatNumber(item.count || 0)}</strong>
            </li>
          `).join("") || `<li class="is-empty"><span>暂无可展示数据</span></li>`}
        </ol>
      </article>
    `;
  }
  
  function renderMobileSurveillanceMiniIssueList(issues = []) {
    const items = Array.isArray(issues) ? issues : [];
    if (!items.length) {
      return `<div class="mobile-surveillance-mini-issues is-empty"><span>暂无需要立即处理的问题。</span></div>`;
    }
    return `
      <div class="mobile-surveillance-mini-issues">
        ${items.map((issue) => `
          <button type="button" data-qc-issue-focus="${escapeAttr(issue.key)}">
            <span>${escapeHtml(issue.priority || "建议处理")}</span>
            <strong>${escapeHtml(issue.title || "-")}</strong>
            <em>${formatNumber(issue.count || issue.samples?.length || 0)} 条</em>
          </button>
        `).join("")}
      </div>
    `;
  }
  
  function renderMobileSurveillanceSectionDrawer(sectionKey, { title, note, body }) {
    return `
      <details class="mobile-surveillance-section" data-mobile-surveillance-section="${escapeAttr(sectionKey)}">
        <summary>
          <span>${escapeHtml(title || "")}</span>
          <strong>${escapeHtml(note || "")}</strong>
        </summary>
        <div class="mobile-surveillance-section-body">
          ${body || ""}
        </div>
      </details>
    `;
  }
  
  function renderTypingStackedCharts(records) {
    return `
      <section class="database-stacked-typing-grid database-result-chart-card-wide" aria-label="分型堆积图">
        ${renderStackedTypingChart("MLST 分型堆积图", records, (item) => normalizeTypingLabel(item.mlst_st, "未分型"), "按科室/病区堆积显示 ST 构成")}
        ${renderStackedTypingChart("血清型堆积图", records, (item) => normalizeTypingLabel(item.serotype_result, "未判定"), "按科室/病区堆积显示血清群/型构成")}
      </section>
    `;
  }
  
  function renderGenomeQualityDistributionChart(records) {
    const quality = buildGenomeQualityDistribution(records);
    const total = quality.items.length + quality.exceptionCount;
    if (!total) {
      return `
        <article class="database-result-chart-card database-result-chart-card-wide database-quality-distribution-card">
          <div class="database-result-chart-head">
            <div>
              <h4>完整性 × 污染率分布</h4>
              <p>当前已加载样本没有可绘制的完整性和污染率数据。</p>
            </div>
          </div>
          <div class="database-empty-state compact">导入或分析完成后，这里会显示质量散点和边际分布。</div>
        </article>
      `;
    }
    if (!quality.items.length) {
      return `
        <article class="database-result-chart-card database-result-chart-card-wide database-quality-distribution-card">
          <div class="database-result-chart-head">
            <div>
              <h4>完整性 × 污染率分布</h4>
              <p>当前已加载样本有 ${formatNumber(quality.exceptionCount)} 条缺少完整性或污染率，暂时无法绘制散点分布。</p>
            </div>
          </div>
          <div class="database-empty-state compact">请先完成质量评估回填，再查看完整性和污染率分布。</div>
        </article>
      `;
    }
    const legend = [
      { key: "high", label: "High quality", color: "#5e9a78", count: quality.counts.high },
      { key: "medium", label: "Medium quality", color: "#b78b45", count: quality.counts.medium },
      { key: "low", label: "Low quality", color: "#8d4b48", count: quality.counts.low },
      { key: "exception", label: "Exceptions", color: "#5f6f86", count: quality.exceptionCount },
    ];
    return `
      <article class="database-result-chart-card database-result-chart-card-wide database-quality-distribution-card">
        <div class="database-result-chart-head">
          <div>
            <h4>完整性 × 污染率分布</h4>
            <p>散点显示完整性与污染率，边际分布用于判断当前读取样本的质量偏移。</p>
          </div>
          <span class="database-quality-rule">High ≥90% / ≤5%</span>
        </div>
        <div class="database-quality-chart-wrap">
          ${renderGenomeQualityDistributionSvg(quality, legend)}
        </div>
        <div class="database-quality-legend" aria-label="质量分层图例">
          ${legend.map((item) => `
            <span class="database-quality-legend-item is-${escapeAttr(item.key)}">
              <i style="background:${escapeAttr(item.color)}"></i>
              <strong>${escapeHtml(item.label)}</strong>
              <em>${formatNumber(item.count)} genomes; ${formatRatio(item.count, total)}</em>
            </span>
          `).join("")}
        </div>
      </article>
    `;
  }
  
  function buildGenomeQualityDistribution(records) {
    const items = [];
    let exceptionCount = 0;
    (records || []).forEach((record, index) => {
      const completeness = parseQualityNumber(record.completeness);
      const contamination = parseQualityNumber(record.contamination);
      if (completeness === null || contamination === null) {
        exceptionCount += 1;
        return;
      }
      const category = genomeQualityCategory(completeness, contamination);
      items.push({
        index,
        record,
        completeness,
        contamination,
        category,
        name: record.sample_name || record.sample_key || `Sample ${index + 1}`,
      });
    });
    const counts = items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, { high: 0, medium: 0, low: 0 });
    const xMin = Math.min(50, Math.floor(Math.min(...items.map((item) => item.completeness), 50) / 5) * 5);
    const xMax = Math.max(100, Math.ceil(Math.max(...items.map((item) => item.completeness), 100) / 5) * 5);
    const yMaxRaw = Math.max(10, Math.max(...items.map((item) => item.contamination), 10));
    const yMax = Math.min(50, Math.max(10, Math.ceil(yMaxRaw / 5) * 5));
    return { items, exceptionCount, counts, xMin, xMax, yMin: 0, yMax };
  }
  
  function parseQualityNumber(value) {
    if (value === null || value === undefined || value === "") return null;
    const number = Number(String(value).replace("%", "").trim());
    return Number.isFinite(number) ? number : null;
  }
  
  function genomeQualityCategory(completeness, contamination) {
    if (completeness >= 90 && contamination <= 5) return "high";
    if (completeness < 50 || contamination > 10) return "low";
    return "medium";
  }
  
  function renderGenomeQualityDistributionSvg(quality, legend) {
    const dims = { width: 900, height: 610, plotX: 86, plotY: 124, plotW: 620, plotH: 390, topY: 32, topH: 78, rightX: 730, rightW: 132 };
    const colors = { high: "#5e9a78", medium: "#b78b45", low: "#8d4b48" };
    const xScale = (value) => dims.plotX + ((value - quality.xMin) / (quality.xMax - quality.xMin || 1)) * dims.plotW;
    const yScale = (value) => dims.plotY + dims.plotH - ((value - quality.yMin) / (quality.yMax - quality.yMin || 1)) * dims.plotH;
    const xBins = histogramBins(quality.items, "completeness", 18, quality.xMin, quality.xMax);
    const yBins = histogramBins(quality.items, "contamination", 14, quality.yMin, quality.yMax);
    const maxXBin = Math.max(1, ...xBins.map((bin) => bin.high + bin.medium + bin.low));
    const maxYBin = Math.max(1, ...yBins.map((bin) => bin.high + bin.medium + bin.low));
    const xTicks = qualityAxisTicks(quality.xMin, quality.xMax, 10);
    const yTicks = qualityAxisTicks(quality.yMin, quality.yMax, quality.yMax <= 10 ? 2 : 5);
    const plotted = sampleQualityPoints(quality.items, 2600);
    const pointRadius = plotted.length > 1200 ? 3.3 : 4.7;
    return `
      <svg class="database-quality-chart" viewBox="0 0 ${dims.width} ${dims.height}" role="img" aria-label="完整性和污染率质量分布图">
        <rect x="0" y="0" width="${dims.width}" height="${dims.height}" fill="#fff"></rect>
        ${xTicks.map((tick) => `<line class="quality-grid-line" x1="${xScale(tick)}" y1="${dims.plotY}" x2="${xScale(tick)}" y2="${dims.plotY + dims.plotH}"></line>`).join("")}
        ${yTicks.map((tick) => `<line class="quality-grid-line" x1="${dims.plotX}" y1="${yScale(tick)}" x2="${dims.plotX + dims.plotW}" y2="${yScale(tick)}"></line>`).join("")}
        ${renderQualityTopHistogram(xBins, dims, maxXBin, colors)}
        ${renderQualityRightHistogram(yBins, dims, maxYBin, colors)}
        <line class="quality-threshold-line" x1="${xScale(90)}" y1="${dims.plotY}" x2="${xScale(90)}" y2="${dims.plotY + dims.plotH}"></line>
        <line class="quality-threshold-line" x1="${dims.plotX}" y1="${yScale(5)}" x2="${dims.plotX + dims.plotW}" y2="${yScale(5)}"></line>
        ${plotted.map((item) => `
          <circle class="quality-point is-${escapeAttr(item.category)}" cx="${xScale(item.completeness)}" cy="${yScale(item.contamination)}" r="${pointRadius}" fill="${colors[item.category] || colors.medium}">
            <title>${escapeHtml(`${item.name} · 完整性 ${formatQualityValue(item.completeness)}% · 污染率 ${formatQualityValue(item.contamination)}%`)}</title>
          </circle>
        `).join("")}
        <rect class="quality-axis-frame" x="${dims.plotX}" y="${dims.plotY}" width="${dims.plotW}" height="${dims.plotH}"></rect>
        <line class="quality-axis-line" x1="${dims.plotX}" y1="${dims.topY + dims.topH}" x2="${dims.plotX + dims.plotW}" y2="${dims.topY + dims.topH}"></line>
        <line class="quality-axis-line" x1="${dims.rightX}" y1="${dims.plotY}" x2="${dims.rightX}" y2="${dims.plotY + dims.plotH}"></line>
        ${xTicks.map((tick) => `<g><line class="quality-axis-tick" x1="${xScale(tick)}" y1="${dims.plotY + dims.plotH}" x2="${xScale(tick)}" y2="${dims.plotY + dims.plotH + 10}"></line><text class="quality-axis-label" x="${xScale(tick)}" y="${dims.plotY + dims.plotH + 34}" text-anchor="middle">${tick}</text></g>`).join("")}
        ${yTicks.map((tick) => `<g><line class="quality-axis-tick" x1="${dims.plotX - 10}" y1="${yScale(tick)}" x2="${dims.plotX}" y2="${yScale(tick)}"></line><text class="quality-axis-label" x="${dims.plotX - 22}" y="${yScale(tick) + 5}" text-anchor="end">${tick}</text></g>`).join("")}
        <text class="quality-axis-title" x="${dims.plotX + dims.plotW / 2}" y="${dims.height - 18}" text-anchor="middle">Completeness (%)</text>
        <text class="quality-axis-title" transform="translate(30 ${dims.plotY + dims.plotH / 2}) rotate(-90)" text-anchor="middle">Contamination (%)</text>
        ${renderQualityInlineLegend(legend, dims)}
        <text class="quality-hist-label" x="${dims.plotX + dims.plotW + 28}" y="${dims.topY + 8}">${formatRatio(maxXBin, quality.items.length)}</text>
        <text class="quality-hist-label" x="${dims.rightX + dims.rightW - 4}" y="${dims.plotY + dims.plotH + 34}" text-anchor="end">${formatRatio(maxYBin, quality.items.length)}</text>
      </svg>
    `;
  }
  
  function histogramBins(items, key, binCount, min, max) {
    const bins = Array.from({ length: binCount }, (_, index) => ({ index, high: 0, medium: 0, low: 0 }));
    const span = max - min || 1;
    items.forEach((item) => {
      const value = Number(item[key]);
      const index = Math.min(binCount - 1, Math.max(0, Math.floor(((value - min) / span) * binCount)));
      bins[index][item.category] = (bins[index][item.category] || 0) + 1;
    });
    return bins;
  }
  
  function renderQualityTopHistogram(bins, dims, maxBin, colors) {
    const gap = 4;
    const width = dims.plotW / bins.length;
    return bins.map((bin) => {
      const x = dims.plotX + bin.index * width + gap / 2;
      let y = dims.topY + dims.topH;
      return ["medium", "high", "low"].map((key) => {
        const height = (bin[key] / maxBin) * dims.topH;
        y -= height;
        return height > 0 ? `<rect class="quality-hist-bar" x="${x}" y="${y}" width="${Math.max(1, width - gap)}" height="${height}" fill="${colors[key]}"></rect>` : "";
      }).join("");
    }).join("");
  }
  
  function renderQualityRightHistogram(bins, dims, maxBin, colors) {
    const gap = 3;
    const height = dims.plotH / bins.length;
    return bins.map((bin) => {
      const y = dims.plotY + dims.plotH - (bin.index + 1) * height + gap / 2;
      let x = dims.rightX;
      return ["medium", "high", "low"].map((key) => {
        const width = (bin[key] / maxBin) * dims.rightW;
        const rect = width > 0 ? `<rect class="quality-hist-bar" x="${x}" y="${y}" width="${width}" height="${Math.max(1, height - gap)}" fill="${colors[key]}"></rect>` : "";
        x += width;
        return rect;
      }).join("");
    }).join("");
  }
  
  function sampleQualityPoints(items, limit) {
    if (items.length <= limit) return items;
    const step = items.length / limit;
    return Array.from({ length: limit }, (_, index) => items[Math.floor(index * step)]).filter(Boolean);
  }
  
  function qualityAxisTicks(min, max, step) {
    const start = Math.ceil(min / step) * step;
    const ticks = [];
    for (let value = start; value <= max; value += step) ticks.push(value);
    return ticks;
  }
  
  function renderQualityInlineLegend(legend, dims) {
    return legend.map((item, index) => {
      const y = dims.plotY + 28 + index * 28;
      const symbol = item.key === "exception"
        ? `<text class="quality-exception-symbol" x="${dims.plotX + 10}" y="${y + 7}" text-anchor="middle">×</text>`
        : `<circle cx="${dims.plotX + 10}" cy="${y}" r="8" fill="${escapeAttr(item.color)}" class="quality-legend-dot"></circle>`;
      return `
        <g class="quality-inline-legend">
          ${symbol}
          <text x="${dims.plotX + 28}" y="${y + 6}">${escapeHtml(item.label)} (${formatNumber(item.count)} genomes; ${formatRatio(item.count, legend.reduce((sum, entry) => sum + entry.count, 0))})</text>
        </g>
      `;
    }).join("");
  }
  
  function formatRatio(count, total) {
    const denominator = Number(total || 0);
    if (!denominator) return "0.0%";
    return `${((Number(count || 0) / denominator) * 100).toFixed(1)}%`;
  }
  
  function formatQualityValue(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "-";
    return number % 1 === 0 ? String(number) : number.toFixed(2);
  }
  
  function renderHighRiskCombinationPanel(records) {
    const monitor = buildHighRiskCombinationMonitor(records);
    const reviewState = loadSurveillanceReviewState();
    const showReviewed = Boolean(state.showReviewedSurveillanceRisks);
    const items = monitor.items.map((item) => {
      const reviewKey = reviewKeyForHighRiskItem(item);
      return { ...item, reviewKey, reviewed: Boolean(reviewState[reviewKey]) };
    });
    const pendingItems = items.filter((item) => !item.reviewed);
    const reviewedItems = items.filter((item) => item.reviewed);
    const visibleItems = showReviewed ? items : pendingItems;
    const queueItems = visibleItems.slice(0, 8);
    const clusterItems = state.currentHighRiskClusters = monitor.clusterSignals.map((item, index) => ({ ...item, clusterKey: `cluster_${index}` }));
    const visibleClusterItems = clusterItems.slice(0, 6);
    state.currentHighRiskItems = items;
    return `
      <section class="high-risk-combo-panel surveillance-priority-panel database-result-chart-card-wide" aria-label="NM 高风险组合监测">
        <div class="database-result-chart-head high-risk-combo-head">
          <div>
            <h4>NM 高风险组合监测</h4>
            <p>复核标记只影响本机待办视图；真正清除风险需要补齐主档、更新分型或重新分析。</p>
          </div>
          <span class="high-risk-combo-status is-${escapeAttr(monitor.tone)}">${escapeHtml(monitor.statusLabel)}</span>
        </div>
        <div class="high-risk-review-console">
          <div class="high-risk-combo-metrics">
            <article class="is-primary"><span>待复核</span><strong>${formatNumber(pendingItems.length)}</strong><p>标记后会从待办减少</p></article>
            <article><span>已复核</span><strong>${formatNumber(reviewedItems.length)}</strong><p>本浏览器持久记录</p></article>
            <article><span>总命中</span><strong>${formatNumber(items.length)}</strong><p>风险证据总数不变</p></article>
            <article><span>聚集线索</span><strong>${formatNumber(monitor.clusterSignals.length)}</strong><p>同科室/同 ST 或血清群</p></article>
          </div>
          <div class="high-risk-review-toolbar">
            <button type="button" data-high-risk-batch-focus="pending" ${pendingItems.length ? "" : "disabled"}>定位待复核</button>
            <button type="button" data-high-risk-batch-focus="critical" ${monitor.criticalCount ? "" : "disabled"}>定位 Critical</button>
            <button type="button" data-high-risk-batch-focus="high" ${monitor.highCount ? "" : "disabled"}>定位 High</button>
            <button type="button" data-high-risk-reviewed-toggle="${showReviewed ? "0" : "1"}">${showReviewed ? "隐藏已复核" : "显示已复核"}</button>
          </div>
        </div>
        <div class="high-risk-combo-grid">
          <div class="high-risk-combo-list">
            <div class="high-risk-combo-subhead"><strong>优先复核样本</strong><span>显示 ${formatNumber(queueItems.length)} / ${formatNumber(visibleItems.length)} 条${showReviewed ? "可见" : "待复核"}</span></div>
            <div class="high-risk-scroll-list is-compact">
              ${queueItems.map(renderHighRiskComboItem).join("") || `<article class="high-risk-combo-empty">当前已加载样本暂无待复核高风险组合。</article>`}
            </div>
          </div>
          <div class="high-risk-combo-list">
            <div class="high-risk-combo-subhead"><strong>聚集信号</strong><span>显示 ${formatNumber(visibleClusterItems.length)} / ${formatNumber(monitor.clusterSignals.length)} 组</span></div>
            <div class="high-risk-scroll-list is-clusters is-compact">
              ${visibleClusterItems.map(renderHighRiskClusterSignal).join("") || `<article class="high-risk-combo-empty">当前已加载样本暂无同科室聚集信号。</article>`}
            </div>
          </div>
        </div>
      </section>
    `;
  }
  
  function buildHighRiskCombinationMonitor(records) {
    const items = (records || []).map((record) => {
      const interpretation = buildClientNmTypingInterpretation({
        st: record.mlst_st,
        serogroup: record.serotype_result,
        sampleSource: [record.sample_source, record.sample_type, getRecordMeta(record, "ward_department")].filter(Boolean).join(" "),
      });
      return { record, interpretation };
    }).filter(({ interpretation }) => ["critical", "high"].includes(String(interpretation.risk_level || "")) || (interpretation.tags || []).includes("capsule-switch-review"));
    const criticalCount = items.filter((item) => item.interpretation.risk_level === "critical").length;
    const highCount = items.filter((item) => item.interpretation.risk_level === "high").length;
    const mismatchCount = items.filter((item) => (item.interpretation.tags || []).includes("capsule-switch-review")).length;
    const clusterSignals = buildNmClusterSignals(records);
    const tone = criticalCount ? "danger" : highCount || mismatchCount || clusterSignals.length ? "warning" : "success";
    const statusLabel = criticalCount ? "存在高优先级信号" : highCount || mismatchCount || clusterSignals.length ? "需持续关注" : "当前平稳";
    return { items, criticalCount, highCount, mismatchCount, clusterSignals, tone, statusLabel };
  }
  
  function renderHighRiskComboItem(item) {
    const record = item.record || {};
    const interpretation = item.interpretation || {};
    const tags = Array.isArray(interpretation.tags) ? interpretation.tags.slice(0, 4) : [];
    const ownerLabel = highRiskRecordOwnerLabel(record);
    return `
      <article class="high-risk-combo-item is-${escapeAttr(interpretation.risk_level || "high")} ${item.reviewed ? "is-reviewed" : ""}">
        <div>
          <strong>${escapeHtml(record.sample_name || record.sample_key || "-")}</strong>
          <span>${escapeHtml([interpretation.normalized_serogroup && `${interpretation.normalized_serogroup} 群`, interpretation.normalized_st, interpretation.clonal_complex?.name].filter(Boolean).join(" / ") || "-")}</span>
        </div>
        <div class="high-risk-record-owner">${escapeHtml(ownerLabel)}</div>
        <p>${escapeHtml(interpretation.summary || "")}</p>
        <div class="high-risk-combo-tags">
          ${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
        </div>
        ${renderHighRiskReviewActions(item)}
      </article>
    `;
  }
  
  function buildNmClusterSignals(records) {
    const groups = new Map();
    (records || []).forEach((record) => {
      const ward = getRecordMeta(record, "ward_department") || record.owner_group || record.sample_source || "未填写科室";
      const st = normalizeClientSt(record.mlst_st);
      const serogroup = normalizeClientSerogroup(record.serotype_result);
      if (!st && !serogroup) return;
      const key = [ward, st || "未分型", serogroup || "未判定"].join("|");
      if (!groups.has(key)) groups.set(key, { ward, st, serogroup, records: [] });
      groups.get(key).records.push(record);
    });
    return Array.from(groups.values())
      .filter((item) => item.records.length >= 2)
      .sort((a, b) => b.records.length - a.records.length)
      .map((item) => ({
        ...item,
        label: [item.ward, item.st, item.serogroup && `${item.serogroup} 群`].filter(Boolean).join(" / "),
        sampleNames: item.records.map((record) => record.sample_name || record.sample_key || "-").slice(0, 5),
      }));
  }
  
  function renderHighRiskClusterSignal(item) {
    const sampleText = item.sampleNames.join("、");
    return `
      <article class="high-risk-cluster-item">
        <div>
          <strong>${escapeHtml(item.label || "-")}</strong>
          <span>${formatNumber(item.records.length)} 条样本</span>
        </div>
        <p title="${escapeAttr(sampleText)}">${escapeHtml(sampleText)}${item.records.length > item.sampleNames.length ? ` 等 ${formatNumber(item.records.length)} 条` : ""}</p>
        <div class="high-risk-item-actions">
          <button type="button" data-high-risk-cluster-focus="${escapeAttr(item.clusterKey || "")}">定位该组</button>
        </div>
      </article>
    `;
  }

  function renderHighRiskReviewActions(item) {
    const reviewLabel = item.reviewed ? "取消复核" : "标记已复核";
    const hasRecordResult = item?.record?.sample_key && hasFastaAnalysis(item.record);
    return `
      <div class="high-risk-item-actions">
        ${hasRecordResult
          ? `<button type="button" data-high-risk-sample-focus="${escapeAttr(item.reviewKey || "")}">查看结果</button>`
          : `<button type="button" data-high-risk-master-focus="${escapeAttr(item.reviewKey || "")}">定位主档</button>`}
        <button type="button" data-high-risk-review-toggle="${escapeAttr(item.reviewKey || "")}">${escapeHtml(reviewLabel)}</button>
      </div>
    `;
  }

  function reviewKeyForHighRiskItem(item) {
    const record = item.record || {};
    const interpretation = item.interpretation || {};
    return [
      record.sample_key || record.sample_name || record.genome_id || "-",
      interpretation.risk_level || "high",
      interpretation.normalized_serogroup || "",
      interpretation.normalized_st || "",
      interpretation.clonal_complex?.name || "",
      (interpretation.tags || []).slice().sort().join("."),
    ].join("|");
  }

  function loadSurveillanceReviewState() {
    try {
      const raw = window.localStorage.getItem(SURVEILLANCE_REVIEW_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function saveSurveillanceReviewState(reviewState) {
    try {
      window.localStorage.setItem(SURVEILLANCE_REVIEW_STORAGE_KEY, JSON.stringify(reviewState || {}));
    } catch (error) {
      showToast?.("浏览器未允许保存本地复核状态。", "warning");
    }
  }

  function toggleSurveillanceReviewed(reviewKey) {
    const item = (state.currentHighRiskItems || []).find((entry) => entry.reviewKey === reviewKey);
    if (!item) return;
    const reviewState = loadSurveillanceReviewState();
    const sampleName = item.record?.sample_name || item.record?.sample_key || "该样本";
    if (reviewState[reviewKey]) {
      delete reviewState[reviewKey];
      saveSurveillanceReviewState(reviewState);
      renderOperationResult("已恢复待复核", `${sampleName} 已回到高风险待复核列表。`);
      return;
    }
    reviewState[reviewKey] = {
      sample_key: item.record?.sample_key || "",
      risk_signature: reviewKey,
      risk_level: item.interpretation?.risk_level || "high",
      reviewed_at: new Date().toISOString(),
    };
    saveSurveillanceReviewState(reviewState);
    renderOperationResult("已标记复核", `${sampleName} 会从待复核列表收起；风险证据仍保留在总命中里。`);
  }

  function focusHighRiskSample(reviewKey) {
    const item = (state.currentHighRiskItems || []).find((entry) => entry.reviewKey === reviewKey);
    if (!item?.record?.sample_key) return;
    openSampleAnalysisResult(item.record.sample_key, { returnTarget: "surveillance-overview-view" });
  }

  function highRiskRecordOwnerLabel(record) {
    const owner = String(record?.owner || "").trim() || "未标注账号";
    const group = String(record?.owner_group || "").trim();
    const scope = String(record?.library_scope || "").trim();
    const marker = [owner, group, scope && `${scope}库`].filter(Boolean).join(" · ");
    return `归属：${marker || "未标注"}`;
  }

  function focusHighRiskMasterRecord(reviewKey) {
    const item = (state.currentHighRiskItems || []).find((entry) => entry.reviewKey === reviewKey);
    if (!item?.record?.sample_key) return;
    focusHighRiskRecords(
      [item.record],
      "已定位待补分析样本",
      `${item.record.sample_name || item.record.sample_key} 尚未完成 FASTA 分析，请先补齐分析回填后再查看结果。`,
    );
  }

  function focusHighRiskBatch(kind) {
    const items = state.currentHighRiskItems || [];
    const targets = items.filter((item) => {
      if (kind === "pending") return !item.reviewed;
      return item.interpretation?.risk_level === kind;
    }).map((item) => item.record).filter(Boolean);
    focusHighRiskRecords(targets, "已定位风险样本", `已勾选 ${formatNumber(targets.length)} 条${kind === "pending" ? "待复核" : kind.toUpperCase()} 样本。`);
  }

  function focusHighRiskCluster(clusterKey) {
    const item = (state.currentHighRiskClusters || []).find((entry) => entry.clusterKey === clusterKey);
    if (!item) return;
    focusHighRiskRecords(item.records || [], "已定位聚集信号", `已勾选“${item.label || "聚集信号"}”相关的 ${formatNumber((item.records || []).length)} 条样本。`);
  }

  function focusHighRiskRecords(records, title, body) {
    const sampleKeys = (records || []).map((record) => record.sample_key).filter(Boolean);
    if (!sampleKeys.length) return;
    const focusedOrder = new Map(sampleKeys.map((sampleKey, index) => [sampleKey, index]));
    state.selectedSampleKeys = new Set(sampleKeys);
    state.selectedAllMatching = false;
    state.records = [...(state.records || [])].sort((left, right) => {
      const leftOrder = focusedOrder.get(left.sample_key);
      const rightOrder = focusedOrder.get(right.sample_key);
      if (leftOrder === undefined && rightOrder === undefined) return 0;
      if (leftOrder === undefined) return 1;
      if (rightOrder === undefined) return -1;
      return leftOrder - rightOrder;
    });
    activateMainTab("database-tab", { skipLoad: true });
    window.history.replaceState(null, "", "#database-tab");
    activateDatabaseSection("database-samples-panel");
    $$(".database-sample-view-tab").forEach((item) => item.classList.toggle("active", item.dataset.databaseSampleView === "business"));
    $$(".database-sample-view-panel").forEach((item) => item.classList.toggle("active", item.id === "database-sample-view-business"));
    renderRecords();
    revealFocusedDatabaseSamples();
    renderOperationResult(title, body);
  }

  function revealFocusedDatabaseSamples() {
    const target = $("#database-list");
    if (!target) return;
    const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth";
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior, block: "start", inline: "nearest" });
    });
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
      <article class="database-report-card database-summary-card">
        <div class="database-summary-card-head">
          <h5>${escapeHtml(title)}</h5>
          <span>${items.length ? `Top ${Math.min(items.length, 8)}` : "No data"}</span>
        </div>
        <ol class="database-report-list database-summary-list">
          ${items.length ? items.slice(0, 8).map((item, index) => {
            const count = Number(item.count || 0);
            return `
              <li class="${index === 0 ? "is-leading" : ""}">
                <span class="database-summary-rank">${index + 1}</span>
                <span class="database-summary-label" title="${escapeAttr(item.label || item.value || "-")}">${escapeHtml(item.label || item.value || "-")}</span>
                <strong>${formatNumber(count)}</strong>
              </li>
            `;
          }).join("") : `<li class="is-empty"><span class="database-summary-label">暂无数据</span></li>`}
        </ol>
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
          <article class="surveillance-alert-card ${escapeAttr(normalizeToneClass(item.tone))}">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.body)}</span>
          </article>
        `).join("")}
      </section>
    `;
  }
  
  function normalizeToneClass(tone) {
    const clean = String(tone || "neutral").trim();
    return clean.startsWith("is-") ? clean : `is-${clean}`;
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
    const groupMode = normalizeHeatmapGroupMode(state.heatmapGroupMode);
    state.heatmapGroupMode = groupMode;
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
    groupMode = normalizeHeatmapGroupMode(groupMode);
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
    groupMode = normalizeHeatmapGroupMode(groupMode);
    if (groupMode === "ward") return getRecordMeta(record, "ward_department") || "未填写科室";
    if (groupMode === "serotype") return normalizeTypingLabel(record.serotype_result, "未判定血清型");
    if (groupMode === "mlst") return normalizeTypingLabel(record.mlst_st, "未分型");
    if (groupMode === "cluster") return getRecordMeta(record, "cluster_status") || "未填写聚集性";
    return getRecordMeta(record, "ward_department") || "未填写科室";
  }
  
  function heatmapGroupModeLabel(groupMode) {
    return ({ ward: "科室/病区", serotype: "血清型", mlst: "MLST 分型", cluster: "聚集性状态" }[normalizeHeatmapGroupMode(groupMode)] || "科室/病区");
  }
  
  function normalizeHeatmapGroupMode(groupMode) {
    const mode = String(groupMode || "").trim();
    return ["ward", "serotype", "mlst", "cluster"].includes(mode) ? mode : "ward";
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
          <h4>主数据库当前筛选共有 ${formatNumber(summary.total || 0)} 条样本</h4>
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

  Object.assign(runtime, {
    renderStatsLoading,
    renderStats,
    renderMobileSurveillanceDashboard,
    renderMobileSurveillanceKpi,
    renderMobileSurveillanceInsightCards,
    renderMobileTopSummaryCard,
    renderMobileSurveillanceMiniIssueList,
    renderMobileSurveillanceSectionDrawer,
    renderTypingStackedCharts,
    renderGenomeQualityDistributionChart,
    buildGenomeQualityDistribution,
    parseQualityNumber,
    genomeQualityCategory,
    renderGenomeQualityDistributionSvg,
    histogramBins,
    renderQualityTopHistogram,
    renderQualityRightHistogram,
    sampleQualityPoints,
    qualityAxisTicks,
    renderQualityInlineLegend,
    formatRatio,
    formatQualityValue,
    renderHighRiskCombinationPanel,
    buildHighRiskCombinationMonitor,
    renderHighRiskComboItem,
    renderHighRiskReviewActions,
    reviewKeyForHighRiskItem,
    loadSurveillanceReviewState,
    toggleSurveillanceReviewed,
    focusHighRiskSample,
    focusHighRiskMasterRecord,
    focusHighRiskBatch,
    focusHighRiskCluster,
    buildNmClusterSignals,
    renderHighRiskClusterSignal,
    buildServerSummaryAlerts,
    renderServerTopCard,
    renderResearchQuestionPanel,
    buildResearchQuestions,
    renderCohortQcPanel,
    renderCohortQcIssueCard,
    buildCohortQcIssues,
    duplicateSampleGroups,
    qcToneRank,
    focusCohortQcIssue,
    renderResearchComparePanel,
    researchCompareConfig,
    buildResearchCompareRows,
    renderResearchCompareModeSwitch,
    renderResearchCompareTags,
    buildSurveillanceAlerts,
    renderSurveillanceAlertStrip,
    normalizeToneClass,
    countValues,
    renderStackedTypingChart,
    renderStackedTypingRow,
    renderGeneHeatmap,
    renderGeneHeatmapRow,
    buildGeneHeatmapRows,
    heatmapLevel,
    renderHeatmapModeSwitch,
    heatmapGroupValue,
    heatmapGroupModeLabel,
    normalizeHeatmapGroupMode,
    renderChartLegend,
    topGenes,
    parseGeneList,
    parseAmrMutationList,
    normalizeTypingLabel,
    getRecordMeta,
    chartPalette,
    renderReport,
  });
}

export function linkFeaturesSurveillanceImplementation(runtime) {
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
