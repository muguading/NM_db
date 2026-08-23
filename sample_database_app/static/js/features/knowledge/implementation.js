let state, FALLBACK_NM_TYPING_KNOWLEDGE, FIXED_SPECIES_NAME, FIXED_PATHOGEN_TYPE, FIXED_SAMPLE_TYPE, FIXED_SUSPECTED_SYNDROME, FIXED_METADATA, DATABASE_TABLE_PAGE_SIZE, DATABASE_TABLE_VIRTUAL_MIN_ROWS, DATABASE_TABLE_VIRTUAL_ROW_HEIGHT, DATABASE_TABLE_VIRTUAL_OVERSCAN, DATABASE_FILTER_DEBOUNCE_MS, DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY, DISMISSED_DATABASE_OPERATION_STORAGE_KEY, DISMISSED_TASK_CENTER_STORAGE_KEY, DATABASE_ADVANCED_FILTER_FIELDS, DATABASE_ADVANCED_FILTER_OPS, $, $$, isMobileViewport, NAV_SECTIONS, HASH_ALIASES, GENE_CLUSTER_PALETTE, TREE_RUNS_CACHE_KEY, isGlobalAdmin, isGroupAdmin, isAnalystUser, canManageTreeItem, currentRoleLabel, currentTreeRunsCacheKey, clearDatabaseSelection, setText, setupInformationArchitecture, bindChrome, resolveIATarget, activateMainTab, activateIAView, renderIARoleAccess, activateTabFromHash, bindDatabasePanel, activateDatabaseSection, bindModals, bindOpenClose, bindComposedInput, scheduleDatabaseTableLoad, bindForms, bindTypingFilterInput, bindQualityFilterInput, bindAdvancedFilterBuilder, addAdvancedFilterCondition, updateAdvancedFilterCondition, renderAdvancedFilterBuilder, renderAdvancedFilterConditionRow, normalizedAdvancedFilterState, advancedFilterUiState, advancedFilterField, advancedFilterOp, advancedFilterValuePlaceholder, advancedFilterSuggestions, advancedFilterFacetKey, mergeAdvancedFilterSuggestedValue, advancedFilterFields, loadAll, loadUsers, loadTemplates, loadRecords, buildSampleQueryPayload, nextFrame, captureDatabaseScrollSnapshot, restoreDatabaseScrollSnapshot, renderDatabaseLoading, renderStatsLoading, loadGovernance, pubmlstJobDetails, renderUser, renderGovernanceChrome, renderPhylogenyChrome, renderGeneNeighborhoodChrome, updateSessionFromSidebar, renderUserManagement, renderMobileUserAccessDashboard, renderMobileAccessKpi, renderMobileManagedUserCard, renderMobileSelfAccountCard, renderManagedUserCard, setUserManagementFormMode, prepareCreateUserModal, openEditUserModal, openSelfAccountModal, submitManagedUserForm, deleteManagedUser, confirmDeleteManagedUser, filteredRecords, matchesColumnFilters, sortRecords, tableSortValue, compareSortValues, parseComparableNumber, hasFastaAnalysis, fastaAnalysisMetaValue, fastaAnalysisStatusLabel, renderAnalysisResultsWorkspace, ensureAnalysisResultsList, renderMobileAnalysisHub, renderMobileAnalysisResultCards, renderMobileAnalysisResultCard, bindMobileAnalysisWorkspace, ensureMobileTaskCenter, treeMobileStatusText, geneNeighborhoodMobileRunText, renderMobilePhylogenyTaskCenter, renderMobileTreeRunCard, bindMobilePhylogenyTaskCenter, renderMobileGeneNeighborhoodTaskCenter, renderMobileGeneRunCard, bindMobileGeneNeighborhoodTaskCenter, openGeneNeighborhoodRun, ensureMobileGeneNeighborhoodViewer, mobileGeneNeighborhoodRows, renderMobileGeneNeighborhoodViewer, renderMobileGeneNeighborhoodViewerControls, renderMobileGeneNeighborhoodSampleView, renderMobileGeneNeighborhoodCompareView, mobileGeneNeighborhoodLegend, bindMobileGeneNeighborhoodViewer, closeMobileGeneNeighborhoodViewer, renderMobileAnalysisDrawer, rememberMobileAnalysisScroll, restoreMobileAnalysisScrollIfNeeded, renderAnalysisResultCard, shouldVirtualizeDatabaseTable, databaseVirtualWindow, renderDatabaseVirtualBody, renderDatabaseMobileList, mobileSampleActionState, renderDatabaseMobileControlBar, renderDatabaseMobileCard, renderDatabaseMobileSelectionBar, renderDatabaseMobileDrawer, renderDatabaseMobileActionDrawer, renderDatabaseMobileFilterDrawer, renderDatabaseMobileSampleActionDrawer, openDatabaseMobileDrawer, closeDatabaseMobileDrawer, lockDatabaseMobileDrawerScroll, unlockDatabaseMobileDrawerScroll, syncDatabaseMobileDrawerScrollLock, setMobileArchiveFilter, applyMobileQuickFilter, handleMobileBatchAction, applyMobileDatabaseFilters, mobileDatabaseScrollContainer, rememberMobileDatabaseScroll, restoreMobileDatabaseScrollIfNeeded, revealMobileDatabasePanel, renderDatabaseVirtualSpacer, renderRecords, renderCohortViews, saveCurrentCohortView, applySelectedCohortView, deleteSelectedCohortView, cohortViewSuggestedName, cohortViewSummary, loadCohortViews, persistCohortViews, saveCurrentResearchCohort, applySelectedResearchCohort, deleteSelectedResearchCohort, researchCohortSuggestedName, loadResearchCohorts, loadLocalResearchCohorts, migrateLocalResearchCohorts, renderSortableHeader, renderColumnFilterPopover, updateDatabaseClearFiltersButton, renderDatabaseEmptyRow, renderDatabaseLoadingRow, renderDatabaseTableOverlay, bindDatabaseTableRowEvents, bindDatabaseTableVirtualScroll, renderSelectedAllMatchingNotice, renderSelectAllMatchingPrompt, renderDatabasePager, resetDatabaseTableWindow, resetDatabaseTableScroll, renderActiveFilterStrip, tableActiveFilters, clearTableFilter, sortLabel, columnFilterLabel, archiveFilterLabel, renderRecordRow, analyzeSelectedSamples, startBatchAnalysisPreviewPolling, stopBatchAnalysisPreviewPolling, pollBatchAnalysisPreview, batchAnalysisConfirmLabel, batchAnalysisSelectionToken, filteredSelectionToken, renderSelectedResearchWorkbench, selectedResearchSummary, selectedResearchSignal, topCategoricalValues, renderInlineTopTags, formatPercent, renderBatchAnalysisPrecheckProgress, renderBatchAnalysisPreview, groupBatchAnalysisPreviewItems, openBatchCompleteModal, submitBatchCompleteForm, batchCompleteMetadataItems, metadataBatchItem, openBatchDeleteModal, confirmBatchDeleteSamples, exportResearchCohortPackage, pollDatabaseExportJob, researchCohortTable, researchFastaManifest, researchGeneHitsLongTable, researchAmrMutationsLongTable, researchLongBase, researchGroupComparisonTables, researchTopItemsForRecords, researchTopMutationsForRecords, researchCandidateSignal, sampleCollectionYear, researchCohortReadme, researchVariableDictionary, variableSource, variableResearchUse, variableMissingNote, metadataValue, researchHitListValue, researchGeneValue, researchGeneList, researchMutationValue, researchMutationList, stripUiSummarySuffix, splitResearchList, openTreeModalForSelection, treeFilteredSelectionSummary, resetTreeParameters, loadTreeParameterTemplates, persistTreeParameterTemplates, normalizeTreeParameterTemplates, normalizeTreeTemplateConfig, currentTreeTemplateConfig, renderTreeTemplateControls, syncTreeTemplateNameFromSelection, saveTreeParameterTemplate, applySelectedTreeParameterTemplate, deleteSelectedTreeParameterTemplate, applyTreeTemplateConfig, createTreeTemplateId, defaultTreeAnnotationFields, treeAnnotationCatalog, treeGeneAnnotationFields, treeAnnotationSourceRecords, treeRecordGenes, pubmlstAlleleSummaryGenes, normalizeTreeAnnotationFields, renderTreeAnnotationControls, handleTreeAnnotationPickerChange, handleTreeAnnotationListClick, currentTreeSelection, defaultTreeLabel, safeTreeNamePart, treeCombinationLabel, clearTreePrecheckMessage, renderTreePrecheckMessage, submitTreeForm, confirmTreeBuild, resolveTreeBuildConfirmation, mstDistanceSourceLabel, openGeneNeighborhoodModalForSelection, loadGeneNeighborhoodGeneOptions, submitGeneNeighborhoodForm, renderGeneNeighborhoodMessage, renderGeneNeighborhood, rerenderGeneNeighborhoodInPlace, geneNeighborhoodFlipKey, geneNeighborhoodRowKey, syncGeneNeighborhoodFlipState, geneNeighborhoodRowDisplayName, renderGeneNeighborhoodRowActionBar, renderGeneNeighborhoodFocusControls, bindGeneNeighborhoodRowActions, applyGeneNeighborhoodRowAlias, createGeneNeighborhoodRun, upsertGeneNeighborhoodRun, renderGeneNeighborhoodRuns, filterGeneNeighborhoodRuns, deleteGeneNeighborhoodRun, geneNeighborhoodSortLabel, applyDefaultGeneNeighborhoodCenter, loadGeneNeighborhoodRuns, saveGeneNeighborhoodRuns, defaultGeneNeighborhoodTitle, geneNeighborhoodDisplayTitle, syncGeneNeighborhoodTitleFromCenter, sortedGeneNeighborhoodRows, buildGeneNeighborhoodSvg, isGeneNeighborhoodCenterGene, geneNeighborhoodFocusBounds, normalizedGeneNeighborhoodFocusStyle, updateGeneNeighborhoodFocusStyle, applyGeneNeighborhoodFocusStroke, updateGeneNeighborhoodFocusReadouts, scheduleGeneNeighborhoodFocusRerender, clampNumber, geneNeighborhoodDomainPadding, renderGeneNeighborhoodLinks, geneNeighborhoodLinkLabel, geneNeighborhoodExplicitBlastLinkMap, geneNeighborhoodExplicitLinkKeys, geneNeighborhoodBlastEvidence, geneNeighborhoodExplicitEvidence, geneNeighborhoodGeneLinkKeys, geneNeighborhoodHitEvidence, geneNeighborhoodBestHitForGene, parseNumericPercent, formatBlastIdentity, geneNeighborhoodIdentityThreshold, arrowPath, bindGeneNeighborhoodTooltip, ensureGeneNeighborhoodTooltip, showGeneNeighborhoodTooltip, moveGeneNeighborhoodTooltip, uniqueGeneProducts, isGenericGeneProduct, renderGeneClusterLegend, renderGeneNeighborhoodSuggestions, geneNeighborhoodOptions, filterGeneNeighborhoodOptions, toggleGeneNeighborhoodExport, exportGeneNeighborhood, geneNeighborhoodExportSourceSvg, buildGeneNeighborhoodExportSvg, geneNeighborhoodExportLegend, svgTextNode, truncateMiddle, truncateText, startTreeJobPolling, stopTreeJobPolling, pollTreeJob, isTreeJobActive, loadActiveTreeJob, cancelTreeJob, renderTreeJobProgress, renderTreeJobCard, stageLabel, restoreCachedTreeRuns, cacheTreeRuns, latestTreeRunAsJob, renderTreeOverviewFromState, renderTreeRuns, filterTreeRuns, loadTreeRuns, renderTreeRunCard, deleteTreeRun, formatTreeRunTime, updateTreeModeUI, renderTreeLocusSuggestions, treeLocusOptions, recommendedTreeLoci, filterTreeLoci, loadLatestAnalysisJob, startAnalysisJobPolling, stopAnalysisJobPolling, pollAnalysisJob, isAnalysisJobActive, analysisLockedSampleKeys, isSampleAnalysisLocked, renderTaskCenterCard, bindAnalysisJobControlButtons, controlAnalysisJob, updateAnalysisJobInline, renderAnalysisJobProgress, handleRecordAction, renderAnalysisPreviewResult, openDeleteSampleModal, confirmDeleteSample, openSampleAnalysisResult, openSampleAnalysisDetail, closeSampleAnalysisDetail, renderSampleAnalysisResult, scrollMobileSampleResultIntoView, renderMobileTypingDashboard, renderMobileMlstEvidence, renderMobileCgmlstEvidence, renderCgmlstV3Summary, sampleCgmlstStatusLabel, renderSampleMetric, renderSerotypeIssue, renderNmTypingInterpretation, buildClientNmTypingInterpretation, normalizeClientSt, normalizeClientSerogroup, maxClientNmRisk, nmTypingRiskLabel, nmTypingRiskTone, buildClientNmSummary, renderSampleResultInsightCards, renderSampleStatusBadge, sampleResultReadableBp, renderAlleleStrip, renderTypingEvidenceSummary, sampleResultLocusRows, cleanLocusValue, cleanAlleleValue, sampleResultLocusCategory, sampleResultEvidenceLevel, sampleResultCoverageDisplay, renderLocusTypingCards, sampleResultEvidenceTone, renderMiniBars, renderResultTable, renderMobileResultEvidenceList, mobileEvidenceTitleKey, mobileEvidenceSubtitle, mobileEvidenceTone, mobileEvidenceBadge, stripHtml, sampleResultCellHtml, sampleResultFilterText, sampleResultFileRows, sampleResultReadableBytes, handleSampleResultAction, handleSampleResultFilter, exportSampleAnalysisResultJson, exportSampleAnalysisResultTable, sampleAnalysisExportTable, rowsToCsv, openSampleEditor, renderAnalysisMetadata, renderSampleResearchInterpretation, buildSampleResearchInterpretation, sampleResearchReadinessScore, sampleResearchActions, renderSampleEvidenceChain, renderEvidenceMetric, renderEvidenceItem, sampleLogMatches, releaseContainsSample, renderSampleStatic, renderMetadataEditor, renderMetadataInput, collectMetadata, collectLocalImportPayload, renderLocalFastaSelection, inferSampleNameFromFasta, batchFastaFiles, chunkBatchFastaFiles, renderBatchImportProgress, resetBatchImportProgress, renderBatchCompleteProgress, resetBatchCompleteProgress, setBatchImportMode, renderBatchFastaFolderSelection, collectSampleEditPayload, renderStats, renderMobileSurveillanceDashboard, renderMobileSurveillanceKpi, renderMobileSurveillanceInsightCards, renderMobileTopSummaryCard, renderMobileSurveillanceMiniIssueList, renderMobileSurveillanceSectionDrawer, renderTypingStackedCharts, renderGenomeQualityDistributionChart, buildGenomeQualityDistribution, parseQualityNumber, genomeQualityCategory, renderGenomeQualityDistributionSvg, histogramBins, renderQualityTopHistogram, renderQualityRightHistogram, sampleQualityPoints, qualityAxisTicks, renderQualityInlineLegend, formatRatio, formatQualityValue, renderHighRiskCombinationPanel, buildHighRiskCombinationMonitor, renderHighRiskComboItem, buildNmClusterSignals, renderHighRiskClusterSignal, buildServerSummaryAlerts, renderServerTopCard, renderResearchQuestionPanel, buildResearchQuestions, renderCohortQcPanel, renderCohortQcIssueCard, buildCohortQcIssues, duplicateSampleGroups, qcToneRank, focusCohortQcIssue, renderResearchComparePanel, researchCompareConfig, buildResearchCompareRows, renderResearchCompareModeSwitch, renderResearchCompareTags, buildSurveillanceAlerts, renderSurveillanceAlertStrip, normalizeToneClass, countValues, renderStackedTypingChart, renderStackedTypingRow, renderGeneHeatmap, renderGeneHeatmapRow, buildGeneHeatmapRows, heatmapLevel, renderHeatmapModeSwitch, heatmapGroupValue, heatmapGroupModeLabel, normalizeHeatmapGroupMode, renderChartLegend, topGenes, parseGeneList, parseAmrMutationList, normalizeTypingLabel, getRecordMeta, chartPalette, renderReport, renderSubmissionsInline, renderSubmissions, renderGovernanceBoard, renderAdminGovernanceBoard, renderUserSubmissionBoard, renderSubmissionStepList, reviewedText, submittedText, submissionStatusSummary, renderSubmissionSecondaryMeta, renderSubmissionIdentifiers, renderSubmissionStatusPanel, renderSubmissionMainPanel, renderUserSubmissionRow, renderUserSubmissionEmptyState, renderMobileGovernanceBoard, renderMobileGovernanceSummary, renderMobileGovernanceKpi, renderMobileReviewQueue, renderMobileReviewCard, renderMobileReleaseCards, renderMobileReleaseCard, renderMobileVersionTimeline, renderMobileVersionLogCard, renderMobileUserSubmissionBoard, renderMobileUserSubmissionCard, submissionStatusTone, renderSubmissionCard, userSubmissionStatusMessage, renderReleaseCard, renderVersionTimeline, renderLogMetric, filteredVersionLogs, logTimeCutoff, renderVersionLogCard, handleReviewAction, handleRestoreRelease, renderRestorePreview, renderRestoreChangeList, confirmRestoreRelease, renderReleaseSummary, renderDictionary, renderDictionaryMetric, renderMetadataTemplateVersionPanel, renderMetadataTemplateVersionItem, renderMobileFieldTemplateDashboard, renderMobileTemplateVersionPanel, renderMobileTemplateVersionItem, renderMobileDictionaryRow, renderDictionaryRow, collectTemplateRows, isTemplateRowVisibleForCollection, handleDictionaryAction, loadMetadataTemplateVersions, restoreMetadataTemplateVersion, deleteMetadataTemplateVersion, renderTemplateSaveStatus, dictionaryRequirementClass, dictionaryTypeLabel, requestJson, renderOperationResult, clearDatabaseOperationResult, renderOperationError, buildDatabaseOperationKey, dismissDatabaseOperationResult, buildTaskCenterKey, dismissTaskCenterCard, readStoredDismissedKey, storeDismissedKey, clearStoredDismissedKey, renderKnowledgeOperationResult, clearKnowledgeOperationResult, beginKnowledgeProgress, setKnowledgeProgress, animateKnowledgeProgress, finishKnowledgeProgress, stopKnowledgeProgress, openModal, closeModal, appConfirm, resolveAppConfirm, showToast, value, setValue, parseArray, parseObject, locationToText, textToLocation, countBy, unique, metric, formatPercentMetric, pathogenLabel, statusLabel, versionActionLabel, knowledgeStatusLabel, knowledgeStatusClass, typingRiskLabel, nmReviewStatusLabel, amrEvidenceClass, requirementLabel, escapeHtml, escapeAttr, formatNumber, humanReadableBp, safeDownloadName, compactDateStamp, createZipBlob, zipHeader, writeU16, writeU32, crc32, downloadClientBlob, formatDateTime, bootstrap;

