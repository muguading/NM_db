import { createPortalState } from "./state.js";

export function installConstants(runtime) {
  const state = createPortalState();
  const FALLBACK_NM_TYPING_KNOWLEDGE = {
    version: "client-fallback",
    serogroups: [
      { id: "C", priority: "critical", global_signal: "C 群可引发暴发和聚集性病例。" },
      { id: "W", priority: "critical", global_signal: "W 群与 ST-11 complex 扩张和旅行相关暴发有关。" },
      { id: "B", priority: "high", global_signal: "B 群常见于侵袭性疾病和聚集性事件。" },
      { id: "Y", priority: "high", global_signal: "Y 群在成人和部分地区监测中具有公共卫生意义。" },
      { id: "A", priority: "high", global_signal: "A 群为历史大流行血清群。" },
      { id: "X", priority: "high", global_signal: "X 群在区域暴发监测中不能忽视。" },
      { id: "NG", priority: "moderate", global_signal: "不可分群结果需区分 capsule-null、cps 缺失和技术失败。" },
    ],
    clonal_complexes: [
      { id: "cc11", name: "ST-11 complex", representative_sts: ["ST-11"], typical_serogroups: ["C", "W"], risk_level: "critical", interpretation: "高侵袭性谱系；与 C/W 群暴发和快速传播风险相关。", watch_for: ["W:cc11", "C:cc11", "聚集性复核"] },
      { id: "cc4821", name: "ST-4821 complex", representative_sts: ["ST-4821"], typical_serogroups: ["C", "B"], risk_level: "critical", interpretation: "中国本地监测中非常关键的高风险谱系。", watch_for: ["C:cc4821", "耐药位点联动复核"] },
      { id: "cc23", name: "ST-23 complex", representative_sts: ["ST-23"], typical_serogroups: ["Y"], risk_level: "high", interpretation: "Y 群常见谱系；成人病例和肺炎表现需纳入解释。", watch_for: ["Y 群", "成人病例"] },
      { id: "cc32", name: "ST-32 complex", representative_sts: ["ST-32"], typical_serogroups: ["B"], risk_level: "high", interpretation: "经典 B 群高侵袭性谱系之一。", watch_for: ["B 群", "MenB 抗原谱"] },
      { id: "cc41_44", name: "ST-41/44 complex", representative_sts: ["ST-41", "ST-44"], typical_serogroups: ["B"], risk_level: "high", interpretation: "B 群常见侵袭性谱系。", watch_for: ["B 群", "地区性聚集"] },
    ],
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
  const DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY = "sampleDatabaseTreeParameterTemplates";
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
  const isMobileViewport = () => window.matchMedia?.("(max-width: 720px)")?.matches === true;
  const NAV_SECTIONS = {
    "database-tab": { defaultView: "", roles: ["admin", "group_admin", "user"], hash: "database-tab" },
    "analysis-visualization-tab": { defaultView: "analysis-results-view", roles: ["admin", "group_admin", "user"], hash: "analysis-visualization-tab" },
    "surveillance-insight-tab": { defaultView: "surveillance-overview-view", roles: ["admin", "group_admin", "user"], hash: "surveillance-insight-tab" },
    "database-governance-tab": { defaultView: "", roles: ["admin", "group_admin", "user"], hash: "database-governance-tab" },
    "configuration-access-tab": { defaultView: "field-template-view", roles: ["admin", "group_admin", "user"], hash: "configuration-access-tab" },
  };
  const HASH_ALIASES = {
    "database-tab": { main: "database-tab" },
    "database-governance-tab": { main: "database-governance-tab" },
    "analysis-visualization-tab": { main: "analysis-visualization-tab", view: "analysis-results-view" },
    "analysis-results-view": { main: "analysis-visualization-tab", view: "analysis-results-view" },
    "phylogeny-tab": { main: "analysis-visualization-tab", view: "phylogeny-view" },
    "phylogeny-view": { main: "analysis-visualization-tab", view: "phylogeny-view" },
    "gene-neighborhood-tab": { main: "analysis-visualization-tab", view: "gene-neighborhood-view" },
    "gene-neighborhood-view": { main: "analysis-visualization-tab", view: "gene-neighborhood-view" },
    "surveillance-insight-tab": { main: "surveillance-insight-tab", view: "surveillance-overview-view" },
    "surveillance-overview-view": { main: "surveillance-insight-tab", view: "surveillance-overview-view" },
    "knowledge-base-tab": { main: "surveillance-insight-tab", view: "knowledge-view" },
    "knowledge-view": { main: "surveillance-insight-tab", view: "knowledge-view" },
    "database-settings-tab": { main: "configuration-access-tab", view: "field-template-view" },
    "field-template-view": { main: "configuration-access-tab", view: "field-template-view" },
    "user-management-tab": { main: "configuration-access-tab", view: "user-access-view" },
    "user-access-view": { main: "configuration-access-tab", view: "user-access-view" },
  };
  const GENE_CLUSTER_PALETTE = ["#4e79a7", "#59a14f", "#f28e2b", "#b07aa1", "#76b7b2", "#edc948", "#e15759", "#9c755f", "#86bc86", "#8cd17d", "#a0cbe8", "#ffbe7d"];
  const TREE_RUNS_CACHE_KEY = "databaseTreeRunsCache";
  Object.assign(runtime, {
    state,
    FALLBACK_NM_TYPING_KNOWLEDGE,
    FIXED_SPECIES_NAME,
    FIXED_PATHOGEN_TYPE,
    FIXED_SAMPLE_TYPE,
    FIXED_SUSPECTED_SYNDROME,
    FIXED_METADATA,
    DATABASE_TABLE_PAGE_SIZE,
    DATABASE_TABLE_VIRTUAL_MIN_ROWS,
    DATABASE_TABLE_VIRTUAL_ROW_HEIGHT,
    DATABASE_TABLE_VIRTUAL_OVERSCAN,
    DATABASE_FILTER_DEBOUNCE_MS,
    DATABASE_TREE_PARAMETER_TEMPLATE_STORAGE_KEY,
    DISMISSED_DATABASE_OPERATION_STORAGE_KEY,
    DISMISSED_TASK_CENTER_STORAGE_KEY,
    DATABASE_ADVANCED_FILTER_FIELDS,
    DATABASE_ADVANCED_FILTER_OPS,
    $,
    $$,
    isMobileViewport,
    NAV_SECTIONS,
    HASH_ALIASES,
    GENE_CLUSTER_PALETTE,
    TREE_RUNS_CACHE_KEY,
  });
}
