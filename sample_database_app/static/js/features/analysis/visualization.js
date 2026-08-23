let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadAll, loadUsers, loadTemplates, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, renderStatsLoading, loadGovernance, loadKnowledge, ensureKnowledgeLoaded, renderKnowledgeLoading, loadPubmlstJobSnapshot, updatePubmlstKnowledge, cancelPubmlstJob, createPubmlstSnapshot, saveNmTypingReview, restorePubmlstSnapshot, setPubmlstVersionActionsBusy, deletePubmlstSnapshot, deleteFoldedPubmlstSnapshots, startPubmlstJobPolling, stopPubmlstJobPolling, pollPubmlstJob, isPubmlstJobActive, syncPubmlstButtonState, renderPubmlstJobProgress, pubmlstJobTitle, pubmlstPhaseLabel, pubmlstJobDetails, renderUser, renderGovernanceChrome, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, csvCell, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderKnowledgeChrome, renderKnowledge, renderUserKnowledgeBoard, renderMobileKnowledgeDashboard, renderMobileKnowledgeStatus, renderMobileKnowledgeEvidenceCards, renderMobilePubmlstKnowledgeCard, renderMobileTypingKnowledgeCard, renderMobileAmrKnowledgeCard, UserTypingKnowledgePage, UserResistanceKnowledgePage, UserResistanceSiteTable, renderReadonlyAmrKnowledgeRow, ReadonlySiteDetailDrawer, UserPubmlstReferencePage, KnowledgeReadonlyNotice, PubmlstOverview, PubmlstVersionPanel, TypingKnowledgePage, TypingKnowledgeReviewPanel, renderTypingMetric, renderSerogroupCard, renderClonalComplexRow, filterTypingKnowledgeItems, ResistanceSitePage, PageHeader, SearchFilterPanel, renderAmrFilterSelect, ActiveFilterTags, ResistanceSiteTable, renderAmrSortableTh, EvidenceBadge, SourceLink, TablePagination, SiteDetailDrawer, renderDetailSection, EditSiteModal, ImportModal, ImportStepBar, ImportModeSelector, FileUploadBox, PasteTableInput, FieldMappingHelp, ImportValidationSummary, ImportPreviewTable, ImportResultPanel, importStatusLabel, formatFileSize, downloadAmrImportTemplate, downloadAmrImportErrorReport, renderKnowledgeMetric, renderKnowledgeBar, renderKnowledgeCountBar, renderKnowledgeStatus, renderKnowledgeRow, PubmlstFastaLink, renderAmrKnowledgeRow, renderAmrRuleEditor, renderAmrEditorField, cloneAmrSiteRows, normalizeAmrSiteRow, buildAmrFilterOptions, buildAmrEditorSuggestions, renderDatalist, filterAmrSiteRows, sortAmrSiteRows, buildAmrActiveFilters, displayFilterOption, displayDrugName, displayDrugClass, displayInterpretation, normalizeEvidence, extractPmid, splitSourceEntries, canonicalSourceUrl, displaySourceId, parseSourceInfo, inferSourceType, inferMutationType, formatAmrDate, versionLabelFromDate, titleCase, highlightText, copyAmrSiteDraftRow, loadAmrImportFile, loadAmrImportDroppedFile, previewAmrImport, applyAmrImport, parseAmrImportText, detectDelimitedSeparator, parseDelimitedTable, normalizeImportHeader, normalizeAmrImportRow, normalizeImportAssociation, validateAmrImportRow, hasInvalidSourceUrl, isValidUrl, buildAmrImportSummary, buildAmrImportRuleId, amrImportNaturalKey, mergeAmrImportRows, uniqueAmrRuleId, exportAmrSiteRows, updateAmrSiteDraftField, addAmrSiteDraftRow, deleteAmrSiteDraftRow, openAmrSiteEditor, closeAmrSiteEditor, saveAmrSiteRules, renderMiniReportCard, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