export function installFeaturesKnowledgeImplementation(runtime) {
  async function loadKnowledge() {
    if (state.knowledgeLoading) return;
    state.knowledgeLoading = true;
    renderKnowledgeLoading();
    try {
      const data = await requestJson("/api/knowledge/pubmlst", { redirectOnAuth: false });
      state.knowledge = data;
      state.amrSiteDraftRows = cloneAmrSiteRows(data.amr_sites?.rows || []);
      state.amrSiteDirty = false;
      renderKnowledge();
      renderTreeLocusSuggestions();
      await loadPubmlstJobSnapshot();
    } catch (error) {
      if (error?.status === 401) {
        renderKnowledgeAuthExpired(error);
        return;
      }
      throw error;
    } finally {
      state.knowledgeLoading = false;
    }
  }
  
  async function ensureKnowledgeLoaded(options = {}) {
    if (state.knowledge && !options.force) {
      renderKnowledge();
      return;
    }
    await loadKnowledge();
  }
  
  function renderKnowledgeLoading() {
    renderKnowledgeChrome();
    const target = $("#knowledge-base-content");
    if (!target) return;
    target.innerHTML = `
      <section class="knowledge-loading-card" aria-live="polite" aria-busy="true">
        <div>
          <span>LOADING</span>
          <strong>正在加载解释知识库</strong>
          <p>首次进入只读取血清群/ST、耐药位点和 PubMLST 索引；加载完成后会保留在本页缓存。</p>
        </div>
        <div class="knowledge-loading-rail" aria-hidden="true"><i></i></div>
      </section>
    `;
  }

  function renderKnowledgeAuthExpired(error) {
    renderKnowledgeChrome();
    const target = $("#knowledge-base-content");
    if (!target) return;
    const detail = error?.data?.has_session_cookie === false
      ? "浏览器没有带上会话 Cookie，可能是登录已过期、地址域名变化，或浏览器拦截了 Cookie。"
      : "后端没有识别当前会话。请重新登录；如果刚登录后立刻出现，请检查部署环境的 SAMPLE_DB_SECRET 是否固定一致。";
    target.innerHTML = `
      <section class="knowledge-loading-card" aria-live="polite">
        <div>
          <span>SESSION</span>
          <strong>知识库会话需要重新确认</strong>
          <p>${escapeHtml(detail)}</p>
        </div>
        <button class="account-save-button" type="button" data-knowledge-login>重新登录</button>
      </section>
    `;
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
  
  async function saveNmTypingReview(status) {
    const normalizedStatus = ["reviewed", "needs_update", "draft", "deprecated"].includes(status) ? status : "reviewed";
    const button = $(`[data-nm-typing-review="${CSS.escape(normalizedStatus)}"]`);
    if (button) button.disabled = true;
    try {
      const result = await requestJson("/api/knowledge/nm-typing/review", {
        method: "PUT",
        body: {
          status: normalizedStatus,
          evidence_level: "curated",
          note: normalizedStatus === "reviewed"
            ? "知识库页面确认当前 NM 分型知识库版本可用于本地判读。"
            : "知识库页面标记当前 NM 分型知识库需要复审或更新。",
        },
      });
      state.knowledge = result.knowledge || state.knowledge;
      state.activeKnowledgeTab = "typing";
      renderKnowledge();
      showToast(normalizedStatus === "reviewed" ? "NM 分型知识库已标记为已审阅" : "NM 分型知识库已标记为需更新");
    } catch (error) {
      renderKnowledgeOperationResult("NM 分型知识库审阅失败", error.message || "无法保存审阅状态。", [], null);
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
  
  function renderKnowledgeChrome(role = state.currentUser?.role) {
    const isAdmin = role === "admin";
    const kicker = $("#knowledge-base-kicker");
    const heading = $("#knowledge-base-heading");
    const note = $("#knowledge-base-note");
    if (kicker) kicker.textContent = isAdmin ? "知识库资产" : "解释查询";
    if (heading) heading.textContent = isAdmin ? "分型与耐药解释知识库" : "分型与耐药解释查询";
    if (note) {
      note.textContent = isAdmin
        ? "集中审视 NM 血清群、MLST ST/克隆复合群、PubMLST allele 参考库与耐药突变位点库，让分型结果不止能算出来，还能被解释。"
        : "查询血清群、ST/克隆复合群与耐药突变位点解释；知识库内容由管理员维护，普通用户仅查看证据与解释。";
    }
  }
  
  function renderKnowledge() {
    const target = $("#knowledge-base-content");
    if (!target) return;
    $("#knowledge-base-tab .knowledge-panel > .panel-head > .database-head-actions")?.remove();
    renderKnowledgeChrome();
    if (state.currentUser?.role !== "admin") {
      renderUserKnowledgeBoard(target);
      return;
    }
    const knowledge = state.knowledge || {};
    const amr = knowledge.amr_sites || {};
    const typing = knowledge.nm_typing || {};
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
    const activeTab = ["pubmlst", "typing", "amr"].includes(state.activeKnowledgeTab) ? state.activeKnowledgeTab : "pubmlst";
    const editingAmrRule = amrRows.find((item) => item.rule_id === state.amrEditingRuleId) || null;
    const detailAmrRule = amrItems.find((item) => item.rule_id === state.amrDetailRuleId) || null;
    const typingSearch = state.nmTypingSearch;
    const serogroups = Array.isArray(typing.serogroups) ? typing.serogroups : [];
    const clonalComplexes = Array.isArray(typing.clonal_complexes) ? typing.clonal_complexes : [];
    const filteredSerogroups = filterTypingKnowledgeItems(serogroups, typingSearch);
    const filteredComplexes = filterTypingKnowledgeItems(clonalComplexes, typingSearch);
  
    target.innerHTML = `
      ${renderMobileKnowledgeDashboard(knowledge)}
      <div class="knowledge-tabbar" role="tablist" aria-label="知识库类型">
        <button class="knowledge-tab ${activeTab === "pubmlst" ? "active" : ""}" type="button" data-knowledge-tab="pubmlst" role="tab" aria-selected="${activeTab === "pubmlst"}">
          <span>PubMLST allele</span>
          <strong>${formatNumber(Number(knowledge.locus_count || 0))}</strong>
        </button>
        <button class="knowledge-tab ${activeTab === "typing" ? "active" : ""}" type="button" data-knowledge-tab="typing" role="tab" aria-selected="${activeTab === "typing"}">
          <span>血清群 / ST</span>
          <strong>${formatNumber(Number(typing.serogroup_count || 0) + Number(typing.clonal_complex_count || 0))}</strong>
        </button>
        <button class="knowledge-tab ${activeTab === "amr" ? "active" : ""}" type="button" data-knowledge-tab="amr" role="tab" aria-selected="${activeTab === "amr"}">
          <span>耐药突变位点</span>
          <strong>${formatNumber(Number(amr.site_count || 0))}</strong>
        </button>
      </div>
      ${renderMobileKnowledgeEvidenceCards(activeTab)}
  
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
      ` : activeTab === "typing" ? `
      ${TypingKnowledgePage({
        typing,
        serogroups: filteredSerogroups,
        clonalComplexes: filteredComplexes,
        totalSerogroups: serogroups.length,
        totalComplexes: clonalComplexes.length,
      })}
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
  
  function renderUserKnowledgeBoard(target) {
    const knowledge = state.knowledge || {};
    const amr = knowledge.amr_sites || {};
    const typing = knowledge.nm_typing || {};
    const loci = Array.isArray(knowledge.loci) ? knowledge.loci : [];
    const locusQuery = state.knowledgeSearch;
    const filteredLoci = loci.filter((item) => {
      if (!locusQuery) return true;
      return [item.locus, item.safe_name, item.data_type, item.locus_type, item.status].join(" ").toLowerCase().includes(locusQuery);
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
    const detailAmrRule = amrItems.find((item) => item.rule_id === state.amrDetailRuleId) || null;
    const typingSearch = state.nmTypingSearch;
    const serogroups = Array.isArray(typing.serogroups) ? typing.serogroups : [];
    const clonalComplexes = Array.isArray(typing.clonal_complexes) ? typing.clonal_complexes : [];
    const filteredSerogroups = filterTypingKnowledgeItems(serogroups, typingSearch);
    const filteredComplexes = filterTypingKnowledgeItems(clonalComplexes, typingSearch);
    const allowedTabs = ["typing", "amr", "pubmlst"];
    const activeTab = allowedTabs.includes(state.activeKnowledgeTab) ? state.activeKnowledgeTab : "typing";
    state.activeKnowledgeTab = activeTab;
  
    target.innerHTML = `
      ${renderMobileKnowledgeDashboard(knowledge)}
      <section class="knowledge-user-intro">
        <div>
          <span>Read-only interpretation</span>
          <strong>这是结果解释工作台，不是知识库维护后台。</strong>
          <p>普通用户可以查询血清群、ST/克隆复合群和耐药位点证据；更新、导入、审阅和版本发布由管理员维护。</p>
        </div>
        <div class="knowledge-user-scope">
          <span>由管理员维护</span>
          <strong>${escapeHtml(formatDateTime(knowledge.last_downloaded_at) || formatDateTime(amr.updated_at) || "-")}</strong>
        </div>
      </section>
  
      <div class="knowledge-tabbar is-user" role="tablist" aria-label="解释查询类型">
        <button class="knowledge-tab ${activeTab === "typing" ? "active" : ""}" type="button" data-knowledge-tab="typing" role="tab" aria-selected="${activeTab === "typing"}">
          <span>血清群 / ST</span>
          <strong>${formatNumber(Number(typing.serogroup_count || serogroups.length) + Number(typing.clonal_complex_count || clonalComplexes.length))}</strong>
        </button>
        <button class="knowledge-tab ${activeTab === "amr" ? "active" : ""}" type="button" data-knowledge-tab="amr" role="tab" aria-selected="${activeTab === "amr"}">
          <span>耐药解释</span>
          <strong>${formatNumber(Number(amr.site_count || amrItems.length))}</strong>
        </button>
        <button class="knowledge-tab ${activeTab === "pubmlst" ? "active" : ""}" type="button" data-knowledge-tab="pubmlst" role="tab" aria-selected="${activeTab === "pubmlst"}">
          <span>PubMLST 参考</span>
          <strong>${formatNumber(Number(knowledge.locus_count || loci.length))}</strong>
        </button>
      </div>
      ${renderMobileKnowledgeEvidenceCards(activeTab)}
  
      ${activeTab === "typing" ? UserTypingKnowledgePage({
        typing,
        serogroups: filteredSerogroups,
        clonalComplexes: filteredComplexes,
        totalSerogroups: serogroups.length,
        totalComplexes: clonalComplexes.length,
      }) : activeTab === "amr" ? UserResistanceKnowledgePage({
        amr,
        rows: amrPageRows,
        allRows: amrItems,
        filteredRows: sortedAmrRows,
        page: amrPage,
        pageSize: amrPageSize,
        totalPages: amrTotalPages,
        filterOptions: amrFilterOptions,
        activeFilters: activeAmrFilters,
        detailRule: detailAmrRule,
      }) : UserPubmlstReferencePage({
        knowledge,
        loci,
        filtered: filteredLoci,
      })}
    `;
  }
  
  function renderMobileKnowledgeDashboard(knowledge = {}) {
    const amr = knowledge.amr_sites || {};
    const typing = knowledge.nm_typing || {};
    const loci = Array.isArray(knowledge.loci) ? knowledge.loci : [];
    const serogroups = Array.isArray(typing.serogroups) ? typing.serogroups : [];
    const clonalComplexes = Array.isArray(typing.clonal_complexes) ? typing.clonal_complexes : [];
    const activeTab = ["pubmlst", "typing", "amr"].includes(state.activeKnowledgeTab) ? state.activeKnowledgeTab : "pubmlst";
    const updatedAt = formatDateTime(knowledge.last_downloaded_at) || formatDateTime(typing.updated_at) || formatDateTime(amr.updated_at) || "-";
    const isAdmin = state.currentUser?.role === "admin";
    return `
      <section class="mobile-knowledge-dashboard" aria-label="手机知识库查询">
        <article class="mobile-knowledge-summary">
          <span>知识解释</span>
          <strong>${escapeHtml(isAdmin ? "知识库治理与查询" : "分型与耐药解释查询")}</strong>
          <p>版本/更新时间：${escapeHtml(updatedAt)}。手机端先查证据，导入、更新和审核收进低频操作。</p>
        </article>
        <div class="mobile-knowledge-status-grid">
          ${renderMobileKnowledgeStatus("PubMLST", Number(knowledge.locus_count || loci.length), "locus")}
          ${renderMobileKnowledgeStatus("NM 分型", Number(typing.serogroup_count || serogroups.length) + Number(typing.clonal_complex_count || clonalComplexes.length), "规则")}
          ${renderMobileKnowledgeStatus("耐药规则", Number(amr.site_count || (amr.rows || []).length), "位点")}
        </div>
        <div class="mobile-knowledge-tabs" role="tablist" aria-label="知识库模块">
          <button class="${activeTab === "pubmlst" ? "active" : ""}" type="button" data-knowledge-tab="pubmlst">PubMLST</button>
          <button class="${activeTab === "typing" ? "active" : ""}" type="button" data-knowledge-tab="typing">NM 分型</button>
          <button class="${activeTab === "amr" ? "active" : ""}" type="button" data-knowledge-tab="amr">耐药规则</button>
        </div>
        ${isAdmin ? `
          <details class="mobile-knowledge-actions">
            <summary>知识库操作</summary>
            <div>
              <button type="button" data-pubmlst-refresh>刷新</button>
              <button type="button" data-pubmlst-update>更新 PubMLST</button>
              <button type="button" data-pubmlst-snapshot>创建快照</button>
              <button type="button" data-amr-import-open>导入耐药规则</button>
            </div>
          </details>
        ` : ""}
      </section>
    `;
  }
  
  function renderMobileKnowledgeStatus(label, value, note) {
    return `
      <article>
        <span>${escapeHtml(label)}</span>
        <strong>${formatNumber(value)}</strong>
        <p>${escapeHtml(note)}</p>
      </article>
    `;
  }
  
  function renderMobileKnowledgeEvidenceCards(activeTab = "pubmlst") {
    const knowledge = state.knowledge || {};
    const amr = knowledge.amr_sites || {};
    const typing = knowledge.nm_typing || {};
    const scope = ["pubmlst", "typing", "amr"].includes(activeTab) ? activeTab : "pubmlst";
    const query = scope === "typing" ? state.nmTypingSearch : scope === "amr" ? state.amrKnowledgeSearch : state.knowledgeSearch;
    const placeholder = scope === "typing" ? "搜索血清群、ST、克隆复合群" : scope === "amr" ? "搜索基因、突变、药物、规则" : "搜索 locus、NEIS、abcZ、peptide";
    let body = "";
    let count = 0;
  
    if (scope === "typing") {
      const serogroups = filterTypingKnowledgeItems(Array.isArray(typing.serogroups) ? typing.serogroups : [], query);
      const complexes = filterTypingKnowledgeItems(Array.isArray(typing.clonal_complexes) ? typing.clonal_complexes : [], query);
      const items = [
        ...serogroups.map((item) => ({ ...item, mobileType: "血清群" })),
        ...complexes.map((item) => ({ ...item, mobileType: "ST/克隆复合群" })),
      ];
      count = items.length;
      body = items.slice(0, 12).map(renderMobileTypingKnowledgeCard).join("");
    } else if (scope === "amr") {
      const rows = (state.amrSiteDraftRows.length ? state.amrSiteDraftRows : cloneAmrSiteRows(amr.rows || []))
        .map((row, index) => normalizeAmrSiteRow(row, index, amr));
      const normalizedQuery = String(query || "").toLowerCase();
      const items = rows.filter((row) => {
        if (!normalizedQuery) return true;
        return Object.values(row).join(" ").toLowerCase().includes(normalizedQuery);
      });
      count = items.length;
      body = items.slice(0, 12).map(renderMobileAmrKnowledgeCard).join("");
    } else {
      const loci = Array.isArray(knowledge.loci) ? knowledge.loci : [];
      const normalizedQuery = String(query || "").toLowerCase();
      const items = loci.filter((item) => {
        if (!normalizedQuery) return true;
        return [item.locus, item.safe_name, item.data_type, item.locus_type, item.status].join(" ").toLowerCase().includes(normalizedQuery);
      });
      count = items.length;
      body = items.slice(0, 12).map(renderMobilePubmlstKnowledgeCard).join("");
    }
  
    return `
      <section class="mobile-knowledge-evidence-cards" aria-label="知识库证据卡片">
        <label class="mobile-knowledge-search">
          <span>搜索</span>
          <input type="search" value="${escapeAttr(query || "")}" placeholder="${escapeAttr(placeholder)}" data-mobile-knowledge-search="${escapeAttr(scope)}">
        </label>
        <div class="mobile-knowledge-result-state">
          <span>${escapeHtml(scope === "typing" ? "NM 分型知识" : scope === "amr" ? "耐药规则" : "PubMLST 参考")}</span>
          <strong>${formatNumber(count)} 条匹配</strong>
        </div>
        <div class="mobile-knowledge-card-list">
          ${body || `<article class="mobile-knowledge-empty"><strong>没有匹配结果</strong><p>换一个关键词，或清空搜索后查看全部证据。</p></article>`}
        </div>
      </section>
    `;
  }
  
  function renderMobilePubmlstKnowledgeCard(item = {}) {
    return `
      <article class="mobile-knowledge-card">
        <div>
          <span>${escapeHtml(item.data_type || item.locus_type || "locus")}</span>
          <strong>${escapeHtml(item.locus || item.safe_name || "-")}</strong>
        </div>
        <p>${escapeHtml([item.safe_name && `文件 ${item.safe_name}`, item.allele_count && `${formatNumber(item.allele_count)} alleles`, item.length && `${item.length} bp`].filter(Boolean).join(" · ") || "暂无 allele 摘要")}</p>
        <div class="mobile-knowledge-chip-row">
          <span>${escapeHtml(item.status || "ready")}</span>
          ${item.locus_type ? `<span>${escapeHtml(item.locus_type)}</span>` : ""}
        </div>
      </article>
    `;
  }
  
  function renderMobileTypingKnowledgeCard(item = {}) {
    const title = item.name || item.label || item.serogroup || item.clonal_complex || item.st || item.mobileType || "-";
    const summary = [
      item.summary,
      item.description,
      item.global_signal,
      item.interpretation,
      item.clinical_note,
      item.vaccine_relevance,
      item.note,
      item.evidence,
    ].find((value) => String(value || "").trim());
    return `
      <article class="mobile-knowledge-card">
        <div>
          <span>${escapeHtml(item.mobileType || "NM 分型")}</span>
          <strong>${escapeHtml(title)}</strong>
        </div>
        <p>${escapeHtml(summary || "暂无解释文本。")}</p>
        <div class="mobile-knowledge-chip-row">
          ${[item.risk_level, item.serogroup, item.clonal_complex, item.st].filter(Boolean).slice(0, 3).map((value) => `<span>${escapeHtml(String(value))}</span>`).join("")}
        </div>
      </article>
    `;
  }
  
  function renderMobileAmrKnowledgeCard(item = {}) {
    const title = item.rule_id || [item.gene, item.mutation].filter(Boolean).join(" ") || item.site || "-";
    const summary = item.interpretation || item.comment || item.evidence || item.note || item.description || "";
    return `
      <article class="mobile-knowledge-card">
        <div>
          <span>${escapeHtml(item.drug || item.drug_class || "耐药规则")}</span>
          <strong>${escapeHtml(title)}</strong>
        </div>
        <p>${escapeHtml(summary || "暂无解释文本。")}</p>
        <div class="mobile-knowledge-chip-row">
          ${[item.gene, item.mutation, item.phenotype, item.confidence].filter(Boolean).slice(0, 4).map((value) => `<span>${escapeHtml(String(value))}</span>`).join("")}
        </div>
      </article>
    `;
  }
  
  function UserTypingKnowledgePage({ typing, serogroups, clonalComplexes, totalSerogroups, totalComplexes }) {
    const rules = Array.isArray(typing.interpretation_rules) ? typing.interpretation_rules : [];
    const sources = Array.isArray(typing.sources) ? typing.sources : [];
    const loci = Array.isArray(typing.mlst_core_loci) ? typing.mlst_core_loci : [];
    const review = typing.review || {};
    return `
      <section class="typing-knowledge-page is-readonly">
        <div class="typing-knowledge-header">
          <div>
            <h3>血清群、ST 与克隆复合群解释</h3>
            <p>${escapeHtml(typing.description || "按血清群、MLST ST 与 clonal complex 查询解释，辅助阅读分析结果。")}</p>
          </div>
          <div class="typing-knowledge-version">
            <span>Version</span>
            <strong>${escapeHtml(typing.version || "-")}</strong>
          </div>
        </div>
  
        <div class="typing-knowledge-metrics">
          ${renderTypingMetric("血清群", totalSerogroups, "capsule 分型解释")}
          ${renderTypingMetric("ST/cc", totalComplexes, "MLST 谱系解释")}
          ${renderTypingMetric("高优先级", Number(typing.critical_count || 0), "需公共卫生警觉")}
          ${renderTypingMetric("MLST loci", loci.length, loci.join(" · "))}
        </div>
  
        ${KnowledgeReadonlyNotice(`当前版本 ${review.version || typing.version || "-"}，状态：${nmReviewStatusLabel(review.status || "draft")}。如解释需要修订，请联系管理员维护知识库。`)}
  
        <div class="database-toolbar knowledge-toolbar">
          <label class="queue-toolbar-field">
            <span>搜索血清群 / ST</span>
            <input id="knowledge-typing-search" type="search" value="${escapeAttr(state.nmTypingSearch)}" placeholder="A、B、W、ST-11、cc4821、vaccine、capsule">
          </label>
          <div class="database-table-statebar">
            <span class="queue-table-state-pill">血清群 ${formatNumber(serogroups.length)} / ${formatNumber(totalSerogroups)}</span>
            <span class="queue-table-state-pill">ST/cc ${formatNumber(clonalComplexes.length)} / ${formatNumber(totalComplexes)}</span>
          </div>
        </div>
  
        <section class="typing-knowledge-section">
          <div class="knowledge-card-head">
            <div>
              <h3>血清群解释</h3>
              <p>先看血清群，再结合 ST/cc、来源和流行病学背景判断公共卫生意义。</p>
            </div>
          </div>
          <div class="typing-serogroup-grid">
            ${serogroups.map(renderSerogroupCard).join("") || `<article class="knowledge-empty-card">没有匹配的血清群。</article>`}
          </div>
        </section>
  
        <section class="typing-knowledge-section">
          <div class="knowledge-card-head">
            <div>
              <h3>ST / Clonal complex 解释</h3>
              <p>把 ST 映射到 clonal complex，查看常见血清群组合、风险等级和监测重点。</p>
            </div>
          </div>
          <div class="typing-complex-table-wrap">
            <table class="typing-complex-table">
              <thead>
                <tr>
                  <th>Clonal complex</th>
                  <th>代表 ST</th>
                  <th>常见血清群</th>
                  <th>风险</th>
                  <th>解释</th>
                  <th>监测重点</th>
                </tr>
              </thead>
              <tbody>
                ${clonalComplexes.map(renderClonalComplexRow).join("") || `<tr><td colspan="6"><div class="database-empty-state">没有匹配的 ST / clonal complex。</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </section>
  
        ${rules.length ? `
          <section class="typing-rule-grid">
            ${rules.map((rule) => `
              <article>
                <strong>${escapeHtml(rule.title || "-")}</strong>
                <p>${escapeHtml(rule.body || "")}</p>
              </article>
            `).join("")}
          </section>
        ` : ""}
  
        <div class="typing-source-row">
          ${sources.map((source) => source.url
            ? `<a href="${escapeAttr(source.url)}" target="_blank" rel="noopener">${escapeHtml(source.label || source.url)}</a>`
            : `<span>${escapeHtml(source.label || "-")}</span>`
          ).join("") || `<span>暂无外部证据来源。</span>`}
        </div>
      </section>
    `;
  }
  
  function UserResistanceKnowledgePage({ amr, rows, allRows, filteredRows, page, pageSize, totalPages, filterOptions, activeFilters, detailRule }) {
    return `
      <section class="resistance-site-page is-readonly">
        <div class="resistance-page-header">
          <div>
            <h3>耐药突变位点解释</h3>
            <p>查询基因突变、关联药物、解释结论、证据等级和来源链接。当前账号只读，知识项由管理员统一维护。</p>
          </div>
          <div class="knowledge-readonly-badge">只读查询</div>
        </div>
        ${SearchFilterPanel(filterOptions)}
        ${ActiveFilterTags(activeFilters, filteredRows.length, allRows.length)}
        ${UserResistanceSiteTable(rows)}
        ${TablePagination({ page, pageSize, totalPages, totalRows: filteredRows.length })}
        ${detailRule ? ReadonlySiteDetailDrawer(detailRule) : ""}
      </section>
    `;
  }
  
  function UserResistanceSiteTable(rows) {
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
                <th>详情</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(renderReadonlyAmrKnowledgeRow).join("") || `<tr><td colspan="8"><div class="database-empty-state">没有匹配的耐药突变位点。</div></td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
  
  function renderReadonlyAmrKnowledgeRow(item) {
    const ruleId = item.rule_id || "";
    const keyword = state.amrKnowledgeSearch;
    return `
      <tr data-amr-rule-row="${escapeAttr(ruleId)}" data-amr-row-open="${escapeAttr(ruleId)}">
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
            <button type="button" data-amr-detail-open="${escapeAttr(ruleId)}">查看证据</button>
          </div>
        </td>
      </tr>
    `;
  }
  
  function ReadonlySiteDetailDrawer(item) {
    return `
      <aside class="site-detail-drawer" role="dialog" aria-modal="true" aria-label="耐药位点详情">
        <div class="site-detail-backdrop" data-amr-detail-close></div>
        <div class="site-detail-panel">
          <div class="site-detail-head">
            <div>
              <span>耐药位点证据</span>
              <h3>${escapeHtml(item.gene || "-")} ${escapeHtml(item.mutation || "-")}</h3>
            </div>
            <button type="button" data-amr-detail-close>关闭</button>
          </div>
          ${KnowledgeReadonlyNotice("这条知识项由管理员维护；普通用户可查看解释和证据来源。")}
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
            <button class="resistance-button resistance-button-secondary" type="button" data-amr-detail-close>关闭</button>
          </div>
        </div>
      </aside>
    `;
  }
  
  function UserPubmlstReferencePage({ knowledge, loci, filtered }) {
    const totalAlleles = Number(knowledge.total_alleles || 0);
    const dnaLocusCount = loci.filter((item) => ["dna", "nucleotide", ""].includes(String(item.data_type || "").trim().toLowerCase())).length;
    const peptideLocusCount = loci.filter((item) => String(item.data_type || "").trim().toLowerCase() === "peptide").length;
    const blastDbCount = Number(knowledge.blast_db?.db_count || 0);
    return `
      <section class="knowledge-amr-overview knowledge-pubmlst-overview is-readonly" aria-label="PubMLST 参考库">
        <div class="knowledge-amr-overview-head">
          <div>
            <strong>PubMLST allele 参考库</strong>
            <span>用于解释和追溯 allele 资产；更新、快照和回退由管理员维护。</span>
          </div>
          <div class="knowledge-readonly-badge">只读参考</div>
        </div>
        <div class="knowledge-amr-statline">
          <span>Loci <b>${escapeHtml(formatNumber(Number(knowledge.locus_count || loci.length)))}</b></span>
          <span>Alleles <b>${escapeHtml(formatNumber(totalAlleles))}</b></span>
          <span>FASTA <b>${escapeHtml(formatNumber(Number(knowledge.fasta_file_count || 0)))}</b></span>
          <span>DNA blastn <b>${escapeHtml(`${formatNumber(blastDbCount)}/${formatNumber(dnaLocusCount)}`)}</b></span>
          <span>Peptide <b>${escapeHtml(formatNumber(peptideLocusCount))}</b></span>
          <span>Last sync <b>${escapeHtml(formatDateTime(knowledge.last_downloaded_at) || "-")}</b></span>
        </div>
      </section>
  
      <section class="knowledge-table-section">
        <div class="database-toolbar knowledge-toolbar">
          <label class="queue-toolbar-field">
            <span>搜索 locus</span>
            <input id="knowledge-locus-search" type="search" value="${escapeAttr(state.knowledgeSearch)}" placeholder="NEIS、abcZ、rRNA、peptide">
          </label>
          <div class="database-table-statebar">
            <span class="queue-table-state-pill">显示 ${filtered.length} / ${loci.length}</span>
            <span class="queue-table-state-pill">管理员维护</span>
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
    `;
  }
  
  function KnowledgeReadonlyNotice(message) {
    return `
      <section class="knowledge-readonly-notice">
        <strong>由管理员维护</strong>
        <p>${escapeHtml(message || "当前账号仅可查询解释与证据来源。")}</p>
      </section>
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
  
  function TypingKnowledgePage({ typing, serogroups, clonalComplexes, totalSerogroups, totalComplexes }) {
    const rules = Array.isArray(typing.interpretation_rules) ? typing.interpretation_rules : [];
    const sources = Array.isArray(typing.sources) ? typing.sources : [];
    const loci = Array.isArray(typing.mlst_core_loci) ? typing.mlst_core_loci : [];
    const review = typing.review || {};
    return `
      <section class="typing-knowledge-page">
        <div class="typing-knowledge-header">
          <div>
            <h3>NM 血清群与 ST 分型知识库</h3>
            <p>${escapeHtml(typing.description || "把血清群、MLST ST 与 clonal complex 转换成可审阅的解释。")}</p>
          </div>
          <div class="typing-knowledge-version">
            <span>Version</span>
            <strong>${escapeHtml(typing.version || "-")}</strong>
          </div>
        </div>
  
        <div class="typing-knowledge-metrics">
          ${renderTypingMetric("血清群", totalSerogroups, "capsule 分型解释")}
          ${renderTypingMetric("ST/cc", totalComplexes, "MLST 谱系解释")}
          ${renderTypingMetric("高优先级", Number(typing.critical_count || 0), "需公共卫生警觉")}
          ${renderTypingMetric("MLST loci", loci.length, loci.join(" · "))}
        </div>
  
        ${TypingKnowledgeReviewPanel(review)}
  
        <div class="database-toolbar knowledge-toolbar">
          <label class="queue-toolbar-field">
            <span>搜索血清群 / ST</span>
            <input id="knowledge-typing-search" type="search" value="${escapeAttr(state.nmTypingSearch)}" placeholder="A、B、W、ST-11、cc4821、vaccine、capsule">
          </label>
          <div class="database-table-statebar">
            <span class="queue-table-state-pill">血清群 ${formatNumber(serogroups.length)} / ${formatNumber(totalSerogroups)}</span>
            <span class="queue-table-state-pill">ST/cc ${formatNumber(clonalComplexes.length)} / ${formatNumber(totalComplexes)}</span>
          </div>
        </div>
  
        <section class="typing-knowledge-section">
          <div class="knowledge-card-head">
            <div>
              <h3>血清群解释</h3>
              <p>血清群是入口，不是结论；真正的风险判断来自血清群、ST/cc、样本来源和流行病学背景的组合。</p>
            </div>
          </div>
          <div class="typing-serogroup-grid">
            ${serogroups.map(renderSerogroupCard).join("") || `<article class="knowledge-empty-card">没有匹配的血清群。</article>`}
          </div>
        </section>
  
        <section class="typing-knowledge-section">
          <div class="knowledge-card-head">
            <div>
              <h3>ST / Clonal complex 解释</h3>
              <p>报告里只写 ST 数字是偷懒；必须把 ST 映射到 clonal complex，并说明常见血清群组合与公共卫生信号。</p>
            </div>
          </div>
          <div class="typing-complex-table-wrap">
            <table class="typing-complex-table">
              <thead>
                <tr>
                  <th>Clonal complex</th>
                  <th>代表 ST</th>
                  <th>常见血清群</th>
                  <th>风险</th>
                  <th>解释</th>
                  <th>监测重点</th>
                </tr>
              </thead>
              <tbody>
                ${clonalComplexes.map(renderClonalComplexRow).join("") || `<tr><td colspan="6"><div class="database-empty-state">没有匹配的 ST / clonal complex。</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </section>
  
        <section class="typing-rule-grid">
          ${rules.map((rule) => `
            <article>
              <strong>${escapeHtml(rule.title || "-")}</strong>
              <p>${escapeHtml(rule.body || "")}</p>
            </article>
          `).join("")}
        </section>
  
        <div class="typing-source-row">
          ${sources.map((source) => source.url
            ? `<a href="${escapeAttr(source.url)}" target="_blank" rel="noopener">${escapeHtml(source.label || source.url)}</a>`
            : `<span>${escapeHtml(source.label || "-")}</span>`
          ).join("")}
        </div>
      </section>
    `;
  }
  
  function TypingKnowledgeReviewPanel(review) {
    const history = Array.isArray(review.history) ? review.history.slice().reverse().slice(0, 5) : [];
    const status = String(review.status || "draft");
    return `
      <section class="typing-review-panel is-${escapeAttr(status)}">
        <div class="typing-review-head">
          <div>
            <span>Version review</span>
            <strong>${escapeHtml(nmReviewStatusLabel(status))}</strong>
            <p>${escapeHtml(review.note || review.cadence || "等待本地专家审阅确认。")}</p>
          </div>
          <div class="typing-review-actions">
            <button class="resistance-button resistance-button-primary" type="button" data-nm-typing-review="reviewed">标记已审阅</button>
            <button class="resistance-button resistance-button-secondary" type="button" data-nm-typing-review="needs_update">标记需更新</button>
          </div>
        </div>
        <div class="typing-review-meta">
          <article><span>版本</span><strong>${escapeHtml(review.version || "-")}</strong></article>
          <article><span>审阅人</span><strong>${escapeHtml(review.reviewer || "未审阅")}</strong></article>
          <article><span>审阅时间</span><strong>${escapeHtml(formatDateTime(review.reviewed_at) || "-")}</strong></article>
          <article><span>证据等级</span><strong>${escapeHtml(review.evidence_level || "-")}</strong></article>
        </div>
        <div class="typing-review-history">
          <span>最近审阅记录</span>
          ${history.length ? history.map((item) => `
            <div>
              <strong>${escapeHtml(nmReviewStatusLabel(item.status))}</strong>
              <p>${escapeHtml([item.reviewer, formatDateTime(item.reviewed_at), item.note].filter(Boolean).join(" · "))}</p>
            </div>
          `).join("") : `<p>暂无审阅历史。</p>`}
        </div>
      </section>
    `;
  }
  
  function renderTypingMetric(label, value, note) {
    return `<article><span>${escapeHtml(label)}</span><strong>${escapeHtml(formatNumber(Number(value || 0)))}</strong><p>${escapeHtml(note || "")}</p></article>`;
  }
  
  function renderSerogroupCard(item) {
    const lineages = Array.isArray(item.common_lineages) ? item.common_lineages : [];
    const markers = Array.isArray(item.typing_markers) ? item.typing_markers : [];
    return `
      <article class="typing-serogroup-card is-${escapeAttr(item.priority || "moderate")}">
        <div class="typing-serogroup-head">
          <span>${escapeHtml(item.status || "-")}</span>
          <strong>${escapeHtml(item.id || "-")}</strong>
        </div>
        <h4>${escapeHtml(item.name || "-")}</h4>
        <p>${escapeHtml(item.global_signal || "")}</p>
        <dl>
          <div><dt>Capsule</dt><dd>${escapeHtml(item.capsule || "-")}</dd></div>
          <div><dt>疫苗关系</dt><dd>${escapeHtml(item.vaccine_relevance || "-")}</dd></div>
          <div><dt>临床解释</dt><dd>${escapeHtml(item.clinical_note || "-")}</dd></div>
        </dl>
        <div class="knowledge-chip-row">
          ${lineages.map((lineage) => `<span>${escapeHtml(lineage)}</span>`).join("")}
        </div>
        <div class="typing-marker-row">
          ${markers.map((marker) => `<span>${escapeHtml(marker)}</span>`).join("")}
        </div>
      </article>
    `;
  }
  
  function renderClonalComplexRow(item) {
    const sts = Array.isArray(item.representative_sts) ? item.representative_sts : [];
    const serogroups = Array.isArray(item.typical_serogroups) ? item.typical_serogroups : [];
    const watchFor = Array.isArray(item.watch_for) ? item.watch_for : [];
    return `
      <tr>
        <td class="database-cell-primary"><strong>${escapeHtml(item.name || item.id || "-")}</strong><span>${escapeHtml(item.id || "")}</span></td>
        <td>${sts.map((st) => `<span class="typing-mini-pill">${escapeHtml(st)}</span>`).join("") || "-"}</td>
        <td>${serogroups.map((group) => `<span class="typing-serogroup-pill">${escapeHtml(group)}</span>`).join("") || "-"}</td>
        <td><span class="typing-risk-pill is-${escapeAttr(item.risk_level || "moderate")}">${escapeHtml(typingRiskLabel(item.risk_level))}</span></td>
        <td>${escapeHtml(item.interpretation || "-")}</td>
        <td>${watchFor.map((signal) => `<span class="typing-watch-chip">${escapeHtml(signal)}</span>`).join("")}</td>
      </tr>
    `;
  }
  
  function filterTypingKnowledgeItems(items, query) {
    if (!query) return items;
    return items.filter((item) => JSON.stringify(item).toLowerCase().includes(query));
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

  Object.assign(runtime, {
    loadKnowledge,
    ensureKnowledgeLoaded,
    renderKnowledgeLoading,
    loadPubmlstJobSnapshot,
    updatePubmlstKnowledge,
    cancelPubmlstJob,
    createPubmlstSnapshot,
    saveNmTypingReview,
    restorePubmlstSnapshot,
    setPubmlstVersionActionsBusy,
    deletePubmlstSnapshot,
    deleteFoldedPubmlstSnapshots,
    startPubmlstJobPolling,
    stopPubmlstJobPolling,
    pollPubmlstJob,
    isPubmlstJobActive,
    syncPubmlstButtonState,
    renderPubmlstJobProgress,
    pubmlstJobTitle,
    pubmlstPhaseLabel,
    renderKnowledgeChrome,
    renderKnowledge,
    renderUserKnowledgeBoard,
    renderMobileKnowledgeDashboard,
    renderMobileKnowledgeStatus,
    renderMobileKnowledgeEvidenceCards,
    renderMobilePubmlstKnowledgeCard,
    renderMobileTypingKnowledgeCard,
    renderMobileAmrKnowledgeCard,
    UserTypingKnowledgePage,
    UserResistanceKnowledgePage,
    UserResistanceSiteTable,
    renderReadonlyAmrKnowledgeRow,
    ReadonlySiteDetailDrawer,
    UserPubmlstReferencePage,
    KnowledgeReadonlyNotice,
    PubmlstOverview,
    PubmlstVersionPanel,
    TypingKnowledgePage,
    TypingKnowledgeReviewPanel,
    renderTypingMetric,
    renderSerogroupCard,
    renderClonalComplexRow,
    filterTypingKnowledgeItems,
    ResistanceSitePage,
    PageHeader,
    SearchFilterPanel,
    renderAmrFilterSelect,
    ActiveFilterTags,
    ResistanceSiteTable,
    renderAmrSortableTh,
    EvidenceBadge,
    SourceLink,
    TablePagination,
    SiteDetailDrawer,
    renderDetailSection,
    EditSiteModal,
    ImportModal,
    ImportStepBar,
    ImportModeSelector,
    FileUploadBox,
    PasteTableInput,
    FieldMappingHelp,
    ImportValidationSummary,
    ImportPreviewTable,
    ImportResultPanel,
    importStatusLabel,
    formatFileSize,
    downloadAmrImportTemplate,
    downloadAmrImportErrorReport,
    renderKnowledgeMetric,
    renderKnowledgeBar,
    renderKnowledgeCountBar,
    renderKnowledgeStatus,
    renderKnowledgeRow,
    PubmlstFastaLink,
    renderAmrKnowledgeRow,
    renderAmrRuleEditor,
    renderAmrEditorField,
    cloneAmrSiteRows,
    normalizeAmrSiteRow,
    buildAmrFilterOptions,
    buildAmrEditorSuggestions,
    renderDatalist,
    filterAmrSiteRows,
    sortAmrSiteRows,
    buildAmrActiveFilters,
    displayFilterOption,
    displayDrugName,
    displayDrugClass,
    displayInterpretation,
    normalizeEvidence,
    extractPmid,
    splitSourceEntries,
    canonicalSourceUrl,
    displaySourceId,
    parseSourceInfo,
    inferSourceType,
    inferMutationType,
    formatAmrDate,
    versionLabelFromDate,
    titleCase,
    highlightText,
    copyAmrSiteDraftRow,
    loadAmrImportFile,
    loadAmrImportDroppedFile,
    previewAmrImport,
    applyAmrImport,
    parseAmrImportText,
    detectDelimitedSeparator,
    parseDelimitedTable,
    normalizeImportHeader,
    normalizeAmrImportRow,
    normalizeImportAssociation,
    validateAmrImportRow,
    hasInvalidSourceUrl,
    isValidUrl,
    buildAmrImportSummary,
    buildAmrImportRuleId,
    amrImportNaturalKey,
    mergeAmrImportRows,
    uniqueAmrRuleId,
    exportAmrSiteRows,
    csvCell,
    updateAmrSiteDraftField,
    addAmrSiteDraftRow,
    deleteAmrSiteDraftRow,
    openAmrSiteEditor,
    closeAmrSiteEditor,
    saveAmrSiteRules,
    renderMiniReportCard,
  });
}

export function linkFeaturesKnowledgeImplementation(runtime) {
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