export function installFeaturesAnalysisVisualization(runtime) {
  function renderAnalysisResultsWorkspace() {
    const target = ensureAnalysisResultsList();
    if (!target) return;
    const records = Array.isArray(state.records) ? state.records : [];
    if (state.tableLoading && !records.length) {
      target.innerHTML = `
        <div class="database-empty-state compact">
          <strong>正在加载 FASTA 结果</strong>
          <span>读取当前可见样本的分析回填摘要。</span>
        </div>
      `;
      return;
    }
    const analyzedRecords = records.filter((record) => hasFastaAnalysis(record));
    const mobileHub = renderMobileAnalysisHub({ analyzedRecords, records });
    if (!analyzedRecords.length) {
      target.innerHTML = `
        ${mobileHub}
        <div class="database-empty-state compact">
          <strong>当前筛选范围内还没有 FASTA 分析结果</strong>
          <span>回到样本处置，选择带有最终 fasta 的样本并运行分析后，会在这里出现。</span>
        </div>
      `;
      bindMobileAnalysisWorkspace(target);
      return;
    }
    target.innerHTML = `
      ${mobileHub}
      ${renderMobileAnalysisResultCards(analyzedRecords)}
      <section class="analysis-results-board" aria-label="FASTA 分析结果">
        <div class="analysis-results-board-head">
          <div>
            <strong>FASTA 分析结果</strong>
            <span>当前页 ${formatNumber(analyzedRecords.length)} 个已回填样本 · 共匹配 ${formatNumber(state.tableTotal || records.length)} 条</span>
          </div>
          <button class="database-action-button database-action-button-subtle" type="button" data-analysis-results-back>返回样本处置</button>
        </div>
        <div class="analysis-results-table" role="table" aria-label="FASTA 分析结果列表">
          <div class="analysis-results-table-head" role="row">
            <span role="columnheader">样本</span>
            <span role="columnheader">物种</span>
            <span role="columnheader">分型</span>
            <span role="columnheader">时间</span>
            <span role="columnheader">状态</span>
            <span role="columnheader">操作</span>
          </div>
          <div class="analysis-results-table-body">
          ${analyzedRecords.map((record) => renderAnalysisResultCard(record)).join("")}
          </div>
        </div>
      </section>
    `;
    bindMobileAnalysisWorkspace(target);
  }
  
  function ensureAnalysisResultsList() {
    const existing = $("#analysis-results-list");
    if (existing) return existing;
    const workspace = $("#analysis-results-workspace");
    if (!workspace) return null;
    const target = document.createElement("div");
    target.id = "analysis-results-list";
    target.className = "analysis-results-list";
    const detail = $("#database-analysis-detail-inline");
    Array.from(workspace.children).forEach((child) => {
      if (child !== detail && child.classList.contains("database-empty-state")) child.remove();
    });
    workspace.insertBefore(target, detail?.parentElement === workspace ? detail : workspace.firstChild);
    return target;
  }
  
  function renderMobileAnalysisHub({ analyzedRecords = [], records = [] } = {}) {
    const activeTreeJob = state.treeJob || latestTreeRunAsJob();
    const treeCount = (state.treeRuns || []).length;
    const geneRuns = state.geneNeighborhoodRuns || [];
    const latestGene = geneRuns[0];
    const geneReady = Boolean(state.geneNeighborhood?.rows?.some((row) => row.status === "ok"));
    const selectedCount = state.selectedAllMatching ? Number(state.tableTotal || 0) : state.selectedSampleKeys.size;
    return `
      <section class="mobile-analysis-hub" aria-label="手机分析与可视化任务中心">
        <div class="mobile-analysis-hub-head">
          <div>
            <span>结果判读与可视化</span>
            <strong>分析任务中心</strong>
          </div>
          <button class="database-mobile-icon-action" type="button" data-mobile-analysis-refresh aria-label="刷新分析任务">
            <span class="material-symbols-outlined" aria-hidden="true">refresh</span>
          </button>
        </div>
        <div class="mobile-analysis-hub-grid">
          <article class="mobile-analysis-hub-card is-results">
            <span>FASTA 结果</span>
            <strong>${formatNumber(analyzedRecords.length)}</strong>
            <p>当前页已回填样本 · 共匹配 ${formatNumber(state.tableTotal || records.length)}</p>
            <button type="button" data-mobile-analysis-view="analysis-results-view">查看结果</button>
          </article>
          <article class="mobile-analysis-hub-card ${activeTreeJob?.status ? "is-running" : "is-empty"}">
            <span>进化树</span>
            <strong>${formatNumber(treeCount)}</strong>
            <p>${escapeHtml(activeTreeJob?.status ? treeMobileStatusText(activeTreeJob) : "暂无任务 · 需先选择至少 3 个样本")}</p>
            <button type="button" data-mobile-analysis-view="phylogeny-view">查看树任务</button>
          </article>
          <article class="mobile-analysis-hub-card ${geneReady || latestGene ? "is-running" : "is-empty"}">
            <span>基因邻域</span>
            <strong>${formatNumber(geneRuns.length)}</strong>
            <p>${escapeHtml(geneReady ? "当前图可导出" : latestGene ? geneNeighborhoodMobileRunText(latestGene) : `${selectedCount ? `已选 ${selectedCount} 个样本` : "从样本列表选择样本后创建"}`)}</p>
            <button type="button" data-mobile-analysis-view="gene-neighborhood-view">查看邻域</button>
          </article>
        </div>
      </section>
    `;
  }
  
  function renderMobileAnalysisResultCards(records) {
    return `
      <section class="mobile-analysis-result-list" aria-label="手机 FASTA 结果列表">
        <div class="mobile-analysis-section-head">
          <div>
            <span>FASTA 结果</span>
            <strong>${formatNumber(records.length)} 个已分析样本</strong>
          </div>
          <button class="database-action-button database-action-button-subtle" type="button" data-analysis-results-back>样本列表</button>
        </div>
        ${records.map(renderMobileAnalysisResultCard).join("")}
      </section>
    `;
  }
  
  function renderMobileAnalysisResultCard(record) {
    const sampleName = record.sample_name || record.sample_key || "-";
    const genomeId = record.genome_id || record.accession || record.sample_key || "-";
    const typing = [record.mlst_st ? `ST ${record.mlst_st}` : "", record.serotype_result || record.serotype || ""].filter(Boolean).join(" / ") || "分型未填写";
    const cgmlst = record.cgmlst_st || record.cgst || record.cgST || "";
    const status = fastaAnalysisStatusLabel(record);
    const runTime = fastaAnalysisMetaValue(record, "analysis_finished_at") || fastaAnalysisMetaValue(record, "analysis_started_at") || record.updated_at;
    const tone = status.includes("失败") ? "is-warning" : "is-success";
    const ownerLabel = analysisResultOwnerLabel(record);
    return `
      <article class="mobile-analysis-result-card">
        <div class="mobile-analysis-result-card-main">
          <span>${escapeHtml(genomeId)}</span>
          <strong>${escapeHtml(sampleName)}</strong>
          <p>${escapeHtml(ownerLabel)}</p>
        </div>
        <div class="mobile-analysis-result-card-typing">
          <b>${escapeHtml(typing)}</b>
          <span>${escapeHtml(cgmlst ? `cgMLST ${cgmlst}` : "cgMLST 结果见详情")}</span>
        </div>
        <div class="mobile-analysis-result-card-meta">
          <span class="sample-status-badge ${tone}">${escapeHtml(status)}</span>
          <span>${escapeHtml(formatDateTime(runTime) || "-")}</span>
        </div>
        <button class="database-action-button database-action-button-primary" type="button" data-analysis-result-sample="${escapeAttr(record.sample_key || "")}">查看结果</button>
      </article>
    `;
  }

  function analysisResultOwnerLabel(record) {
    const owner = String(record?.owner || "").trim() || "未标注账号";
    const group = String(record?.owner_group || "").trim();
    const scope = String(record?.library_scope || "").trim();
    return [owner, group, scope && `${scope}库`].filter(Boolean).join(" · ");
  }
  
  function bindMobileAnalysisWorkspace(target) {
    target.querySelectorAll("[data-analysis-result-sample]").forEach((button) => {
      button.addEventListener("click", () => {
        rememberMobileAnalysisScroll();
        openSampleAnalysisResult(button.dataset.analysisResultSample);
      });
    });
    target.querySelectorAll("[data-mobile-analysis-view]").forEach((button) => {
      button.addEventListener("click", () => activateMainTab(button.dataset.mobileAnalysisView));
    });
    target.querySelector("[data-mobile-analysis-refresh]")?.addEventListener("click", async () => {
      renderAnalysisResultsWorkspace();
      await loadTreeRuns({ force: true, showLoading: false });
      renderGeneNeighborhoodRuns();
    });
    target.querySelector("[data-analysis-results-back]")?.addEventListener("click", () => {
      activateMainTab("database-tab");
      window.history.replaceState(null, "", "#database-tab");
    });
  }
  
  function ensureMobileTaskCenter(workspaceId, elementId) {
    const workspace = document.getElementById(workspaceId);
    if (!workspace) return null;
    let target = document.getElementById(elementId);
    if (!target) {
      target = document.createElement("section");
      target.id = elementId;
      workspace.prepend(target);
    }
    return target;
  }
  
  function treeMobileStatusText(job) {
    if (!job) return "暂无任务";
    if (isTreeJobActive(job)) return `${stageLabel(job.stage)} · ${Math.max(0, Math.min(100, Number(job.progress || 0)))}%`;
    if (job.status === "failed") return "最近任务失败";
    if (job.status === "cancelled") return "最近任务已停止";
    return `最近结果 · ${formatNumber(job.sample_count || job.result?.sample_count || 0)} 个样本`;
  }
  
  function geneNeighborhoodMobileRunText(run) {
    if (!run) return "暂无任务";
    const status = run.status === "completed" ? "最近完成" : run.status === "failed" ? "最近失败" : "运行中";
    return [status, run.centerGene ? `中心 ${run.centerGene}` : "", run.sampleNames?.length ? `${run.sampleNames.length} 个样本` : ""].filter(Boolean).join(" · ");
  }
  
  function renderMobilePhylogenyTaskCenter() {
    const target = ensureMobileTaskCenter("phylogeny-workspace", "mobile-phylogeny-task-center");
    if (!target) return;
    target.className = "mobile-analysis-task-center mobile-phylogeny-task-center";
    const job = state.treeJob || latestTreeRunAsJob();
    const latestRuns = (state.treeRuns || []).slice(0, 3);
    const selectedCount = state.selectedAllMatching ? Number(state.tableTotal || 0) : state.selectedSampleKeys.size;
    const progress = job ? Math.max(0, Math.min(100, Number(job.progress || (job.status === "completed" ? 100 : 0)))) : 0;
    target.innerHTML = `
      <div class="mobile-analysis-section-head">
        <div>
          <span>进化树</span>
          <strong>树任务中心</strong>
        </div>
        <button class="database-action-button database-action-button-primary" type="button" data-mobile-open-tree-modal>新建树</button>
      </div>
      <article class="mobile-analysis-task-card ${job ? `is-${escapeAttr(job.status || "completed")}` : "is-empty"}">
        <div>
          <span>当前任务</span>
          <strong>${escapeHtml(job ? treeMobileStatusText(job) : "还没有进化树任务")}</strong>
          <p>${escapeHtml(job?.message || (selectedCount ? `已选 ${formatNumber(selectedCount)} 个样本，可从这里创建树。` : "从样本列表选择至少 3 个样本后创建进化树。"))}</p>
        </div>
        ${job ? `<div class="mobile-analysis-task-meter"><b style="width:${progress}%"></b></div>` : ""}
      </article>
      <div class="mobile-analysis-history-cards">
        ${latestRuns.length ? latestRuns.map(renderMobileTreeRunCard).join("") : `
          <div class="mobile-analysis-empty-card">
            <strong>暂无历史树结果</strong>
            <span>构建完成后会在这里显示打开和下载入口。</span>
          </div>
        `}
      </div>
    `;
    bindMobilePhylogenyTaskCenter(target);
  }
  
  function renderMobileTreeRunCard(item) {
    const treeDataMode = item.tree_data_mode || item.mode || "whole_genome";
    const treeMethod = item.tree_method || (item.method === "minimum_spanning_tree" ? "mst" : "ml");
    const fallbackTitle = treeDataMode === "locus"
      ? `Locus ${item.locus || "-"} ${treeMethod === "mst" ? "MST" : "ML"}`
      : `全基因组 ${treeMethod === "mst" ? "MST" : "ML"}`;
    const title = item.label || fallbackTitle;
    return `
      <article class="mobile-analysis-history-card">
        <div>
          <span>${escapeHtml(fallbackTitle)}</span>
          <strong>${escapeHtml(title)}</strong>
          <p>${escapeHtml([`${item.sample_count || 0} 个样本`, formatTreeRunTime(item.created_at)].filter(Boolean).join(" · "))}</p>
        </div>
        <div class="mobile-analysis-history-actions">
          <a class="primary" href="${escapeAttr(item.grapetree_url)}" data-tree-run-open="${escapeAttr(item.tree_id)}">打开</a>
          <a href="${escapeAttr(item.newick_url)}" target="_blank" rel="noopener">Newick</a>
        </div>
      </article>
    `;
  }
  
  function bindMobilePhylogenyTaskCenter(target) {
    target.querySelector("[data-mobile-open-tree-modal]")?.addEventListener("click", () => openTreeModalForSelection());
  }
  
  function renderMobileGeneNeighborhoodTaskCenter() {
    const target = ensureMobileTaskCenter("gene-neighborhood-workspace", "mobile-gene-neighborhood-task-center");
    if (!target) return;
    target.className = "mobile-analysis-task-center mobile-gene-neighborhood-task-center";
    const runs = state.geneNeighborhoodRuns || [];
    const filteredRuns = filterGeneNeighborhoodRuns(runs);
    const current = state.geneNeighborhood || {};
    const okRows = Array.isArray(current.rows) ? current.rows.filter((row) => row.status === "ok") : [];
    const selectedCount = state.selectedAllMatching ? Number(state.tableTotal || 0) : state.selectedSampleKeys.size;
    const activeRunId = state.mobileGeneNeighborhoodViewer?.runId || "";
    target.innerHTML = `
      <div class="mobile-analysis-section-head">
        <div>
          <span>基因邻域</span>
          <strong>邻域任务中心</strong>
        </div>
        <button class="database-action-button database-action-button-primary" type="button" data-mobile-open-gene-neighborhood>新建邻域</button>
      </div>
      <article class="mobile-analysis-task-card ${okRows.length ? "is-completed" : "is-empty"}">
        <div>
          <span>当前图</span>
          <strong>${escapeHtml(okRows.length ? geneNeighborhoodDisplayTitle(current) : "还没有可显示的邻域图")}</strong>
          <p>${escapeHtml(okRows.length ? `${okRows.length} / ${current.rows?.length || 0} 个样本可绘制 · 中心 ${current.center_gene || current.centerGene || "-"}` : (selectedCount ? `已选 ${formatNumber(selectedCount)} 个样本，可创建基因邻域。` : "从样本列表选择样本后创建基因邻域。"))}</p>
        </div>
        <div class="mobile-analysis-task-actions">
          <button type="button" data-mobile-gene-export="svg" ${okRows.length ? "" : "disabled"}>SVG</button>
          <button type="button" data-mobile-gene-export="png" ${okRows.length ? "" : "disabled"}>PNG</button>
        </div>
      </article>
      <div class="mobile-gene-task-filters" aria-label="筛选基因邻域任务">
        <label>
          <span>搜索任务</span>
          <input type="search" value="${escapeAttr(state.geneRunSearch || "")}" placeholder="标题、中心基因、样本" data-mobile-gene-run-search>
        </label>
        <label>
          <span>状态</span>
          <select data-mobile-gene-run-status>
            <option value="all" ${state.geneRunStatusFilter === "all" ? "selected" : ""}>全部</option>
            <option value="completed" ${state.geneRunStatusFilter === "completed" ? "selected" : ""}>已完成</option>
            <option value="running" ${state.geneRunStatusFilter === "running" ? "selected" : ""}>运行中</option>
            <option value="failed" ${state.geneRunStatusFilter === "failed" ? "selected" : ""}>失败</option>
          </select>
        </label>
      </div>
      <div class="mobile-gene-task-count">
        <span>任务记录</span>
        <strong>${formatNumber(filteredRuns.length)} / ${formatNumber(runs.length)}</strong>
      </div>
      <div class="mobile-analysis-history-cards">
        ${filteredRuns.length ? filteredRuns.map((run) => renderMobileGeneRunCard(run, run.id === activeRunId)).join("") : `
          <div class="mobile-analysis-empty-card">
            <strong>${runs.length ? "没有匹配的任务" : "暂无历史邻域任务"}</strong>
            <span>${runs.length ? "调整搜索词或状态筛选。" : "生成完成后会在这里显示打开和移除入口。"}</span>
          </div>
        `}
      </div>
    `;
    bindMobileGeneNeighborhoodTaskCenter(target);
    renderMobileGeneNeighborhoodViewer();
  }
  
  function renderMobileGeneRunCard(run, isActive = false) {
    const statusLabelText = run.status === "completed" ? "完成" : run.status === "failed" ? "失败" : "运行中";
    const displayTitle = run.title || defaultGeneNeighborhoodTitle(run.centerGene);
    return `
      <article class="mobile-analysis-history-card mobile-gene-run-card is-${escapeAttr(run.status || "running")} ${isActive ? "is-active" : ""}">
        <div>
          <span>${escapeHtml(isActive ? (state.mobileGeneNeighborhoodViewer?.open ? "当前打开" : "最近查看") : statusLabelText)}</span>
          <strong>${escapeHtml(displayTitle)}</strong>
          <p>${escapeHtml([run.centerGene ? `中心 ${run.centerGene}` : "", run.flankBp ? `±${humanReadableBp(run.flankBp)}` : "", run.sampleNames?.length ? `${run.sampleNames.length} 个样本` : "", formatDateTime(run.createdAt)].filter(Boolean).join(" · "))}</p>
        </div>
        <div class="mobile-analysis-history-actions">
          ${run.status === "completed" ? `<button class="primary" type="button" data-gene-run-open="${escapeAttr(run.id)}">打开</button>` : ""}
          ${(isGlobalAdmin() || isGroupAdmin()) ? `<button class="danger" type="button" data-gene-run-delete="${escapeAttr(run.id)}">移除</button>` : ""}
        </div>
      </article>
    `;
  }
  
  function bindMobileGeneNeighborhoodTaskCenter(target) {
    target.querySelector("[data-mobile-open-gene-neighborhood]")?.addEventListener("click", () => openGeneNeighborhoodModalForSelection());
    target.querySelector("[data-mobile-gene-run-search]")?.addEventListener("input", (event) => {
      state.geneRunSearch = event.target.value || "";
      renderMobileGeneNeighborhoodTaskCenter();
      requestAnimationFrame(() => {
        const input = document.querySelector("[data-mobile-gene-run-search]");
        input?.focus({ preventScroll: true });
        input?.setSelectionRange(input.value.length, input.value.length);
      });
    });
    target.querySelector("[data-mobile-gene-run-status]")?.addEventListener("change", (event) => {
      state.geneRunStatusFilter = event.target.value || "all";
      renderMobileGeneNeighborhoodTaskCenter();
    });
    target.querySelectorAll("[data-mobile-gene-export]").forEach((button) => {
      button.addEventListener("click", () => exportGeneNeighborhood(button.dataset.mobileGeneExport || "svg"));
    });
    target.querySelectorAll("[data-gene-run-open]").forEach((button) => {
      button.addEventListener("click", () => openGeneNeighborhoodRun(button.dataset.geneRunOpen || ""));
    });
    target.querySelectorAll("[data-gene-run-delete]").forEach((button) => {
      button.addEventListener("click", () => deleteGeneNeighborhoodRun(button.dataset.geneRunDelete || ""));
    });
  }
  
  function openGeneNeighborhoodRun(runId) {
    const run = state.geneNeighborhoodRuns.find((item) => item.id === runId);
    if (!run?.result) return;
    state.geneNeighborhood = run.result;
    state.geneNeighborhood.title = run.title || state.geneNeighborhood.title || defaultGeneNeighborhoodTitle(run.centerGene || run.result.center_gene);
    setValue("database_gene_neighborhood_title", state.geneNeighborhood.title);
    setValue("database_gene_neighborhood_center", run.centerGene || run.result.center_gene || "");
    setValue("database_gene_neighborhood_flank", String(run.flankBp || run.result.flank_bp || 10000));
    setValue("database_gene_neighborhood_sort", run.sortMode || "selection");
    setValue("database_gene_neighborhood_identity", String(run.identityThreshold || run.result.blast_identity_threshold || 80));
    if (isMobileViewport()) {
      const viewer = state.mobileGeneNeighborhoodViewer;
      viewer.open = true;
      viewer.runId = run.id;
      viewer.mode = "sample";
      viewer.rowIndex = 0;
      viewer.zoom = 1;
      viewer.settingsOpen = false;
      if (!viewer.historyPushed) {
        window.history.pushState({ mobileGeneNeighborhoodViewer: true, runId: run.id }, "", window.location.href);
        viewer.historyPushed = true;
      }
      renderMobileGeneNeighborhoodTaskCenter();
      return;
    }
    renderGeneNeighborhood(run.result);
    toggleGeneNeighborhoodExport(true);
    scrollGeneNeighborhoodResultIntoView();
  }

  function scrollGeneNeighborhoodResultIntoView() {
    const target = $("#database-gene-neighborhood-result");
    if (!target) return;
    const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? "auto" : "smooth";
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior, block: "start", inline: "nearest" });
    });
  }
  
  function ensureMobileGeneNeighborhoodViewer() {
    let target = $("#mobile-gene-neighborhood-viewer");
    if (target) return target;
    target = document.createElement("section");
    target.id = "mobile-gene-neighborhood-viewer";
    target.className = "mobile-gene-neighborhood-viewer";
    target.hidden = true;
    document.body.appendChild(target);
    return target;
  }
  
  function mobileGeneNeighborhoodRows() {
    return sortedGeneNeighborhoodRows((state.geneNeighborhood?.rows || []).filter((row) => row.status === "ok" && row.genes?.length));
  }
  
  function renderMobileGeneNeighborhoodViewer() {
    const target = ensureMobileGeneNeighborhoodViewer();
    const viewer = state.mobileGeneNeighborhoodViewer;
    if (!isMobileViewport() || !viewer?.open || !state.geneNeighborhood) {
      target.hidden = true;
      target.innerHTML = "";
      document.body.classList.remove("mobile-gene-viewer-open");
      return;
    }
    const rows = mobileGeneNeighborhoodRows();
    if (!rows.length) {
      closeMobileGeneNeighborhoodViewer({ replaceHistory: true });
      return;
    }
    viewer.rowIndex = Math.max(0, Math.min(rows.length - 1, Number(viewer.rowIndex || 0)));
    const currentRow = rows[viewer.rowIndex];
    if (viewer.mode === "sample" && currentRow) {
      state.geneNeighborhoodActiveRowKey = geneNeighborhoodRowKey(currentRow);
    }
    const title = geneNeighborhoodDisplayTitle(state.geneNeighborhood);
    target.hidden = false;
    document.body.classList.add("mobile-gene-viewer-open");
    target.innerHTML = `
      <header class="mobile-gene-viewer-header">
        <button class="mobile-gene-icon-button" type="button" data-mobile-gene-viewer-back aria-label="返回任务中心" title="返回任务中心">←</button>
        <div>
          <span>基因邻域 · ${escapeHtml(viewer.mode === "sample" ? `${viewer.rowIndex + 1}/${rows.length}` : `${rows.length} 个样本`)}</span>
          <strong>${escapeHtml(title)}</strong>
          <small>中心 ${escapeHtml(state.geneNeighborhood.center_gene || "-")}</small>
        </div>
        <button class="mobile-gene-icon-button" type="button" data-mobile-gene-settings aria-label="图形设置" title="图形设置">⚙</button>
      </header>
      ${renderMobileGeneNeighborhoodViewerControls(rows)}
      <main class="mobile-gene-viewer-body">
        ${viewer.mode === "compare"
          ? renderMobileGeneNeighborhoodCompareView(rows)
          : renderMobileGeneNeighborhoodSampleView(currentRow, rows)}
      </main>
      <footer class="mobile-gene-viewer-footer">
        <button type="button" data-mobile-gene-export-full="svg">导出 SVG</button>
        <button type="button" data-mobile-gene-export-full="png">导出 PNG</button>
        <span>导出包含全部 ${formatNumber(rows.length)} 个样本</span>
      </footer>
      <div class="mobile-gene-settings-backdrop ${viewer.settingsOpen ? "is-open" : ""}" data-mobile-gene-settings-close></div>
      <aside class="mobile-gene-settings-sheet ${viewer.settingsOpen ? "is-open" : ""}" aria-label="图形设置">
        <div class="mobile-gene-settings-head">
          <div><span>图形设置</span><strong>${escapeHtml(currentRow?.sample_name || "全局对比")}</strong></div>
          <button type="button" data-mobile-gene-settings-close aria-label="关闭设置">×</button>
        </div>
        <div class="mobile-gene-settings-content">
          ${viewer.mode === "sample" ? renderGeneNeighborhoodRowActionBar([currentRow]) : `<p class="mobile-gene-settings-note">切换到单样本模式后，可翻转当前样本方向或修改显示名称。</p>`}
          ${renderGeneNeighborhoodFocusControls()}
          <details class="mobile-gene-legend-details">
            <summary>基因颜色图例</summary>
            ${mobileGeneNeighborhoodLegend(rows)}
          </details>
        </div>
      </aside>
    `;
    bindMobileGeneNeighborhoodViewer(target);
    requestAnimationFrame(() => {
      const canvas = target.querySelector(".mobile-gene-canvas");
      if (canvas) canvas.scrollLeft = Math.max(0, (canvas.scrollWidth - canvas.clientWidth) / 2);
    });
  }
  
  function renderMobileGeneNeighborhoodViewerControls(rows) {
    const viewer = state.mobileGeneNeighborhoodViewer;
    return `
      <nav class="mobile-gene-viewer-controls" aria-label="基因邻域查看模式">
        <div class="mobile-gene-mode-switch">
          <button class="${viewer.mode === "sample" ? "active" : ""}" type="button" data-mobile-gene-mode="sample">单样本</button>
          <button class="${viewer.mode === "compare" ? "active" : ""}" type="button" data-mobile-gene-mode="compare">全局对比</button>
        </div>
        <div class="mobile-gene-zoom-controls" aria-label="图形缩放">
          <button type="button" data-mobile-gene-zoom="-0.25" aria-label="缩小">−</button>
          <span>${Math.round(state.mobileGeneNeighborhoodViewer.zoom * 100)}%</span>
          <button type="button" data-mobile-gene-zoom="0.25" aria-label="放大">＋</button>
        </div>
      </nav>
    `;
  }
  
  function renderMobileGeneNeighborhoodSampleView(row, rows) {
    const viewer = state.mobileGeneNeighborhoodViewer;
    const products = uniqueGeneProducts([row]);
    const colorMap = new Map(products.map((product, index) => [product, GENE_CLUSTER_PALETTE[index % GENE_CLUSTER_PALETTE.length]]));
    const width = Math.round(620 * viewer.zoom);
    const svg = buildGeneNeighborhoodSvg([row], state.geneNeighborhood, colorMap, {
      availableWidth: width,
      sampleLabelWidth: 132,
      minTrackWidth: width,
      maxTrackWidth: width,
      hideTitle: true,
      compact: true,
    });
    return `
      <section class="mobile-gene-sample-stage">
        <div class="mobile-gene-sample-nav">
          <button type="button" data-mobile-gene-row-step="-1" ${viewer.rowIndex <= 0 ? "disabled" : ""} aria-label="上一个样本">←</button>
          <label>
            <span>当前样本</span>
            <select data-mobile-gene-row-select>
              ${rows.map((item, index) => `<option value="${index}" ${index === viewer.rowIndex ? "selected" : ""}>${escapeHtml(geneNeighborhoodRowDisplayName(item))}</option>`).join("")}
            </select>
          </label>
          <button type="button" data-mobile-gene-row-step="1" ${viewer.rowIndex >= rows.length - 1 ? "disabled" : ""} aria-label="下一个样本">→</button>
        </div>
        <div class="mobile-gene-canvas-hint">左右拖动查看完整邻域，点击样本名可打开行设置。</div>
        <div class="gene-neighborhood-canvas mobile-gene-canvas mobile-gene-sample-canvas">${svg}</div>
      </section>
    `;
  }
  
  function renderMobileGeneNeighborhoodCompareView(rows) {
    const viewer = state.mobileGeneNeighborhoodViewer;
    const products = uniqueGeneProducts(rows);
    const colorMap = new Map(products.map((product, index) => [product, GENE_CLUSTER_PALETTE[index % GENE_CLUSTER_PALETTE.length]]));
    const width = Math.round(820 * viewer.zoom);
    const svg = buildGeneNeighborhoodSvg(rows, state.geneNeighborhood, colorMap, {
      availableWidth: width,
      sampleLabelWidth: 158,
      minTrackWidth: width,
      maxTrackWidth: width,
      hideTitle: true,
      compact: true,
    });
    return `
      <section class="mobile-gene-compare-stage">
        <div class="mobile-gene-canvas-hint">双向拖动查看全部样本和连接带。</div>
        <div class="mobile-gene-compare-frame">
          <div class="mobile-gene-compare-label-viewport" aria-hidden="true">
            <div class="mobile-gene-compare-labels">
              ${rows.map((row) => `<span title="${escapeAttr(geneNeighborhoodRowDisplayName(row))}">${escapeHtml(geneNeighborhoodRowDisplayName(row))}</span>`).join("")}
            </div>
          </div>
          <div class="gene-neighborhood-canvas mobile-gene-canvas mobile-gene-compare-canvas">${svg}</div>
        </div>
      </section>
    `;
  }
  
  function mobileGeneNeighborhoodLegend(rows) {
    const products = uniqueGeneProducts(rows);
    const colorMap = new Map(products.map((product, index) => [product, GENE_CLUSTER_PALETTE[index % GENE_CLUSTER_PALETTE.length]]));
    return renderGeneClusterLegend(products, colorMap);
  }
  
  function bindMobileGeneNeighborhoodViewer(target) {
    target.querySelector("[data-mobile-gene-viewer-back]")?.addEventListener("click", () => closeMobileGeneNeighborhoodViewer());
    target.querySelectorAll("[data-mobile-gene-mode]").forEach((button) => button.addEventListener("click", () => {
      state.mobileGeneNeighborhoodViewer.mode = button.dataset.mobileGeneMode || "sample";
      state.mobileGeneNeighborhoodViewer.settingsOpen = false;
      renderMobileGeneNeighborhoodViewer();
    }));
    target.querySelectorAll("[data-mobile-gene-row-step]").forEach((button) => button.addEventListener("click", () => {
      state.mobileGeneNeighborhoodViewer.rowIndex += Number(button.dataset.mobileGeneRowStep || 0);
      renderMobileGeneNeighborhoodViewer();
    }));
    target.querySelector("[data-mobile-gene-row-select]")?.addEventListener("change", (event) => {
      state.mobileGeneNeighborhoodViewer.rowIndex = Number(event.target.value || 0);
      renderMobileGeneNeighborhoodViewer();
    });
    target.querySelectorAll("[data-mobile-gene-zoom]").forEach((button) => button.addEventListener("click", () => {
      state.mobileGeneNeighborhoodViewer.zoom = clampNumber(
        state.mobileGeneNeighborhoodViewer.zoom + Number(button.dataset.mobileGeneZoom || 0),
        0.75,
        1.5,
        1,
      );
      renderMobileGeneNeighborhoodViewer();
    }));
    target.querySelector("[data-mobile-gene-settings]")?.addEventListener("click", () => {
      state.mobileGeneNeighborhoodViewer.settingsOpen = true;
      renderMobileGeneNeighborhoodViewer();
    });
    target.querySelectorAll("[data-mobile-gene-settings-close]").forEach((button) => button.addEventListener("click", () => {
      state.mobileGeneNeighborhoodViewer.settingsOpen = false;
      renderMobileGeneNeighborhoodViewer();
    }));
    target.querySelectorAll("[data-mobile-gene-export-full]").forEach((button) => button.addEventListener("click", () => {
      exportGeneNeighborhood(button.dataset.mobileGeneExportFull || "svg");
    }));
    bindGeneNeighborhoodRowActions(target);
    bindGeneNeighborhoodTooltip(target);
    const compareCanvas = target.querySelector(".mobile-gene-compare-canvas");
    const compareLabels = target.querySelector(".mobile-gene-compare-labels");
    compareCanvas?.addEventListener("scroll", () => {
      if (compareLabels) compareLabels.style.transform = `translateY(${-compareCanvas.scrollTop}px)`;
    }, { passive: true });
  }
  
  function closeMobileGeneNeighborhoodViewer(options = {}) {
    const viewer = state.mobileGeneNeighborhoodViewer;
    if (!viewer?.open) return;
    const shouldGoBack = !options.fromHistory && !options.replaceHistory && viewer.historyPushed && window.history.state?.mobileGeneNeighborhoodViewer;
    viewer.open = false;
    viewer.settingsOpen = false;
    viewer.historyPushed = false;
    renderMobileGeneNeighborhoodViewer();
    renderMobileGeneNeighborhoodTaskCenter();
    if (shouldGoBack) {
      window.history.back();
    } else if (options.replaceHistory && window.history.state?.mobileGeneNeighborhoodViewer) {
      window.history.replaceState(null, "", window.location.href);
    }
  }
  
  function renderMobileAnalysisDrawer(mode = "", payload = null) {
    state.mobileAnalysisDrawer = { mode, payload };
    return "";
  }
  
  function rememberMobileAnalysisScroll() {
    if (!isMobileViewport()) return;
    state.mobileAnalysisScrollTop = Number(mobileDatabaseScrollContainer()?.scrollTop || 0);
  }
  
  function restoreMobileAnalysisScrollIfNeeded() {
    if (!state.mobileAnalysisRestoreScroll || !isMobileViewport()) return;
    state.mobileAnalysisRestoreScroll = false;
    const scrollTop = Math.max(0, Number(state.mobileAnalysisScrollTop || 0));
    window.setTimeout(() => {
      const scroller = mobileDatabaseScrollContainer();
      if (scroller) scroller.scrollTop = scrollTop;
    }, 0);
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
    clearTreePrecheckMessage();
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
    state.treeParameterTemplates = loadTreeParameterTemplates();
    renderTreeTemplateControls();
    openModal($("#database-tree-modal"));
  }
  
  function treeFilteredSelectionSummary() {
    const filters = tableActiveFilters().map((item) => item.label);
    return filters.length ? filters.join("；") : "全部当前可见样本；后端会自动排除没有 final fasta 的样本。";
  }
  
  function resetTreeParameters() {
    clearTreePrecheckMessage();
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
    renderTreeTemplateControls();
  }
  
  function loadTreeParameterTemplates() {
    try {
      const parsed = JSON.parse(localStorage.getItem(DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY) || "[]");
      return normalizeTreeParameterTemplates(parsed);
    } catch (error) {
      return [];
    }
  }
  
  function persistTreeParameterTemplates() {
    state.treeParameterTemplates = normalizeTreeParameterTemplates(state.treeParameterTemplates);
    try {
      localStorage.setItem(DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, JSON.stringify(state.treeParameterTemplates));
    } catch (error) {
      showToast("参数模板保存失败：浏览器存储不可用");
    }
    renderTreeTemplateControls();
  }
  
  function normalizeTreeParameterTemplates(items) {
    const seen = new Set();
    return (Array.isArray(items) ? items : [])
      .map((item) => {
        const id = String(item?.id || "").trim();
        const name = String(item?.name || "").trim();
        if (!id || !name || seen.has(id)) return null;
        seen.add(id);
        return {
          id,
          name,
          updatedAt: item.updatedAt || item.createdAt || new Date().toISOString(),
          config: normalizeTreeTemplateConfig(item.config || item),
        };
      })
      .filter(Boolean)
      .sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
      .slice(0, 30);
  }
  
  function normalizeTreeTemplateConfig(config = {}) {
    const treeDataMode = config.treeDataMode === "whole_genome" ? "whole_genome" : "locus";
    const treeMethod = config.treeMethod === "mst" ? "mst" : "ml";
    return {
      treeDataMode,
      treeMethod,
      locus: String(config.locus || "abcZ").trim() || "abcZ",
      label: String(config.label || "").trim(),
      note: String(config.note || "").trim(),
      model: String(config.model || "GTR+G").trim() || "GTR+G",
      bootstrap: String(config.bootstrap ?? "0"),
      threads: String(config.threads || "AUTO"),
      seed: String(config.seed || "").trim(),
      mstDistanceSource: String(config.mstDistanceSource || "snp_distance_matrix"),
      mstAlgorithm: String(config.mstAlgorithm || "MSTreeV2"),
      mstThreads: String(config.mstThreads || config.threads || "AUTO"),
      mstSeed: String(config.mstSeed || config.seed || "").trim(),
      annotationFields: normalizeTreeAnnotationFields(config.annotationFields || defaultTreeAnnotationFields(), { allowEmpty: true }),
    };
  }
  
  function currentTreeTemplateConfig() {
    const selection = currentTreeSelection();
    return normalizeTreeTemplateConfig({
      treeDataMode: selection.treeDataMode,
      treeMethod: selection.treeMethod,
      locus: selection.locus,
      label: value("database_tree_label"),
      note: value("database_tree_note"),
      model: value("database_tree_model") || "GTR+G",
      bootstrap: value("database_tree_bootstrap") || "0",
      threads: value("database_tree_threads") || "AUTO",
      seed: value("database_tree_seed"),
      mstDistanceSource: value("database_tree_mst_distance") || "snp_distance_matrix",
      mstAlgorithm: value("database_tree_mst_algorithm") || "MSTreeV2",
      mstThreads: value("database_tree_mst_threads") || "AUTO",
      mstSeed: value("database_tree_mst_seed"),
      annotationFields: state.treeAnnotationFields,
    });
  }
  
  function renderTreeTemplateControls() {
    const picker = $("#database_tree_template_picker");
    const applyButton = $("#apply-database-tree-template");
    const deleteButton = $("#delete-database-tree-template");
    const templates = state.treeParameterTemplates || [];
    if (picker) {
      const previous = picker.value;
      picker.innerHTML = templates.length
        ? `<option value="">选择参数模板...</option>${templates.map((item) => `<option value="${escapeAttr(item.id)}">${escapeHtml(item.name)} · ${escapeHtml(formatDateTime(item.updatedAt) || "")}</option>`).join("")}`
        : `<option value="">暂无参数模板</option>`;
      picker.value = templates.some((item) => item.id === previous) ? previous : "";
      picker.disabled = !templates.length;
    }
    if (applyButton) applyButton.disabled = !templates.length || !picker?.value;
    if (deleteButton) deleteButton.disabled = !templates.length || !picker?.value;
  }
  
  function syncTreeTemplateNameFromSelection() {
    const picker = $("#database_tree_template_picker");
    const selected = (state.treeParameterTemplates || []).find((item) => item.id === picker?.value);
    setValue("database_tree_template_name", selected?.name || "");
    renderTreeTemplateControls();
  }
  
  function saveTreeParameterTemplate() {
    const config = currentTreeTemplateConfig();
    const requestedName = value("database_tree_template_name");
    const selectedId = $("#database_tree_template_picker")?.value || "";
    const selected = (state.treeParameterTemplates || []).find((item) => item.id === selectedId);
    const name = requestedName || selected?.name || config.label || defaultTreeLabel(config.treeDataMode, config.treeMethod, config.locus);
    const normalizedName = name.trim();
    if (!normalizedName) {
      showToast("请先填写模板名称或树名称");
      return;
    }
    const now = new Date().toISOString();
    const existing = (state.treeParameterTemplates || []).find((item) => item.id === selectedId || item.name === normalizedName);
    const next = {
      id: existing?.id || createTreeTemplateId(),
      name: normalizedName,
      updatedAt: now,
      config,
    };
    state.treeParameterTemplates = [next, ...(state.treeParameterTemplates || []).filter((item) => item.id !== next.id && item.name !== normalizedName)];
    persistTreeParameterTemplates();
    setValue("database_tree_template_name", normalizedName);
    const picker = $("#database_tree_template_picker");
    if (picker) picker.value = next.id;
    renderTreeTemplateControls();
    showToast(existing ? "参数模板已更新" : "参数模板已保存");
  }
  
  function applySelectedTreeParameterTemplate() {
    const templateId = $("#database_tree_template_picker")?.value || "";
    const template = (state.treeParameterTemplates || []).find((item) => item.id === templateId);
    if (!template) {
      showToast("请选择要应用的参数模板");
      return;
    }
    applyTreeTemplateConfig(template.config);
    setValue("database_tree_template_name", template.name);
    showToast(`已应用参数模板：${template.name}`);
  }
  
  async function deleteSelectedTreeParameterTemplate() {
    const templateId = $("#database_tree_template_picker")?.value || "";
    const template = (state.treeParameterTemplates || []).find((item) => item.id === templateId);
    if (!template) {
      showToast("请选择要删除的参数模板");
      return;
    }
    const confirmed = await appConfirm({
      kicker: "参数模板",
      title: "删除构树参数模板",
      message: "只会删除这套保存的构树参数，不会影响当前表单、样本选择或历史构树结果。",
      subtitle: "将删除",
      subject: template.name,
      detail: `最近保存：${formatDateTime(template.updatedAt) || "未知"}`,
      confirmText: "删除模板",
      cancelText: "取消",
      danger: true,
      tone: "danger",
    });
    if (!confirmed) return;
    state.treeParameterTemplates = (state.treeParameterTemplates || []).filter((item) => item.id !== template.id);
    persistTreeParameterTemplates();
    setValue("database_tree_template_name", "");
    showToast("参数模板已删除");
  }
  
  function applyTreeTemplateConfig(config) {
    const normalized = normalizeTreeTemplateConfig(config);
    const dataModeInput = document.querySelector(`input[name="database_tree_data_mode"][value="${normalized.treeDataMode}"]`);
    const methodInput = document.querySelector(`input[name="database_tree_method"][value="${normalized.treeMethod}"]`);
    if (dataModeInput) dataModeInput.checked = true;
    if (methodInput) methodInput.checked = true;
    setValue("database_tree_locus", normalized.locus);
    setValue("database_tree_label", normalized.label || defaultTreeLabel(normalized.treeDataMode, normalized.treeMethod, normalized.locus));
    setValue("database_tree_note", normalized.note);
    setValue("database_tree_model", normalized.model);
    setValue("database_tree_bootstrap", normalized.bootstrap);
    setValue("database_tree_threads", normalized.threads);
    setValue("database_tree_seed", normalized.seed);
    setValue("database_tree_mst_distance", normalized.mstDistanceSource);
    setValue("database_tree_mst_algorithm", normalized.mstAlgorithm);
    setValue("database_tree_mst_threads", normalized.mstThreads);
    setValue("database_tree_mst_seed", normalized.mstSeed);
    state.treeAnnotationFields = normalizeTreeAnnotationFields(normalized.annotationFields, { allowEmpty: true });
    renderTreeLocusSuggestions();
    renderTreeAnnotationControls();
    updateTreeModeUI();
    renderTreeTemplateControls();
  }
  
  function createTreeTemplateId() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    return `tree-template-${Date.now()}-${Math.random().toString(16).slice(2)}`;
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
  
  function clearTreePrecheckMessage() {
    const target = $("#database-tree-precheck");
    if (!target) return;
    target.className = "database-tree-precheck hidden";
    target.innerHTML = "";
  }
  
  function renderTreePrecheckMessage({ title, message, examples = [], tone = "error" } = {}) {
    const target = $("#database-tree-precheck");
    if (!target) return;
    const normalizedExamples = (Array.isArray(examples) ? examples : []).filter(Boolean).slice(0, 8);
    target.className = `database-tree-precheck is-${tone || "error"}`;
    target.innerHTML = `
      <div>
        <strong>${escapeHtml(title || "构建前预检未通过")}</strong>
        <span>${escapeHtml(message || "当前参数下可用于建树的样本不足。")}</span>
      </div>
      ${normalizedExamples.length ? `
        <ul>
          ${normalizedExamples.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      ` : ""}
    `;
    target.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  
  async function submitTreeForm(event) {
    event.preventDefault();
    clearTreePrecheckMessage();
    const usesFilteredSelection = Boolean(state.treeBuildUsesFilteredSelection || state.selectedAllMatching);
    const selectedRecords = usesFilteredSelection ? [] : state.records.filter((record) => state.selectedSampleKeys.has(record.sample_key) && record.final_fasta_path);
    const sampleCount = usesFilteredSelection ? Number(state.tableTotal || 0) : selectedRecords.length;
    if (sampleCount < 3) {
      renderTreePrecheckMessage({
        title: "样本数量不足",
        message: "构建进化树至少需要 3 个有 final fasta 的样本，请重新选择样本。",
      });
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
      renderTreePrecheckMessage({
        title: "缺少 Locus 名称",
        message: "按 locus 建树必须填写 locus 名称，例如 abcZ、adk、porA。",
      });
      return;
    }
    const selectionPayload = usesFilteredSelection
      ? buildSampleQueryPayload({ page: 1, selection_scope: "filtered", sample_keys: [] })
      : { sample_keys: selectedRecords.map((record) => record.sample_key), selection_scope: "explicit" };
    const treePayload = {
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
    };
    let treePrecheck = null;
    const submitButton = $("#submit-database-tree");
    const originalSubmitText = submitButton?.textContent || "";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "正在预检...";
    }
    try {
      treePrecheck = await requestJson("/api/database/tree/preview", {
        method: "POST",
        body: treePayload,
      });
    } catch (error) {
      renderTreePrecheckMessage({
        title: "构建前预检失败",
        message: error.message || "无法验证可用于建树的样本，请稍后重试。",
      });
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalSubmitText;
      }
      return;
    }
    if (!treePrecheck?.ok) {
      const skipped = Array.isArray(treePrecheck?.skipped_samples) ? treePrecheck.skipped_samples : [];
      const examples = skipped.slice(0, 8).map((item) => `${item.sample || "-"}：${item.reason || "-"}`);
      renderTreePrecheckMessage({
        title: "构建前预检未通过",
        message: treePrecheck?.reason || "可用于建树的样本少于 3 个。",
        examples,
      });
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalSubmitText;
      }
      return;
    }
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalSubmitText;
    }
    const confirmed = await confirmTreeBuild({
      sampleCount,
      treePrecheck,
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
    clearDatabaseOperationResult();
    if (submitButton) submitButton.disabled = true;
    try {
      const job = await requestJson("/api/database/tree", {
        method: "POST",
        body: treePayload,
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
    const precheck = config.treePrecheck || {};
    const eligibleCount = Number(precheck.eligible_count || 0);
    const skippedCount = Number(precheck.skipped_count || 0);
    const precheckText = precheck.reason
      ? `${precheck.reason}${skippedCount ? `；将排除 ${formatNumber(skippedCount)} 个不可用样本` : ""}`
      : "";
    summary.innerHTML = `
      <dl>
        <div><dt>样本范围</dt><dd>${escapeHtml(config.selectionScopeLabel || "已勾选样本")}</dd></div>
        <div><dt>样本数</dt><dd>${escapeHtml(String(config.sampleCount || 0))} 个</dd></div>
        ${precheckText ? `<div><dt>预检结果</dt><dd>${escapeHtml(`可用于建树 ${formatNumber(eligibleCount)} 个；${precheckText}`)}</dd></div>` : ""}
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
    if (isMobileViewport() && tone !== "loading") {
      target.hidden = true;
      target.innerHTML = "";
      renderMobileGeneNeighborhoodTaskCenter();
      return;
    }
    target.hidden = false;
    target.innerHTML = `
      <div class="gene-neighborhood-status is-${escapeAttr(tone)}">
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(message)}</p>
      </div>
    `;
    renderMobileGeneNeighborhoodTaskCenter();
  }
  
  function renderGeneNeighborhood(result, options = {}) {
    const target = $("#database-gene-neighborhood-result");
    if (!target) return;
    target.hidden = false;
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
          <span>${escapeHtml(okRows.length)} / ${escapeHtml(result.rows?.length || 0)} 个样本可绘制 · ±${humanReadableBp(result.flank_bp)} · 相邻样本所有 CDS 两两比对，连接带显示 BLAST identity ≥ ${formatBlastIdentity(geneNeighborhoodIdentityThreshold(result))}</span>
        </div>
        ${renderGeneNeighborhoodRowActionBar(okRows)}
        ${renderGeneNeighborhoodFocusControls()}
        <div class="gene-neighborhood-canvas">${svg}</div>
        ${failedRows.length ? `<div class="database-empty-state compact">${escapeHtml(failedRows.map((row) => `${row.sample_name}: ${row.message}`).join("；"))}</div>` : ""}
        ${renderGeneClusterLegend(products, colorMap)}
      `;
      const canvas = target.querySelector(".gene-neighborhood-canvas");
      if (canvas && options.resetCanvasScroll !== false) canvas.scrollLeft = 0;
      bindGeneNeighborhoodRowActions(target);
      bindGeneNeighborhoodTooltip(target);
      renderMobileGeneNeighborhoodTaskCenter();
    } catch (error) {
      renderGeneNeighborhoodMessage("基因邻域渲染失败", error.message || "图形渲染异常。", "error");
    }
  }
  
  function rerenderGeneNeighborhoodInPlace() {
    if (!state.geneNeighborhood) return;
    if (isMobileViewport() && state.mobileGeneNeighborhoodViewer?.open) {
      renderMobileGeneNeighborhoodViewer();
      return;
    }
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
  
  function renderGeneNeighborhoodFocusControls() {
    const style = normalizedGeneNeighborhoodFocusStyle();
    return `
      <div class="gene-neighborhood-focus-controls" aria-label="中心框样式">
        <label class="gene-neighborhood-focus-toggle">
          <input type="checkbox" data-gene-focus-enabled ${style.enabled ? "checked" : ""}>
          <span>显示中心框</span>
        </label>
        <label>
          <span>范围</span>
          <input type="range" min="0" max="5" step="1" value="${escapeAttr(style.range)}" data-gene-focus-range ${style.enabled ? "" : "disabled"}>
          <strong data-gene-focus-range-value>左右 ${escapeHtml(style.range)} 个</strong>
        </label>
        <label>
          <span>粗细</span>
          <input type="range" min="1" max="8" step="1" value="${escapeAttr(style.strokeWidth)}" data-gene-focus-width ${style.enabled ? "" : "disabled"}>
          <strong data-gene-focus-width-value>${escapeHtml(style.strokeWidth)}px</strong>
        </label>
        <label>
          <span>颜色</span>
          <input type="color" value="${escapeAttr(style.color)}" data-gene-focus-color ${style.enabled ? "" : "disabled"}>
        </label>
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
    container.querySelector(".gene-neighborhood-focus-controls")?.addEventListener("input", (event) => {
      updateGeneNeighborhoodFocusStyle(event.target, { preview: true });
    });
    container.querySelector(".gene-neighborhood-focus-controls")?.addEventListener("change", (event) => {
      updateGeneNeighborhoodFocusStyle(event.target, { preview: false });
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
      createdBy: state.currentUser?.username || "",
      ownerGroup: state.currentUser?.group_name || "",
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
    renderGeneNeighborhoodChrome();
    renderMobileGeneNeighborhoodTaskCenter();
    const target = $("#database-gene-neighborhood-history-list");
    if (!target) return;
    if (isMobileViewport()) {
      const resultTarget = $("#database-gene-neighborhood-result");
      const hasCurrentGraph = Boolean(state.geneNeighborhood?.rows?.some((row) => row.status === "ok" && row.genes?.length));
      if (resultTarget && !hasCurrentGraph) {
        resultTarget.hidden = true;
        resultTarget.innerHTML = "";
      }
      target.hidden = true;
      target.innerHTML = "";
      renderMobileGeneNeighborhoodTaskCenter();
      return;
    }
    target.hidden = false;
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
      const canRemoveLocalRun = isGlobalAdmin() || isGroupAdmin();
      const actions = [
        run.status === "completed" ? `<button class="primary" type="button" data-gene-run-open="${escapeAttr(run.id)}">打开</button>` : "",
        canRemoveLocalRun ? `<button class="danger" type="button" data-gene-run-delete="${escapeAttr(run.id)}">本机移除</button>` : "",
      ].filter(Boolean).join("");
      const sampleCount = (run.sampleNames || []).length;
      const displayTitle = run.title || defaultGeneNeighborhoodTitle(run.centerGene);
      const ownerText = [run.createdBy ? `创建者 ${run.createdBy}` : "", run.ownerGroup].filter(Boolean).join(" · ");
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
            ${ownerText ? `<span class="database-tree-history-params">${escapeHtml(ownerText)}</span>` : ""}
            ${parameterText ? `<span class="database-tree-history-params">${escapeHtml(parameterText)}</span>` : ""}
            ${run.message ? `<p>${escapeHtml(run.message)}</p>` : ""}
          </div>
          <div class="database-tree-history-actions">${actions}</div>
        </article>
      `;
    }).join("");
    renderMobileGeneNeighborhoodTaskCenter();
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
      title: "移除基因邻域结果",
      message: "此操作只删除本机保存的结果记录。",
      subject: label,
      detail: "原始样本与当前数据库不会受影响。",
      confirmText: "从本机移除",
    }))) return;
    state.geneNeighborhoodRuns = state.geneNeighborhoodRuns.filter((item) => item.id !== runId);
    if (state.mobileGeneNeighborhoodViewer?.runId === runId) {
      closeMobileGeneNeighborhoodViewer({ replaceHistory: true });
      state.mobileGeneNeighborhoodViewer.runId = "";
    }
    if (state.geneNeighborhood === run?.result) {
      state.geneNeighborhood = null;
      renderGeneNeighborhoodMessage("已删除当前基因邻域结果", "可从样本列表重新生成。", "loading");
      toggleGeneNeighborhoodExport(false);
    }
    saveGeneNeighborhoodRuns();
    renderGeneNeighborhoodRuns();
    showToast("基因邻域结果已从本机移除");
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
  
  function buildGeneNeighborhoodSvg(rows, result, colorMap, options = {}) {
    const longestSampleName = rows.reduce((max, row) => Math.max(max, String(row.sample_name || "").length), 0);
    const sampleLabelWidth = Number.isFinite(Number(options.sampleLabelWidth))
      ? Number(options.sampleLabelWidth)
      : Math.min(320, Math.max(212, 28 + longestSampleName * 7.8));
    const left = sampleLabelWidth + 20;
    const right = 24;
    const top = options.hideTitle ? 36 : 56;
    const rowGap = options.compact ? 58 : 64;
    const minTrackWidth = Math.max(320, Number(options.minTrackWidth) || 760);
    const maxTrackWidth = Math.max(minTrackWidth, Number(options.maxTrackWidth) || 960);
    const trackWidth = Math.max(minTrackWidth, Math.min(maxTrackWidth, Math.max(1, Number(options.availableWidth) || 1120) - left - right));
    const width = left + trackWidth + right;
    const plotInset = 10;
    const plotLeft = left + plotInset;
    const plotWidth = trackWidth - plotInset * 2;
    const arrowHeight = 18;
    const height = top + rows.length * rowGap + 34;
    const centerGene = String(result.center_gene || "").toLowerCase();
    const domainPadding = geneNeighborhoodDomainPadding(rows);
    const focusStyle = normalizedGeneNeighborhoodFocusStyle();
    const parts = [`<svg id="gene-neighborhood-svg" class="gene-neighborhood-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="基因邻域图">`];
    if (!options.hideTitle) {
      parts.push(`<text class="gene-cluster-title" x="${plotLeft + plotWidth / 2}" y="28" text-anchor="middle">${escapeHtml(geneNeighborhoodDisplayTitle(result))}</text>`);
    }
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
        const isCenter = isGeneNeighborhoodCenterGene(gene, row, centerGene);
        const color = colorMap.get(gene.product || "hypothetical protein") || "#dbe4ef";
        const nativeDirection = gene.strand === "-" ? "left" : "right";
        const direction = flipped ? (nativeDirection === "left" ? "right" : "left") : nativeDirection;
        parts.push(arrowPath(x1, y - arrowHeight / 2, w, arrowHeight, direction, color, isCenter, gene, row.sample_name, flipped));
      });
      if (focusStyle.enabled) {
        const bounds = geneNeighborhoodFocusBounds(layout, row, centerGene, focusStyle.range);
        if (bounds) {
          parts.push(`<rect class="gene-cluster-focus" x="${bounds.x1}" y="${y - 26}" width="${Math.max(12, bounds.x2 - bounds.x1)}" height="52" style="stroke:${escapeAttr(focusStyle.color)};stroke-width:${escapeAttr(focusStyle.strokeWidth)}"></rect>`);
        }
      }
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
  
  function isGeneNeighborhoodCenterGene(gene, row, centerGene) {
    return [gene?.gene, gene?.label, gene?.locus_tag].some((item) => String(item || "").toLowerCase() === centerGene)
      || (Number(gene?.start) === Number(row?.center_start) && Number(gene?.end) === Number(row?.center_end));
  }
  
  function geneNeighborhoodFocusBounds(layout, row, centerGene, range) {
    const centerIndex = layout.genes.findIndex((item) => isGeneNeighborhoodCenterGene(item.gene, row, centerGene));
    if (centerIndex < 0) return null;
    const flank = clampNumber(range, 0, 5, 0);
    const startIndex = Math.max(0, centerIndex - flank);
    const endIndex = Math.min(layout.genes.length - 1, centerIndex + flank);
    const selected = layout.genes.slice(startIndex, endIndex + 1);
    if (!selected.length) return null;
    const x1 = Math.min(...selected.map((item) => item.x1)) - 6;
    const x2 = Math.max(...selected.map((item) => item.x2)) + 6;
    return { x1, x2 };
  }
  
  function normalizedGeneNeighborhoodFocusStyle() {
    const source = state.geneNeighborhoodFocusStyle || {};
    const color = /^#[0-9a-f]{6}$/i.test(String(source.color || "")) ? source.color : "#16325c";
    return {
      enabled: source.enabled !== false,
      range: clampNumber(source.range, 0, 5, 0),
      strokeWidth: clampNumber(source.strokeWidth, 1, 8, 3),
      color,
    };
  }
  
  function updateGeneNeighborhoodFocusStyle(target, options = {}) {
    if (!target) return;
    const current = normalizedGeneNeighborhoodFocusStyle();
    let needsRerender = false;
    let needsStylePreview = false;
    if (target.matches("[data-gene-focus-enabled]")) {
      current.enabled = Boolean(target.checked);
      needsRerender = true;
    } else if (target.matches("[data-gene-focus-range]")) {
      current.range = clampNumber(target.value, 0, 5, current.range);
      updateGeneNeighborhoodFocusReadouts(current);
      needsRerender = true;
    } else if (target.matches("[data-gene-focus-width]")) {
      current.strokeWidth = clampNumber(target.value, 1, 8, current.strokeWidth);
      updateGeneNeighborhoodFocusReadouts(current);
      needsStylePreview = true;
    } else if (target.matches("[data-gene-focus-color]")) {
      current.color = /^#[0-9a-f]{6}$/i.test(String(target.value || "")) ? target.value : current.color;
      needsStylePreview = true;
    } else {
      return;
    }
    state.geneNeighborhoodFocusStyle = current;
    applyGeneNeighborhoodFocusStroke(current);
    if (needsRerender) {
      scheduleGeneNeighborhoodFocusRerender(options.preview ? 140 : 0);
    } else if (needsStylePreview) {
      updateGeneNeighborhoodFocusReadouts(current);
    }
  }
  
  function applyGeneNeighborhoodFocusStroke(style = normalizedGeneNeighborhoodFocusStyle()) {
    document.querySelectorAll(".gene-cluster-focus").forEach((rect) => {
      rect.style.stroke = style.color;
      rect.style.strokeWidth = String(style.strokeWidth);
    });
  }
  
  function updateGeneNeighborhoodFocusReadouts(style = normalizedGeneNeighborhoodFocusStyle()) {
    const rangeValue = document.querySelector("[data-gene-focus-range-value]");
    if (rangeValue) rangeValue.textContent = `左右 ${style.range} 个`;
    const widthValue = document.querySelector("[data-gene-focus-width-value]");
    if (widthValue) widthValue.textContent = `${style.strokeWidth}px`;
  }
  
  function scheduleGeneNeighborhoodFocusRerender(delay = 0) {
    if (state.geneNeighborhoodFocusRenderTimer) {
      clearTimeout(state.geneNeighborhoodFocusRenderTimer);
    }
    state.geneNeighborhoodFocusRenderTimer = setTimeout(() => {
      state.geneNeighborhoodFocusRenderTimer = null;
      rerenderGeneNeighborhoodInPlace();
    }, delay);
  }
  
  function clampNumber(value, min, max, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, number));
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
      upper.genes.forEach((topItem) => {
        const topMid = (topItem.x1 + topItem.x2) / 2;
        const supportedMatches = lower.genes
          .map((bottomItem) => ({
            item: bottomItem,
            evidence: geneNeighborhoodBlastEvidence(topItem, bottomItem, upper.row, lower.row, explicitLinks),
          }))
          .filter(({ evidence }) => evidence && evidence.identity >= identityThreshold);
        if (!supportedMatches.length) return;
        const { item: bottomItem, evidence } = supportedMatches
          .sort((a, b) => Math.abs(((a.item.x1 + a.item.x2) / 2) - topMid) - Math.abs(((b.item.x1 + b.item.x2) / 2) - topMid))[0];
        const topProduct = String(topItem.gene.product || "").trim();
        const bottomProduct = String(bottomItem.gene.product || "").trim();
        const label = geneNeighborhoodLinkLabel(topProduct, bottomProduct);
        const color = colorMap.get(topProduct) || colorMap.get(bottomProduct) || "#64748b";
        parts.push(`<polygon class="gene-cluster-link" points="${topItem.x1},${upper.y + 11} ${topItem.x2},${upper.y + 11} ${bottomItem.x2},${lower.y - 11} ${bottomItem.x1},${lower.y - 11}" fill="${escapeAttr(color)}"><title>${escapeHtml(`${label} · BLAST identity ${formatBlastIdentity(evidence.identity)}`)}</title></polygon>`);
      });
    }
    return parts.join("");
  }
  
  function geneNeighborhoodLinkLabel(topProduct, bottomProduct) {
    const top = String(topProduct || "").trim() || "未注释产物";
    const bottom = String(bottomProduct || "").trim() || "未注释产物";
    return top.toLowerCase() === bottom.toLowerCase() ? top : `${top} ↔ ${bottom}`;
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
    const geneText = String(gene || "").trim();
    const productText = String(product || "").trim();
    const values = geneText ? [geneText] : [productText];
    return values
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
    const identifiers = [gene?.id, gene?.locus_tag, gene?.gene, gene?.label]
      .map((item) => String(item || "").trim().toLowerCase())
      .filter(Boolean);
    const values = identifiers.length ? identifiers : [String(gene?.product || "").trim().toLowerCase()].filter(Boolean);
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
    const svg = geneNeighborhoodExportSourceSvg();
    if (!svg) return;
    const clone = buildGeneNeighborhoodExportSvg(svg);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
    const focusStyle = normalizedGeneNeighborhoodFocusStyle();
    style.textContent = `.gene-cluster-title{font:700 24px serif;fill:#111827}.gene-cluster-sample{font:700 12px sans-serif;fill:#17233a}.gene-cluster-sample.is-active{fill:#355c94}.gene-cluster-flip-label{font:800 10px sans-serif;fill:#355c94}.gene-cluster-baseline{stroke:#334155;stroke-width:1}.gene-cluster-link{opacity:.18;stroke:rgba(23,35,58,.26);stroke-width:.6}.gene-arrow{stroke:#17233a;stroke-width:.7}.gene-arrow.is-center{stroke:#0f2f5f;stroke-width:2}.gene-cluster-focus{fill:rgba(64,93,132,.05);stroke:${focusStyle.color};stroke-width:${focusStyle.strokeWidth};stroke-dasharray:8 7}.gene-export-legend-title{font:800 14px sans-serif;fill:#17233a}.gene-export-legend-note{font:700 11px sans-serif;fill:#64748b}.gene-export-legend-label{font:700 11px sans-serif;fill:#334155}`;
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
  
  function geneNeighborhoodExportSourceSvg() {
    if (!isMobileViewport() || !state.mobileGeneNeighborhoodViewer?.open || !state.geneNeighborhood) {
      return $("#gene-neighborhood-svg");
    }
    const rows = mobileGeneNeighborhoodRows();
    if (!rows.length) return null;
    const products = uniqueGeneProducts(rows);
    const colorMap = new Map(products.map((product, index) => [product, GENE_CLUSTER_PALETTE[index % GENE_CLUSTER_PALETTE.length]]));
    const markup = buildGeneNeighborhoodSvg(rows, state.geneNeighborhood, colorMap, { availableWidth: 1120 });
    return new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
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
      if (!job) {
        if (isTreeJobActive(state.treeJob)) state.treeJob = null;
        renderTreeOverviewFromState();
        return;
      }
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
    if (isMobileViewport()) {
      target.hidden = true;
      target.classList.add("hidden");
      target.innerHTML = "";
      renderMobilePhylogenyTaskCenter();
      return;
    }
    target.hidden = false;
    target.classList.remove("hidden");
    if (!job) {
      target.classList.add("hidden");
      target.innerHTML = "";
      renderMobilePhylogenyTaskCenter();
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
      renderMobilePhylogenyTaskCenter();
      return;
    }
    if (job.status === "cancelled") {
      target.className = "database-tree-job-list";
      target.innerHTML = renderTreeJobCard("cancelled", `${comboLabel}已停止`, job.message || "任务已停止，没有生成结果。", job, []);
      renderMobilePhylogenyTaskCenter();
      return;
    }
    if (job.status === "failed") {
      target.className = "database-tree-job-list";
      target.innerHTML = renderTreeJobCard("failed", `${comboLabel}构建失败`, job.error || job.message || "请检查样本、locus、IQ-TREE 或 GrapeTree 参数。", job, []);
      renderMobilePhylogenyTaskCenter();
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
    renderMobilePhylogenyTaskCenter();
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
    const canManage = canManageTreeItem(job);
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
        ${status === "running" && job?.job_id && canManage ? `<div class="database-tree-history-actions"><button class="danger" type="button" data-tree-job-cancel="${escapeAttr(job.job_id)}"${job.status === "cancelling" ? " disabled" : ""}>${job.status === "cancelling" ? "停止中" : "停止任务"}</button></div>` : ""}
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
  
  function restoreCachedTreeRuns() {
    if (state.treeRunsLoaded) return;
    try {
      const cached = JSON.parse(sessionStorage.getItem(currentTreeRunsCacheKey()) || "null");
      if (Array.isArray(cached?.items)) {
        state.treeRuns = cached.items;
        state.treeRunsLoaded = true;
        renderTreeOverviewFromState();
        renderTreeRuns();
      }
    } catch {}
  }
  
  function cacheTreeRuns(items) {
    try {
      sessionStorage.setItem(currentTreeRunsCacheKey(), JSON.stringify({ items, cached_at: new Date().toISOString() }));
    } catch {}
  }
  
  function latestTreeRunAsJob() {
    const item = (state.treeRuns || [])[0];
    if (!item) return null;
    const treeDataMode = item.tree_data_mode || item.mode || item.parameters?.tree_data_mode || item.parameters?.mode || "whole_genome";
    const treeMethod = item.tree_method || item.parameters?.tree_method || (item.method === "minimum_spanning_tree" ? "mst" : "ml");
    const parameters = {
      ...(item.parameters || {}),
      tree_data_mode: treeDataMode,
      mode: treeDataMode,
      tree_method: treeMethod,
      locus: item.locus || item.parameters?.locus || item.parameters?.locus_name || "",
      locus_name: item.locus || item.parameters?.locus_name || item.parameters?.locus || "",
      label: item.label || item.parameters?.label || "",
      note: item.note || item.parameters?.note || "",
    };
    return {
      job_id: item.tree_id || "",
      status: "completed",
      stage: "completed",
      progress: 100,
      message: `${treeCombinationLabel(treeDataMode, treeMethod)}已生成`,
      sample_count: item.sample_count || 0,
      created_by: item.created_by || "",
      owner_group: item.owner_group || "",
      can_manage: canManageTreeItem(item),
      can_delete: canManageTreeItem(item),
      parameters,
      result: {
        ...item,
        tree_data_mode: treeDataMode,
        mode: treeDataMode,
        tree_method: treeMethod,
        parameters,
        sample_count: item.sample_count || 0,
      },
    };
  }
  
  function renderTreeOverviewFromState() {
    renderTreeJobProgress(state.treeJob || latestTreeRunAsJob());
  }
  
  function renderTreeRuns(message = "") {
    const target = $("#database-tree-history-list");
    if (!target) return;
    if (isMobileViewport()) {
      target.hidden = true;
      target.innerHTML = "";
      renderMobilePhylogenyTaskCenter();
      return;
    }
    target.hidden = false;
    const items = state.treeRuns || [];
    const filteredItems = filterTreeRuns(items);
    target.innerHTML = filteredItems.length
      ? filteredItems.map(renderTreeRunCard).join("")
      : `<div class="database-tree-history-empty">${escapeHtml(items.length ? "没有匹配的进化树结果。" : (message || "还没有历史树结果。"))}</div>`;
    renderMobilePhylogenyTaskCenter();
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
    renderTreeOverviewFromState();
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
      renderTreeOverviewFromState();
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
    const ownerText = [item.created_by ? `创建者 ${item.created_by}` : "", item.owner_group].filter(Boolean).join(" · ");
    const canManage = canManageTreeItem(item);
    return `
      <article class="database-tree-history-card">
        <div>
          <strong>${escapeHtml(title)}</strong>
          <span>${escapeHtml([fallbackTitle, `${item.sample_count || 0} 个样本`, formatTreeRunTime(item.created_at)].filter(Boolean).join(" · "))}</span>
          ${ownerText ? `<span class="database-tree-history-params">${escapeHtml(ownerText)}</span>` : ""}
          ${parameterText ? `<span class="database-tree-history-params">${escapeHtml(parameterText)}</span>` : ""}
          ${item.note ? `<p>${escapeHtml(item.note)}</p>` : ""}
        </div>
        <div class="database-tree-history-actions">
          <a class="primary" href="${escapeAttr(item.grapetree_url)}" data-tree-run-open="${escapeAttr(item.tree_id)}">打开</a>
          <a href="${escapeAttr(item.newick_url)}" target="_blank" rel="noopener">Newick</a>
          <a href="${escapeAttr(item.metadata_url)}" target="_blank" rel="noopener">元数据</a>
          ${canManage ? `<button class="danger" type="button" data-tree-run-delete="${escapeAttr(item.tree_id)}">删除</button>` : ""}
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
    if (state.treeJob?.job_id === treeId) state.treeJob = null;
    renderTreeOverviewFromState();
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
    clearTreePrecheckMessage();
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

  Object.assign(runtime, {
    renderAnalysisResultsWorkspace,
    ensureAnalysisResultsList,
    renderMobileAnalysisHub,
    renderMobileAnalysisResultCards,
    renderMobileAnalysisResultCard,
    bindMobileAnalysisWorkspace,
    ensureMobileTaskCenter,
    treeMobileStatusText,
    geneNeighborhoodMobileRunText,
    renderMobilePhylogenyTaskCenter,
    renderMobileTreeRunCard,
    bindMobilePhylogenyTaskCenter,
    renderMobileGeneNeighborhoodTaskCenter,
    renderMobileGeneRunCard,
    bindMobileGeneNeighborhoodTaskCenter,
    openGeneNeighborhoodRun,
    ensureMobileGeneNeighborhoodViewer,
    mobileGeneNeighborhoodRows,
    renderMobileGeneNeighborhoodViewer,
    renderMobileGeneNeighborhoodViewerControls,
    renderMobileGeneNeighborhoodSampleView,
    renderMobileGeneNeighborhoodCompareView,
    mobileGeneNeighborhoodLegend,
    bindMobileGeneNeighborhoodViewer,
    closeMobileGeneNeighborhoodViewer,
    renderMobileAnalysisDrawer,
    rememberMobileAnalysisScroll,
    restoreMobileAnalysisScrollIfNeeded,
    openTreeModalForSelection,
    treeFilteredSelectionSummary,
    resetTreeParameters,
    loadTreeParameterTemplates,
    persistTreeParameterTemplates,
    normalizeTreeParameterTemplates,
    normalizeTreeTemplateConfig,
    currentTreeTemplateConfig,
    renderTreeTemplateControls,
    syncTreeTemplateNameFromSelection,
    saveTreeParameterTemplate,
    applySelectedTreeParameterTemplate,
    deleteSelectedTreeParameterTemplate,
    applyTreeTemplateConfig,
    createTreeTemplateId,
    defaultTreeAnnotationFields,
    treeAnnotationCatalog,
    treeGeneAnnotationFields,
    treeAnnotationSourceRecords,
    treeRecordGenes,
    pubmlstAlleleSummaryGenes,
    normalizeTreeAnnotationFields,
    renderTreeAnnotationControls,
    handleTreeAnnotationPickerChange,
    handleTreeAnnotationListClick,
    currentTreeSelection,
    defaultTreeLabel,
    safeTreeNamePart,
    treeCombinationLabel,
    clearTreePrecheckMessage,
    renderTreePrecheckMessage,
    submitTreeForm,
    confirmTreeBuild,
    resolveTreeBuildConfirmation,
    mstDistanceSourceLabel,
    openGeneNeighborhoodModalForSelection,
    loadGeneNeighborhoodGeneOptions,
    submitGeneNeighborhoodForm,
    renderGeneNeighborhoodMessage,
    renderGeneNeighborhood,
    rerenderGeneNeighborhoodInPlace,
    geneNeighborhoodFlipKey,
    geneNeighborhoodRowKey,
    syncGeneNeighborhoodFlipState,
    geneNeighborhoodRowDisplayName,
    renderGeneNeighborhoodRowActionBar,
    renderGeneNeighborhoodFocusControls,
    bindGeneNeighborhoodRowActions,
    applyGeneNeighborhoodRowAlias,
    createGeneNeighborhoodRun,
    upsertGeneNeighborhoodRun,
    renderGeneNeighborhoodRuns,
    filterGeneNeighborhoodRuns,
    deleteGeneNeighborhoodRun,
    geneNeighborhoodSortLabel,
    applyDefaultGeneNeighborhoodCenter,
    loadGeneNeighborhoodRuns,
    saveGeneNeighborhoodRuns,
    defaultGeneNeighborhoodTitle,
    geneNeighborhoodDisplayTitle,
    syncGeneNeighborhoodTitleFromCenter,
    sortedGeneNeighborhoodRows,
    buildGeneNeighborhoodSvg,
    isGeneNeighborhoodCenterGene,
    geneNeighborhoodFocusBounds,
    normalizedGeneNeighborhoodFocusStyle,
    updateGeneNeighborhoodFocusStyle,
    applyGeneNeighborhoodFocusStroke,
    updateGeneNeighborhoodFocusReadouts,
    scheduleGeneNeighborhoodFocusRerender,
    clampNumber,
    geneNeighborhoodDomainPadding,
    renderGeneNeighborhoodLinks,
    geneNeighborhoodLinkLabel,
    geneNeighborhoodExplicitBlastLinkMap,
    geneNeighborhoodExplicitLinkKeys,
    geneNeighborhoodBlastEvidence,
    geneNeighborhoodExplicitEvidence,
    geneNeighborhoodGeneLinkKeys,
    geneNeighborhoodHitEvidence,
    geneNeighborhoodBestHitForGene,
    parseNumericPercent,
    formatBlastIdentity,
    geneNeighborhoodIdentityThreshold,
    arrowPath,
    bindGeneNeighborhoodTooltip,
    ensureGeneNeighborhoodTooltip,
    showGeneNeighborhoodTooltip,
    moveGeneNeighborhoodTooltip,
    uniqueGeneProducts,
    isGenericGeneProduct,
    renderGeneClusterLegend,
    renderGeneNeighborhoodSuggestions,
    geneNeighborhoodOptions,
    filterGeneNeighborhoodOptions,
    toggleGeneNeighborhoodExport,
    exportGeneNeighborhood,
    geneNeighborhoodExportSourceSvg,
    buildGeneNeighborhoodExportSvg,
    geneNeighborhoodExportLegend,
    svgTextNode,
    truncateMiddle,
    truncateText,
    startTreeJobPolling,
    stopTreeJobPolling,
    pollTreeJob,
    isTreeJobActive,
    loadActiveTreeJob,
    cancelTreeJob,
    renderTreeJobProgress,
    renderTreeJobCard,
    stageLabel,
    restoreCachedTreeRuns,
    cacheTreeRuns,
    latestTreeRunAsJob,
    renderTreeOverviewFromState,
    renderTreeRuns,
    filterTreeRuns,
    loadTreeRuns,
    renderTreeRunCard,
    deleteTreeRun,
    formatTreeRunTime,
    updateTreeModeUI,
    renderTreeLocusSuggestions,
    treeLocusOptions,
    recommendedTreeLoci,
    filterTreeLoci,
  });
}

export function linkFeaturesAnalysisVisualization(runtime) {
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
