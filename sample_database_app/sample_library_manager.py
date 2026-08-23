from __future__ import annotations

import csv
import contextlib
from dataclasses import dataclass
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from typing import Any, Callable
from uuid import uuid4

from .store import PortalStore


ReportSourceResolver = Callable[[dict, str], dict[str, Any]]
ReportPayloadBuilder = Callable[[dict, str], dict[str, Any]]
SampleNameResolver = Callable[[dict, Path], str]
HumanBpFormatter = Callable[[object], str]

MENINGITIDIS_SPECIES_NAME = "Neisseria meningitidis"
MENINGITIDIS_PATHOGEN_TYPE = "bacteria"
MENINGITIDIS_SAMPLE_TYPE = "fasta"
FIXED_SUSPECTED_SYNDROME = "脑膜炎/脑膜脑炎"
FASTA_ONLY_PROVENANCE_VERSION = 1
FASTA_ONLY_PIPELINE_MODULE = "sample_database_app.pipeline.run_nm_fasta_pipeline"
_LEGACY_FASTA_DELIVERY_ROOT = Path("/Users/wuhhh/Desktop/徐老师/代码/metagenomic/delivery/neisseria_meningitidis_pipeline")
FASTA_ONLY_DELIVERY_ROOT = Path(
    os.environ.get(
        "NM_FASTA_DELIVERY_ROOT",
        str(_LEGACY_FASTA_DELIVERY_ROOT if _LEGACY_FASTA_DELIVERY_ROOT.is_dir() else "/opt/nm-portal/databases/neisseria_meningitidis_pipeline"),
    )
).expanduser()
FASTA_ONLY_PUBMLST_BLAST_INDEX = (
    Path(os.environ.get("SAMPLE_DB_DATA_ROOT", str(Path(__file__).resolve().parent / "data"))).expanduser()
    / "pubmlst"
    / "neisseria_meningitidis_api"
    / "blast"
    / "blast_db.json"
)
FASTA_ONLY_SOFTWARE_VERSION_COMMANDS: dict[str, list[str]] = {
    "seqkit": ["seqkit", "version"],
    "prokka": ["prokka", "--version"],
    "samtools": ["samtools", "--version"],
    "bedtools": ["bedtools", "--version"],
    "abricate": ["abricate", "--version"],
    "kraken2": ["kraken2", "--version"],
    "mlst": ["mlst", "--version"],
    "blastn": ["blastn", "-version"],
    "staramr": ["staramr", "--version"],
    "diamond": ["diamond", "version"],
}
FASTA_ONLY_STEP_PLAN: list[dict[str, str]] = [
    {"step": "normalize_fasta", "software": "python", "command": "normalize input FASTA into fastq_analysis/<sample>/<sample>.final.fasta"},
    {"step": "assembly_summary", "software": "seqkit/checkm2", "command": "seqkit stat <sample>.final.fasta -b -T -a; optional checkm2 predict for completeness/contamination"},
    {"step": "annotation_amr_virulence", "software": "prokka/abricate/staramr", "command": "delivery nm_pipeline main_process FASTA-only annotation callbacks"},
    {"step": "mlst", "software": "mlst/mummer/seqkit", "command": "mlst --scheme neisseria --quiet --csv <sample>.final.fasta"},
    {"step": "serotype", "software": "meningotype/blastn/blastx", "command": "meningotype <sample>.final.fasta --all --cpus <thread>"},
    {"step": "pubmlst_allele_blast", "software": "blastn", "command": "blastn -query <sample>.final.fasta -db <per-locus-db> -outfmt 6 -max_target_seqs 25"},
    {"step": "cgmlst_v3_typing", "software": "python", "command": "match exact PubMLST allele profile against bigsdb.txt N. meningitidis cgMLST v3 profiles"},
    {"step": "amr_site_postprocess", "software": "python", "command": "run_neisseria_meningitidis_pipeline._postprocess_neisseria_amr(<output>)"},
]


def analysis_run_root(project_root: Path, record: dict[str, Any], *, username: str = "") -> Path:
    """Return a stable, user- and record-scoped analysis directory."""
    owner = str(record.get("owner") or username or "unknown").strip() or "unknown"
    sample_name = _safe_analysis_sample_name(
        record.get("sample_name") or record.get("sample_key") or "sample"
    )
    sample_key = str(record.get("sample_key") or sample_name).strip() or sample_name
    owner_slug = _safe_analysis_sample_name(owner)
    owner_hash = hashlib.sha256(owner.encode("utf-8")).hexdigest()[:12]
    sample_hash = hashlib.sha256(sample_key.encode("utf-8")).hexdigest()[:12]
    return (
        project_root
        / "analysis_runs"
        / "by_user"
        / f"{owner_slug}--{owner_hash}"
        / f"{sample_name}--{sample_hash}"
    )


DEFAULT_SAMPLE_METADATA_TEMPLATES: list[dict[str, Any]] = [
    {
        "key": "case_id",
        "label": "病例/事件编号",
        "type": "text",
        "group": "case",
        "requirement": "required",
        "placeholder": "例如 HP-CDC-2026-001",
        "help_text": "建议使用统一的病例或事件编号，便于跨样本追踪。",
        "dictionary_name": "病例编号规则",
    },
    {
        "key": "patient_id",
        "label": "患者/个案编号",
        "type": "text",
        "group": "case",
        "requirement": "recommended",
        "placeholder": "例如 PID-240301",
        "help_text": "个案编号可与 LIS、住院号或内部个案台账保持一致。",
        "dictionary_name": "个案编号规则",
    },
    {
        "key": "surveillance_source",
        "label": "监测来源",
        "type": "select",
        "options": ["门急诊", "住院", "ICU", "发热门诊", "社区监测", "环境监测", "食品监测", "污水监测", "动物源", "其他"],
        "group": "epi",
        "requirement": "required",
        "help_text": "优先使用标准来源词表，避免出现“住院部”“病房”等自由文本混写。",
        "dictionary_name": "监测来源标准词表",
    },
    {
        "key": "suspected_syndrome",
        "label": "疑似症候群",
        "type": "select",
        "options": [FIXED_SUSPECTED_SYNDROME],
        "group": "epi",
        "requirement": "required",
        "help_text": "脑膜炎奈瑟菌库固定使用脑膜炎/脑膜脑炎症候群。",
        "dictionary_name": "症候群标准词表",
    },
    {
        "key": "submitting_unit",
        "label": "送检单位",
        "type": "text",
        "options": ["黄浦区疾控中心", "区中心医院", "瑞金医院黄浦分院", "社区卫生服务中心", "学校卫生室", "第三方检测机构"],
        "group": "case",
        "requirement": "recommended",
        "placeholder": "例如 黄浦区疾控中心",
        "help_text": "填写报告或标本送检来源单位，便于回溯。",
        "dictionary_name": "送检单位标准词表",
    },
    {
        "key": "collection_unit",
        "label": "采样单位",
        "type": "text",
        "options": ["黄浦区疾控采样组", "瑞金医院黄浦分院", "社区采样点", "学校采样点", "环境监测点位", "病区采样小组"],
        "group": "case",
        "requirement": "recommended",
        "placeholder": "例如 瑞金医院黄浦分院",
        "help_text": "若与送检单位不同，建议单独记录。",
        "dictionary_name": "采样单位标准词表",
    },
    {
        "key": "ward_department",
        "label": "科室/病区",
        "type": "text",
        "options": ["ICU", "急诊科", "发热门诊", "呼吸内科", "感染科", "神经内科", "儿科", "环境采样区"],
        "group": "sampling",
        "requirement": "recommended",
        "placeholder": "例如 ICU / 神经内科",
        "help_text": "院感监测样本建议补齐病区或重点科室。",
        "dictionary_name": "科室病区标准词表",
    },
    {
        "key": "specimen_category",
        "label": "标本类别",
        "type": "select",
        "options": ["血液", "脑脊液", "呼吸道", "粪便/肛拭子", "尿液", "脓液/分泌物", "组织/活检", "环境拭子", "污水/水体", "食品", "其他"],
        "group": "sampling",
        "requirement": "required",
        "help_text": "建议统一使用标准标本类别，避免同义写法造成统计分散。",
        "dictionary_name": "标本类别标准词表",
    },
    {
        "key": "collection_site",
        "label": "采样地点",
        "type": "location",
        "group": "sampling",
        "requirement": "required",
        "options": ["门诊采样点", "急诊采样点", "ICU监测点", "病区治疗室", "污水处理点", "环境高频接触面", "学校食堂", "社区采样点"],
        "help_text": "中国样本建议补齐省/市/区县，detail 可写医院、街道、点位名称。",
        "dictionary_name": "采样地点详细点位词表",
    },
    {
        "key": "cluster_status",
        "label": "聚集性状态",
        "type": "select",
        "options": ["散发", "聚集性", "暴发相关", "待判定"],
        "group": "epi",
        "requirement": "recommended",
        "help_text": "用于区分常规散发样本与聚集/暴发相关样本。",
        "dictionary_name": "聚集性状态词表",
    },
    {
        "key": "epidemiology_link",
        "label": "流行病学关联",
        "type": "text",
        "group": "epi",
        "requirement": "recommended",
        "placeholder": "例如 与 2026 春季 ICU 事件关联",
        "help_text": "可记录接触史、共同暴露、事件编号等关键信息。",
    },
    {
        "key": "traditional_result",
        "label": "传统检测结果",
        "type": "text",
        "group": "lab",
        "requirement": "recommended",
        "placeholder": "例如 培养阳性，PCR 阳性，药敏待回报",
        "help_text": "可填写培养、PCR、抗原、血清学或药敏摘要。",
    },
]


def _parse_metadata_items(raw_value: object) -> list[dict[str, Any]]:
    text = str(raw_value or "").strip()
    if not text:
        return []
    try:
        items = json.loads(text)
    except Exception:
        return []
    return [item for item in items if isinstance(item, dict)] if isinstance(items, list) else []


def _normalize_fixed_metadata_items(metadata_items: list[dict[str, Any]] | None) -> list[dict[str, Any]]:
    normalized: list[dict[str, Any]] = []
    seen_syndrome = False
    for item in metadata_items or []:
        if not isinstance(item, dict):
            continue
        next_item = dict(item)
        if str(next_item.get("key") or "").strip() == "suspected_syndrome":
            next_item.update(
                {
                    "key": "suspected_syndrome",
                    "label": "疑似症候群",
                    "type": "select",
                    "options": [FIXED_SUSPECTED_SYNDROME],
                    "value": FIXED_SUSPECTED_SYNDROME,
                }
            )
            seen_syndrome = True
        normalized.append(next_item)
    if not seen_syndrome:
        normalized.append(
            {
                "key": "suspected_syndrome",
                "label": "疑似症候群",
                "type": "select",
                "options": [FIXED_SUSPECTED_SYNDROME],
                "value": FIXED_SUSPECTED_SYNDROME,
            }
        )
    return normalized


def _extract_mlst_st_from_payload(payload: object) -> str:
    sections = payload.get("sections", {}) if isinstance(payload, dict) else {}
    mlst_section = sections.get("mlst", {}) if isinstance(sections.get("mlst"), dict) else {}
    columns = mlst_section.get("columns") if isinstance(mlst_section.get("columns"), list) else []
    rows = mlst_section.get("rows") if isinstance(mlst_section.get("rows"), list) else []
    if not columns or not rows:
        return ""
    target_index = next(
        (idx for idx, label in enumerate(columns) if str(label or "").strip() in {"序列分型(ST)", "序列分型", "ST"}),
        -1,
    )
    if target_index < 0:
        return ""
    seen: list[str] = []
    for row in rows:
        if not isinstance(row, list) or target_index >= len(row):
            continue
        value = str(row[target_index] or "").strip()
        if not value or value == "-":
            continue
        normalized = value if value.upper().startswith("ST") else f"ST{value}"
        if normalized not in seen:
            seen.append(normalized)
    return " / ".join(seen[:3])


def _clean_typing_token(value: object) -> str:
    text = str(value or "").strip()
    if not text or text in {"-", "--", "/", "-/-", "- / -"}:
        return ""
    return text


def _append_unique_typing(parts: list[str], value: object, *, prefix: str = "") -> None:
    cleaned = _clean_typing_token(value)
    if not cleaned:
        return
    display = f"{prefix}{cleaned}" if prefix else cleaned
    normalized = display.lower().replace(" ", "")
    existing = [item.lower().replace(" ", "") for item in parts]
    if normalized in existing:
        return
    if not prefix and len(cleaned) <= 3:
        for item in existing:
            if item.endswith(f"-{normalized}") or item.endswith(f"/{normalized}"):
                return
    parts.append(display)


def _summary_card_value(section: dict[str, Any], label: str) -> str:
    summary_cards = section.get("summary_cards") if isinstance(section.get("summary_cards"), list) else []
    for item in summary_cards:
        if not isinstance(item, dict):
            continue
        if str(item.get("label") or "").strip() != label:
            continue
        return _clean_typing_token(item.get("value"))
    return ""


def _extract_structured_serotype_from_section(section: dict[str, Any]) -> str:
    mode = str(section.get("mode") or "").strip()
    parts: list[str] = []
    if mode == "influenza_typing":
        _append_unique_typing(parts, section.get("predicted_serotype"))
        if not parts:
            influenza_type = _clean_typing_token(section.get("influenza_type"))
            ha_subtype = _clean_typing_token(section.get("ha_subtype"))
            na_subtype = _clean_typing_token(section.get("na_subtype"))
            if influenza_type and ha_subtype and na_subtype:
                parts.append(f"{influenza_type}({ha_subtype}{na_subtype})")
    elif mode in {"rsv_nextclade", "hmpv_nextclade", "denv_nextclade", "zikav_nextclade", "chikv_nextclade"}:
        _append_unique_typing(parts, section.get("predicted_lineage"))
        _append_unique_typing(parts, section.get("predicted_serotype"))
        _append_unique_typing(parts, section.get("predicted_clade"))
    elif mode == "monkeypox_nextclade":
        _append_unique_typing(parts, section.get("predicted_lineage"))
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_outbreak"))
    elif mode == "hadv_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, _summary_card_value(section, "Penton"), prefix="Penton:")
        _append_unique_typing(parts, _summary_card_value(section, "Hexon"), prefix="Hexon:")
        _append_unique_typing(parts, _summary_card_value(section, "Fiber"), prefix="Fiber:")
    elif mode == "norovirus_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
    elif mode == "enterovirus_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "hepatovirus_typing":
        _append_unique_typing(parts, section.get("predicted_group"))
        _append_unique_typing(parts, section.get("predicted_subtype"))
        _append_unique_typing(parts, section.get("predicted_clade"))
    elif mode == "bandavirus_typing":
        _append_unique_typing(parts, section.get("predicted_lineage"))
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "orthohantavirus_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "ebola_nextclade":
        _append_unique_typing(parts, section.get("predicted_lineage"))
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_serotype"))
    elif mode == "orthoebolavirus_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "astroviridae_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_lineage"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "rhinovirus_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "seasonal_hcov_typing":
        _append_unique_typing(parts, section.get("predicted_subtype"))
        _append_unique_typing(parts, section.get("predicted_clade"))
    elif mode == "rotavirus_typing":
        _append_unique_typing(parts, section.get("predicted_subtype"))
        _append_unique_typing(parts, section.get("predicted_group"))
    elif mode == "hpiv_typing":
        _append_unique_typing(parts, section.get("predicted_clade"))
    else:
        for key in (
            "predicted_subtype",
            "predicted_clade",
            "predicted_serotype",
            "predicted_group",
            "predicted_lineage",
            "predicted_outbreak",
        ):
            _append_unique_typing(parts, section.get(key))
    return " / ".join(parts[:4])


VIRUS_TASK_SPECIES_DISPLAY_NAMES: dict[str, str] = {
    "sars-cov-2": "新冠病毒",
    "severe acute respiratory syndrome coronavirus 2": "新冠病毒",
    "influenza virus": "流感病毒",
    "influenza a virus": "甲型流感病毒",
    "influenza b virus": "乙型流感病毒",
    "respiratory syncytial virus": "呼吸道合胞病毒",
    "human respiratory syncytial virus": "呼吸道合胞病毒",
    "human metapneumovirus": "人偏肺病毒",
    "metapneumovirus": "人偏肺病毒",
    "human parainfluenza virus": "人副流感病毒",
    "parainfluenza virus": "人副流感病毒",
    "adenovirus": "腺病毒",
    "human adenovirus": "腺病毒",
    "human rhinovirus": "鼻病毒",
    "rhinovirus": "鼻病毒",
    "human coronavirus": "季节性冠状病毒",
    "coronavirus": "季节性冠状病毒",
    "monkeypox virus": "猴痘病毒",
    "mpox virus": "猴痘病毒",
    "dengue virus": "登革热病毒",
    "zika virus": "寨卡病毒",
    "chikungunya virus": "基孔肯雅病毒",
    "bandavirus dabieense": "大别班达病毒",
    "orthohantavirus": "汉坦病毒",
    "hantavirus": "汉坦病毒",
    "severe fever with thrombocytopenia syndrome virus": "大别班达病毒",
    "norovirus": "诺如病毒",
    "rotavirus a": "轮状病毒",
    "rotavirus": "轮状病毒",
    "astrovirus": "星状病毒",
    "human enterovirus": "肠道病毒",
    "enterovirus": "肠道病毒",
    "sapovirus": "札如病毒",
}


def _resolve_import_species_name(task_species: object, fallback_species_name: object, *, analysis_target: object = "") -> str:
    fallback = str(fallback_species_name or "").strip()
    task_species_text = str(task_species or "").strip()
    if _normalize_pathogen_type(analysis_target) != "virus":
        return fallback or task_species_text
    if not task_species_text:
        return fallback
    if any("\u4e00" <= char <= "\u9fff" for char in task_species_text):
        return task_species_text
    normalized = task_species_text.lower()
    return VIRUS_TASK_SPECIES_DISPLAY_NAMES.get(normalized, task_species_text)


def _infer_viral_suspected_syndrome(species_name: object, serotype_section: object) -> str:
    species = str(species_name or "").strip().lower()
    section = serotype_section if isinstance(serotype_section, dict) else {}
    mode = str(section.get("mode") or "").strip()
    predicted_clade = str(section.get("predicted_clade") or "").strip().upper()
    if mode in {
        "influenza_typing",
        "rsv_nextclade",
        "hmpv_nextclade",
        "hpiv_typing",
        "hadv_typing",
        "rhinovirus_typing",
        "seasonal_hcov_typing",
        "sars_cov_2_nextclade",
    }:
        return "肺炎/呼吸道感染"
    if mode == "enterovirus_typing":
        return "脑膜炎/脑膜脑炎" if "EV-A71" in predicted_clade else "腹泻/肠道感染"
    if mode in {"norovirus_typing", "rotavirus_typing", "astroviridae_typing"}:
        return "腹泻/肠道感染"
    if mode == "bandavirus_typing":
        return "败血症/血流感染"
    if mode == "orthohantavirus_typing":
        return "不明原因感染"
    if mode in {"denv_nextclade", "zikav_nextclade", "chikv_nextclade", "ebola_nextclade"}:
        return "不明原因感染"
    if mode == "monkeypox_nextclade":
        return "皮肤软组织感染"
    if any(token in species for token in ["influenza", "syncytial", "metapneumovirus", "parainfluenza", "adenovirus", "rhinovirus", "coronavirus", "sars-cov-2"]):
        return "肺炎/呼吸道感染"
    if any(token in species for token in ["norovirus", "rotavirus", "astrovirus", "enterovirus"]):
        return "腹泻/肠道感染"
    if any(token in species for token in ["bandavirus", "sftsv", "dabie"]):
        return "败血症/血流感染"
    if any(token in species for token in ["orthohantavirus", "hantavirus", "汉坦", "汉他"]):
        return "不明原因感染"
    if any(token in species for token in ["orthoebolavirus", "ebolavirus", "ebola", "埃博拉"]):
        return "不明原因感染"
    if any(token in species for token in ["dengue", "zika", "chikungunya"]):
        return "不明原因感染"
    if any(token in species for token in ["mpox", "monkeypox"]):
        return "皮肤软组织感染"
    return ""


def _normalize_pathogen_type(value: object) -> str:
    text = str(value or "").strip().lower()
    if text in {"virus", "viral", "病毒"}:
        return "virus"
    if text in {"bacteria", "bacterial", "细菌"}:
        return "bacteria"
    return ""


def _infer_pathogen_type(species_name: object, *, analysis_target: object = "", mlst_st: object = "") -> str:
    explicit = _normalize_pathogen_type(analysis_target)
    if explicit:
        return explicit
    if str(mlst_st or "").strip():
        return "bacteria"
    species = str(species_name or "").strip().lower()
    if any(token in species for token in [
        "influenza virus",
        "respiratory syncytial virus",
        "metapneumovirus",
        "parainfluenza virus",
        "adenovirus",
        "rhinovirus",
        "coronavirus",
        "sars-cov-2",
        "norovirus",
        "rotavirus",
        "astrovirus",
        "enterovirus",
        "bandavirus",
        "orthohantavirus",
        "hantavirus",
        "sftsv",
        "dengue virus",
        "zika virus",
        "chikungunya virus",
        "mpox",
        "monkeypox virus",
    ]):
        return "virus"
    return "bacteria"


def _build_task_import_metadata_items(species_name: object, serotype_section: object) -> list[dict[str, Any]]:
    syndrome = _infer_viral_suspected_syndrome(species_name, serotype_section)
    if not syndrome:
        return []
    syndrome_options = next(
        (
            item.get("options") or []
            for item in DEFAULT_SAMPLE_METADATA_TEMPLATES
            if str(item.get("key") or "").strip() == "suspected_syndrome"
        ),
        [],
    )
    return [
        {
            "key": "suspected_syndrome",
            "label": "疑似症候群",
            "type": "select",
            "options": syndrome_options,
            "value": syndrome,
        }
    ]


def _extract_serotype_from_payload(payload: object) -> str:
    sections = payload.get("sections", {}) if isinstance(payload, dict) else {}
    serotype_section = sections.get("serotype") if isinstance(sections.get("serotype"), dict) else {}
    structured_value = _extract_structured_serotype_from_section(serotype_section)
    if structured_value:
        return structured_value
    tables: list[dict[str, Any]] = []
    if isinstance(sections.get("priority_serotype"), dict):
        tables.append(sections["priority_serotype"])
    if isinstance(sections.get("serotype"), dict):
        tables.append(sections["serotype"])

    candidates = {"知识库命中血清型", "血清型", "血清群", "亚型预测", "predicted_serotype", "Serotype", "New_serotype"}
    for table in tables:
        columns = table.get("columns") if isinstance(table.get("columns"), list) else []
        rows = table.get("rows") if isinstance(table.get("rows"), list) else []
        if not columns or not rows:
            continue
        for idx, label in enumerate(columns):
            if str(label or "").strip() not in candidates:
                continue
            for row in rows:
                if not isinstance(row, list) or idx >= len(row):
                    continue
                value = str(row[idx] or "").strip()
                if value and value != "-":
                    return value
    return ""


def _find_table_column_index(columns: list[object], candidates: tuple[str, ...]) -> int:
    labels = [str(label or "").strip() for label in (columns or [])]
    for candidate in candidates:
        if candidate in labels:
            return labels.index(candidate)
    return -1


def _summarize_detected_genes(table: object, *, limit: int = 8) -> str:
    if not isinstance(table, dict):
        return ""
    columns = table.get("columns") if isinstance(table.get("columns"), list) else []
    rows = table.get("rows") if isinstance(table.get("rows"), list) else []
    gene_index = _find_table_column_index(columns, ("基因名称", "gene_name", "Gene"))
    if gene_index < 0 or not rows:
        return ""
    seen: list[str] = []
    for row in rows:
        if not isinstance(row, list) or gene_index >= len(row):
            continue
        gene_name = str(row[gene_index] or "").strip()
        if not gene_name or gene_name == "-" or gene_name in seen:
            continue
        seen.append(gene_name)
    if not seen:
        return ""
    if len(seen) <= limit:
        return "、".join(seen)
    return f"{'、'.join(seen[:limit])} 等 {len(seen)} 项"


def _summarize_mge_gene_hits(table: object, *, limit: int = 6) -> str:
    if not isinstance(table, dict):
        return ""
    columns = table.get("columns") if isinstance(table.get("columns"), list) else []
    rows = table.get("rows") if isinstance(table.get("rows"), list) else []
    gene_index = _find_table_column_index(columns, ("基因名称", "gene_name", "Gene"))
    mge_index = _find_table_column_index(columns, ("关联元件类型", "元件类型", "MGE类型"))
    if gene_index < 0 or mge_index < 0 or not rows:
        return ""
    seen: list[str] = []
    for row in rows:
        if not isinstance(row, list) or gene_index >= len(row) or mge_index >= len(row):
            continue
        gene_name = str(row[gene_index] or "").strip()
        mge_type = str(row[mge_index] or "").strip()
        if not gene_name or gene_name == "-":
            continue
        normalized_types = [item.strip() for item in mge_type.split("、") if item.strip() and item.strip() != "未识别"]
        if not normalized_types:
            continue
        summary = f"{gene_name}（{'/'.join(normalized_types)}）"
        if summary in seen:
            continue
        seen.append(summary)
    if not seen:
        return ""
    if len(seen) <= limit:
        return "、".join(seen)
    return f"{'、'.join(seen[:limit])} 等 {len(seen)} 项"


def _safe_analysis_sample_name(raw: object) -> str:
    text = str(raw or "sample").strip() or "sample"
    text = re.sub(r"\.(fa|fasta|fna|fas)(\.gz)?$", "", text, flags=re.IGNORECASE)
    text = re.sub(r"[^\w.-]+", "_", text, flags=re.UNICODE).strip("._")
    return text or "sample"


def _open_fasta_text(path: Path):
    if path.name.lower().endswith(".gz"):
        return gzip.open(path, "rt", encoding="utf-8", errors="replace")
    return path.open("r", encoding="utf-8", errors="replace")


def _read_fasta_stats(path: Path) -> dict[str, Any]:
    lengths: list[int] = []
    current_length = 0
    gc_count = 0
    total_length = 0
    with _open_fasta_text(path) as handle:
        for raw_line in handle:
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                if current_length:
                    lengths.append(current_length)
                    current_length = 0
                continue
            sequence = line.upper()
            current_length += len(sequence)
            total_length += len(sequence)
            gc_count += sequence.count("G") + sequence.count("C")
    if current_length:
        lengths.append(current_length)
    if not lengths:
        raise ValueError(f"FASTA 中没有序列: {path}")
    sorted_lengths = sorted(lengths, reverse=True)
    half_length = total_length / 2
    running = 0
    n50 = 0
    for length in sorted_lengths:
        running += length
        if running >= half_length:
            n50 = length
            break
    return {
        "contig_count": len(lengths),
        "genome_length": total_length,
        "n50": n50,
        "max_contig_length": max(lengths),
        "gc_percent": round((gc_count / total_length) * 100, 2) if total_length else 0,
    }


def _read_tsv_dicts(path: Path) -> list[dict[str, str]]:
    try:
        delimiter = "," if path.suffix.lower() == ".csv" else "\t"
        with path.open("r", encoding="utf-8-sig", errors="replace", newline="") as handle:
            return [
                {str(key or "").strip(): str(value or "").strip() for key, value in row.items()}
                for row in csv.DictReader(handle, delimiter=delimiter)
            ]
    except Exception:
        return []


def _sha256_file(path: Path, *, chunk_size: int = 1024 * 1024) -> str:
    try:
        digest = hashlib.sha256()
        with path.open("rb") as handle:
            for chunk in iter(lambda: handle.read(chunk_size), b""):
                digest.update(chunk)
        return digest.hexdigest()
    except Exception:
        return ""


def _path_fingerprint(path: Path) -> dict[str, Any]:
    expanded = path.expanduser()
    try:
        resolved = expanded.resolve()
    except Exception:
        resolved = expanded
    if not resolved.exists():
        return {"path": str(resolved), "exists": False}
    stat = resolved.stat()
    payload: dict[str, Any] = {
        "path": str(resolved),
        "exists": True,
        "type": "dir" if resolved.is_dir() else "file",
        "size": stat.st_size,
        "mtime_ns": stat.st_mtime_ns,
    }
    if resolved.is_file():
        payload["sha256"] = _sha256_file(resolved)
    return payload


def _path_fingerprint_cache_key(path: Path) -> tuple[str, bool, int, int] | None:
    expanded = path.expanduser()
    try:
        resolved = expanded.resolve()
    except Exception:
        resolved = expanded
    try:
        stat = resolved.stat()
    except OSError:
        return None
    return (str(resolved), resolved.is_file(), stat.st_size, stat.st_mtime_ns)


def _metadata_value(record: dict[str, Any], key: str) -> str:
    for item in _parse_metadata_items(record.get("custom_metadata_json")):
        if str(item.get("key") or "").strip() == key:
            return str(item.get("value") or "").strip()
    return ""


def _json_signature(payload: dict[str, Any]) -> str:
    encoded = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def _fingerprint_changed(previous: Any, current: Any) -> bool:
    if isinstance(previous, dict) and isinstance(current, dict):
        previous_sha = str(previous.get("sha256") or "")
        current_sha = str(current.get("sha256") or "")
        if previous_sha and current_sha:
            return previous_sha != current_sha
        comparable_keys = ("exists", "type", "size")
        return any(previous.get(key) != current.get(key) for key in comparable_keys)
    return json.dumps(previous, ensure_ascii=False, sort_keys=True) != json.dumps(current, ensure_ascii=False, sort_keys=True)


def _semantic_analysis_signature(signature_payload: Any) -> str:
    if not isinstance(signature_payload, dict):
        return ""
    normalized = json.loads(json.dumps(signature_payload, ensure_ascii=False))
    normalized.pop("manager_script", None)
    return _json_signature(normalized)


def _fasta_signature_diff_details(previous_payload: dict[str, Any], current_payload: dict[str, Any]) -> list[str]:
    labels = {
        "input_fasta": "输入 FASTA 文件指纹变化",
        "skip_serotype": "血清群/型分析参数变化",
        "pipeline_steps": "分析步骤定义变化",
        "pipeline_module": "分析 pipeline 模块变化",
        "pipeline_script": "FASTA 分析脚本 run_nm_fasta_pipeline.py 已变化",
        "serotype_runner": "血清型分析脚本 run_nm_serotype.py 已变化",
        "meningotype_env": "血清型分析环境变化",
        "checkm2_env": "CheckM2 完整性/污染率分析配置变化",
        "pubmlst_blast_index": "PubMLST BLAST 索引变化",
        "cgmlst_v3_profiles": "cgMLST v3 Profile 表变化",
        "software_versions": "关键软件版本变化",
        "provenance_version": "分析溯源格式版本变化",
    }
    details: list[str] = []
    for key, label in labels.items():
        previous_value = previous_payload.get(key)
        current_value = current_payload.get(key)
        if _fingerprint_changed(previous_value, current_value):
            details.append(label)
    details.extend(_delivery_resource_diff_details(
        previous_payload.get("delivery_resources") if isinstance(previous_payload.get("delivery_resources"), dict) else {},
        current_payload.get("delivery_resources") if isinstance(current_payload.get("delivery_resources"), dict) else {},
    ))
    if details:
        return details
    if json.dumps(previous_payload.get("manager_script"), ensure_ascii=False, sort_keys=True) != json.dumps(current_payload.get("manager_script"), ensure_ascii=False, sort_keys=True):
        return ["仅样本管理代码变化已允许复用"]
    return []


def _delivery_resource_diff_details(previous_resources: dict[str, Any], current_resources: dict[str, Any]) -> list[str]:
    labels = {
        "nm_ref_fasta": "参考基因组 FASTA 变化",
        "nm_ref_gff": "参考基因组 GFF 变化",
        "vfdb_meta": "毒力注释资源变化",
        "card_sequences": "耐药基因参考资源变化",
        "nm_amr_site_table": "耐药位点判读表变化",
    }
    details: list[str] = []
    for key, label in labels.items():
        previous_value = previous_resources.get(key)
        current_value = current_resources.get(key)
        if _fingerprint_changed(previous_value, current_value):
            details.append(label)
    return details


def _command_version(command: list[str], env: dict[str, str], *, timeout: int = 8) -> dict[str, Any]:
    try:
        completed = subprocess.run(command, env=env, text=True, capture_output=True, timeout=timeout)
        output = "\n".join(part for part in [completed.stdout.strip(), completed.stderr.strip()] if part)
        return {
            "command": command,
            "returncode": completed.returncode,
            "version": output.splitlines()[0] if output else "",
            "output": output[:2000],
        }
    except FileNotFoundError:
        return {"command": command, "returncode": 127, "version": "", "output": "not found"}
    except subprocess.TimeoutExpired:
        return {"command": command, "returncode": 124, "version": "", "output": "version command timed out"}
    except Exception as exc:
        return {"command": command, "returncode": 1, "version": "", "output": str(exc)}


def _compact_software_versions(versions: dict[str, Any]) -> str:
    compact = {
        name: str((payload if isinstance(payload, dict) else {}).get("version") or "")
        for name, payload in versions.items()
    }
    return json.dumps(compact, ensure_ascii=False, sort_keys=True)


def _first_value(rows: list[dict[str, str]], candidates: tuple[str, ...]) -> str:
    for row in rows:
        for key in candidates:
            value = str(row.get(key) or "").strip()
            if _is_informative_result_value(value):
                return value
    return ""


def _is_informative_result_value(value: str) -> bool:
    normalized = str(value or "").strip()
    if not normalized or normalized in {"-", "--", "Unknown", "unknown", "None", "none"}:
        return False
    lowered = normalized.lower()
    if lowered.startswith("error:") or "traceback" in lowered:
        return False
    if "check file exists" in lowered and "fasta" in lowered:
        return False
    return True


def _summarize_gene_rows(rows: list[dict[str, str]], *, limit: int = 8) -> str:
    seen = _collect_gene_names(rows)
    if not seen:
        return ""
    return "、".join(seen[:limit]) if len(seen) <= limit else f"{'、'.join(seen[:limit])} 等 {len(seen)} 项"


GENE_NAME_COLUMNS = (
    "基因名称",
    "gene_name",
    "gene",
    "Gene",
    "GENE",
    "SEQUENCE",
    "AMR Gene",
    "Virulence Gene",
    "Virulence factor",
    "VF Gene",
)


def _collect_gene_names(rows: list[dict[str, str]]) -> list[str]:
    seen: list[str] = []
    for row in rows:
        present = str(row.get("present") or row.get("Present") or "").strip().lower()
        status = str(row.get("status") or row.get("Status") or "").strip().lower()
        if present in {"false", "0", "no", "na"} or status in {"gene_not_found", "not_found", "absent"}:
            continue
        value = _first_value([row], GENE_NAME_COLUMNS)
        if not value or value in seen:
            continue
        seen.append(value)
    return seen


def _summarize_pubmlst_allele_rows(rows: list[dict[str, str]], *, limit: int = 12) -> str:
    seen: list[str] = []
    for row in rows:
        locus = _first_value([row], ("locus",))
        allele = _first_value([row], ("allele",))
        if not locus or not allele:
            continue
        value = f"{locus}:{allele}"
        if value not in seen:
            seen.append(value)
    if not seen:
        return ""
    return "、".join(seen[:limit]) if len(seen) <= limit else f"{'、'.join(seen[:limit])} 等 {len(seen)} 项"


def _amr_mutation_label(row: dict[str, str]) -> str:
    gene = _first_value([row], ("gene", "Gene", "基因名称"))
    protein_change = _first_value([row], ("protein_change", "Protein Change", "蛋白变化"))
    nucleotide_change = _first_value([row], ("nucleotide_change", "Nucleotide Change", "核苷酸变化"))
    change = protein_change or nucleotide_change
    drug = _first_value([row], ("drug", "Drug", "药物"))
    association = _first_value([row], ("association", "Association", "关联"))
    strength = _first_value([row], ("evidence_strength", "Evidence", "证据强度"))
    parts = [part for part in (gene, change) if part]
    label = " ".join(parts) if parts else ""
    suffix = " / ".join(part for part in (drug, association, strength) if part)
    return f"{label}（{suffix}）" if label and suffix else label


def _summarize_amr_mutation_rows(rows: list[dict[str, str]], *, limit: int = 10) -> tuple[int, str, list[dict[str, str]]]:
    hits: list[dict[str, str]] = []
    labels: list[str] = []
    for row in rows:
        present = str(row.get("present") or "").strip().lower()
        status = str(row.get("status") or "").strip().lower()
        if present != "yes":
            continue
        if status and status not in {"called", "called_on_shorter_cds", "called_on_partial_5prime_cds"}:
            continue
        label = _amr_mutation_label(row)
        if not label or label in labels:
            continue
        labels.append(label)
        hits.append(
            {
                "gene": _first_value([row], ("gene",)),
                "protein_change": _first_value([row], ("protein_change",)),
                "nucleotide_change": _first_value([row], ("nucleotide_change",)),
                "drug_class": _first_value([row], ("drug_class",)),
                "drug": _first_value([row], ("drug",)),
                "association": _first_value([row], ("association",)),
                "evidence_strength": _first_value([row], ("evidence_strength",)),
                "status": _first_value([row], ("status",)),
                "observed_aa": _first_value([row], ("observed_aa",)),
                "confidence": _first_value([row], ("confidence",)),
                "locus_tag": _first_value([row], ("locus_tag",)),
            }
        )
    summary = "、".join(labels[:limit]) if len(labels) <= limit else f"{'、'.join(labels[:limit])} 等 {len(labels)} 项"
    return len(hits), summary, hits


def _merge_metadata_items(existing_json: object, updates: list[dict[str, Any]]) -> list[dict[str, Any]]:
    merged: dict[str, dict[str, Any]] = {}
    for item in _parse_metadata_items(existing_json):
        key = str(item.get("key") or "").strip()
        if key:
            merged[key] = dict(item)
    for item in updates:
        key = str(item.get("key") or "").strip()
        if key:
            merged[key] = item
    return _normalize_fixed_metadata_items(list(merged.values()))


@dataclass
class SampleLibraryManager:
    store: PortalStore
    resolve_report_source: ReportSourceResolver
    build_report_payload: ReportPayloadBuilder
    resolve_report_sample_name: SampleNameResolver
    human_bp: HumanBpFormatter

    def list_visible(self, *, scope: str, role: str, username: str, group_name: str) -> list[dict[str, Any]]:
        rows = self.store.list_sample_library_by_scope(scope)
        metadata_templates = self.list_metadata_templates()
        return [
            self._enrich_record_permissions(row, role=role, username=username, group_name=group_name, list_view=True, metadata_templates=metadata_templates)
            for row in rows
            if self._can_view_record(row, role=role, username=username, group_name=group_name)
        ]

    def get_visible(self, sample_key: str, *, role: str, username: str, group_name: str) -> dict[str, Any]:
        record = self.store.get_sample_library_record(sample_key)
        if not self._can_view_record(record, role=role, username=username, group_name=group_name):
            raise KeyError(f"样本不存在: {sample_key}")
        return self._enrich_record_permissions(record, role=role, username=username, group_name=group_name)

    def list_submissions(self, *, role: str, username: str, group_name: str) -> list[dict[str, Any]]:
        rows = self.store.list_sample_library_submissions()
        visible: list[dict[str, Any]] = []
        for row in rows:
            if role == "admin":
                visible.append({**row, "can_review": row.get("status") == "pending"})
                continue
            if row.get("owner") == username:
                visible.append({**row, "can_review": False})
        return visible

    def list_version_logs(self, *, role: str, username: str, group_name: str) -> list[dict[str, Any]]:
        rows = self.store.list_sample_library_version_logs(limit=60)
        if role == "admin":
            return rows
        return [row for row in rows if str(row.get("owner") or "") == username]

    def list_release_versions(self, *, role: str, username: str, group_name: str) -> list[dict[str, Any]]:
        rows = self.store.list_sample_library_release_versions(scope="main", limit=40)
        if role == "admin":
            return [self._enrich_release_version(row) for row in rows]
        return []

    def publish_release_version(
        self,
        *,
        version_label: str,
        note: str,
        role: str,
        username: str,
        group_name: str,
    ) -> dict[str, Any]:
        if role != "admin":
            raise PermissionError("只有管理员可以发布数据库版本")
        normalized_label = str(version_label or "").strip() or self._default_release_label()
        current_snapshot = self._build_release_snapshot(scope="main")
        previous_release = next(iter(self.store.list_sample_library_release_versions(scope="main", limit=1)), None)
        previous_snapshot = self._resolve_release_snapshot(previous_release) if previous_release else []
        changes = self._compare_release_snapshots(previous_snapshot, current_snapshot)
        delta_payload = self._build_release_delta_payload(previous_release, previous_snapshot, current_snapshot)
        summary = (
            "当前主数据库与上一版本完全一致，更新日志为空。"
            if changes["change_count"] <= 0
            else f"新增 {changes['added_count']} 条、更新 {changes['updated_count']} 条、删除 {changes['deleted_count']} 条。"
        )
        release = self.store.create_sample_library_release_version(
            {
                "release_id": f"release::{uuid4().hex}",
                "version_label": normalized_label,
                "scope": "main",
                "summary": summary,
                "note": str(note or "").strip(),
                "operator": username,
                "change_count": changes["change_count"],
                "added_count": changes["added_count"],
                "updated_count": changes["updated_count"],
                "deleted_count": changes["deleted_count"],
                "changes_json": json.dumps(changes["changes"], ensure_ascii=False),
                "snapshot_json": json.dumps(delta_payload, ensure_ascii=False),
                "created_at": self._now(),
            }
        )
        self.store.create_sample_library_version_log(
            {
                "event_id": f"sample-version::{uuid4().hex}",
                "version_label": normalized_label,
                "request_id": "",
                "sample_key": "",
                "sample_name": normalized_label,
                "owner": "",
                "owner_group": "",
                "action": "release",
                "summary": summary,
                "operator": username,
                "payload_json": json.dumps(
                    {
                        "release_id": release["release_id"],
                        "scope": "main",
                        "note": str(note or "").strip(),
                        "change_count": changes["change_count"],
                        "added_count": changes["added_count"],
                        "updated_count": changes["updated_count"],
                        "deleted_count": changes["deleted_count"],
                        "storage": delta_payload.get("storage"),
                        "base_release_id": delta_payload.get("base_release_id", ""),
                    },
                    ensure_ascii=False,
                ),
                "created_at": release["created_at"],
            }
        )
        return release

    def restore_release_version(
        self,
        release_id: str,
        *,
        role: str,
        username: str,
        group_name: str,
    ) -> dict[str, Any]:
        if role != "admin":
            raise PermissionError("只有管理员可以回退数据库版本")
        release = self.store.get_sample_library_release_version(release_id)
        if str(release.get("scope") or "main") != "main":
            raise ValueError("只能回退主数据库版本")

        target_snapshot = self._resolve_release_snapshot(release)
        current_snapshot = self._build_release_snapshot(scope="main")
        changes = self._compare_release_snapshots(current_snapshot, target_snapshot)
        target_keys = {str(item.get("sample_key") or "").strip() for item in target_snapshot if str(item.get("sample_key") or "").strip()}

        for record in self.store.list_sample_library_by_scope("main"):
            sample_key = str(record.get("sample_key") or "").strip()
            if sample_key and sample_key not in target_keys:
                self.store.delete_sample_library_record(sample_key)
        for record in target_snapshot:
            restored = dict(record)
            restored["library_scope"] = "main"
            self.store.upsert_sample_library_record(restored)

        restored_label = str(release.get("version_label") or "").strip() or release_id
        summary = (
            "主数据库已恢复到目标版本，当前数据与该快照一致。"
            if changes["change_count"] <= 0
            else f"回退至 {restored_label}：恢复新增 {changes['added_count']} 条、覆盖更新 {changes['updated_count']} 条、移除 {changes['deleted_count']} 条。"
        )
        self.store.create_sample_library_version_log(
            {
                "event_id": f"sample-version::{uuid4().hex}",
                "version_label": restored_label,
                "request_id": "",
                "sample_key": "",
                "sample_name": restored_label,
                "owner": "",
                "owner_group": group_name,
                "action": "rollback",
                "summary": summary,
                "operator": username,
                "payload_json": json.dumps(
                    {
                        "release_id": release_id,
                        "scope": "main",
                        "change_count": changes["change_count"],
                        "added_count": changes["added_count"],
                        "updated_count": changes["updated_count"],
                        "deleted_count": changes["deleted_count"],
                    },
                    ensure_ascii=False,
                ),
                "created_at": self._now(),
            }
        )
        return {"release": release, "summary": summary, **changes}

    def preview_release_restore(
        self,
        release_id: str,
        *,
        role: str,
        username: str,
        group_name: str,
    ) -> dict[str, Any]:
        if role != "admin":
            raise PermissionError("只有管理员可以查看版本回退影响")
        release = self.store.get_sample_library_release_version(release_id)
        if str(release.get("scope") or "main") != "main":
            raise ValueError("只能预览主数据库版本回退")
        target_snapshot = self._resolve_release_snapshot(release)
        current_snapshot = self._build_release_snapshot(scope="main")
        changes = self._compare_release_snapshots(current_snapshot, target_snapshot)
        return {
            "release": release,
            "current_count": len(current_snapshot),
            "target_count": len(target_snapshot),
            **changes,
        }

    def list_metadata_templates(self) -> list[dict[str, Any]]:
        return self._merge_default_metadata_templates(self.store.list_sample_library_metadata_templates())

    def save_metadata_templates(self, metadata_templates: list[dict[str, Any]], *, operator: str = "") -> dict[str, Any]:
        normalized_templates = self._build_shared_metadata_templates(metadata_templates)
        current_templates = self.list_metadata_templates()
        if self._metadata_templates_signature(current_templates) == self._metadata_templates_signature(normalized_templates):
            return {"items": current_templates, "changed": False}
        self.store.upsert_sample_library_metadata_templates(
            normalized_templates,
            operator=operator,
            summary="保存数据库字段模板",
        )
        return {"items": self.list_metadata_templates(), "changed": True}

    def list_metadata_template_versions(self, limit: int = 20) -> list[dict[str, Any]]:
        return self.store.list_sample_library_metadata_template_versions(limit=limit)

    def restore_metadata_template_version(self, version_id: str, *, operator: str = "") -> list[dict[str, Any]]:
        self.store.restore_sample_library_metadata_template_version(version_id, operator=operator)
        return self.list_metadata_templates()

    def delete_metadata_template_version(self, version_id: str) -> None:
        self.store.delete_sample_library_metadata_template_version(version_id)

    def _metadata_templates_signature(self, items: list[dict[str, Any]]) -> list[dict[str, Any]]:
        signature: list[dict[str, Any]] = []
        for item in items:
            key = str(item.get("key") or "").strip()
            if not key:
                continue
            signature.append(
                {
                    "key": key,
                    "label": str(item.get("label") or key).strip(),
                    "type": str(item.get("type") or "text").strip() or "text",
                    "options": [str(option).strip() for option in (item.get("options") or []) if str(option).strip()]
                    if isinstance(item.get("options"), list)
                    else [],
                    "group": str(item.get("group") or "").strip(),
                    "requirement": str(item.get("requirement") or "").strip(),
                    "placeholder": str(item.get("placeholder") or "").strip(),
                    "help_text": str(item.get("help_text") or "").strip(),
                    "dictionary_name": str(item.get("dictionary_name") or "").strip(),
                }
            )
        return signature

    def validate_metadata_items(
        self,
        metadata_items: list[dict[str, Any]] | None,
        *,
        existing_metadata_json: str | None = None,
        partial: bool = False,
    ) -> None:
        template_map = {
            str(item.get("key") or "").strip(): item
            for item in self.list_metadata_templates()
            if str(item.get("key") or "").strip()
        }
        merged_items: dict[str, dict[str, Any]] = {}
        for item in _parse_metadata_items(existing_metadata_json):
            key = str(item.get("key") or "").strip()
            if not key:
                continue
            merged_items[key] = item
        for item in _normalize_fixed_metadata_items(metadata_items):
            if not isinstance(item, dict):
                continue
            key = str(item.get("key") or "").strip()
            if not key:
                continue
            merged_items[key] = item

        errors: list[str] = []
        for key, template in template_map.items():
            requirement = str(template.get("requirement") or "").strip()
            if requirement != "required":
                continue
            if partial and key not in merged_items:
                continue
            current = merged_items.get(key) or {}
            field_type = str(current.get("type") or template.get("type") or "text").strip() or "text"
            value = current.get("value")
            if field_type == "location":
                parts = value if isinstance(value, dict) else {}
                is_valid = any(str(parts.get(part) or "").strip() for part in ("province", "city", "district", "detail"))
            else:
                is_valid = bool(str(value or "").strip())
            if not is_valid:
                errors.append(f"{template.get('label') or key} 为必填字段")

        for key, item in merged_items.items():
            template = template_map.get(key) or {}
            field_type = str(item.get("type") or template.get("type") or "text").strip() or "text"
            if field_type != "select":
                continue
            options = item.get("options") if isinstance(item.get("options"), list) else template.get("options")
            options = [str(option).strip() for option in (options or []) if str(option).strip()]
            value = str(item.get("value") or "").strip()
            if value and options and value not in options:
                errors.append(f"{template.get('label') or item.get('label') or key} 不在标准词表内")

        if errors:
            raise ValueError("；".join(errors))

    def batch_update_visible(
        self,
        sample_keys: list[str],
        *,
        role: str,
        username: str,
        group_name: str,
        fields: dict[str, Any] | None = None,
        custom_metadata_json: list[dict[str, Any]] | str | None = None,
        metadata_templates: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        normalized_keys = [str(item or "").strip() for item in sample_keys if str(item or "").strip()]
        if not normalized_keys:
            raise ValueError("未选择样本")
        allowed_fields = {
            "sample_source",
            "collection_date",
            "serotype_result",
            "mlst_st",
            "gender",
            "country",
            "host_info",
            "sequencing_method",
            "note",
        }
        field_updates = {
            key: str(value or "").strip()
            for key, value in (fields or {}).items()
            if key in allowed_fields and str(value or "").strip()
        }
        incoming_items = _parse_metadata_items(custom_metadata_json) if isinstance(custom_metadata_json, str) else (
            [
                item for item in (custom_metadata_json or [])
                if isinstance(item, dict)
            ]
            if custom_metadata_json is not None else []
        )
        update_map: dict[str, dict[str, Any]] = {}
        for item in incoming_items:
            key = str(item.get("key") or "").strip()
            if not key:
                continue
            normalized = {
                "key": key,
                "label": str(item.get("label") or key).strip(),
                "type": str(item.get("type") or "text").strip() or "text",
                "options": [str(option).strip() for option in (item.get("options") or []) if str(option).strip()]
                if isinstance(item.get("options"), list)
                else [],
                "value": (
                    {
                        "province": str((item.get("value") or {}).get("province") or "").strip(),
                        "city": str((item.get("value") or {}).get("city") or "").strip(),
                        "district": str((item.get("value") or {}).get("district") or "").strip(),
                        "detail": str((item.get("value") or {}).get("detail") or "").strip(),
                    }
                    if str(item.get("type") or "text").strip() == "location"
                    else str(item.get("value") or "").strip()
                ),
            }
            if normalized["type"] == "location":
                if not any(str(part).strip() for part in normalized["value"].values()):
                    continue
            elif not str(normalized["value"] or "").strip():
                continue
            update_map[key] = normalized
        if not update_map and not field_updates:
            raise ValueError("没有可批量更新的主档字段")
        if update_map:
            self.validate_metadata_items(list(update_map.values()), partial=True)

        updated_count = 0
        for sample_key in normalized_keys:
            record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
            if not self._can_edit_record(record, role=role, username=username):
                continue
            existing_items = {
                str(item.get("key") or "").strip(): item
                for item in _parse_metadata_items(record.get("custom_metadata_json"))
                if isinstance(item, dict) and str(item.get("key") or "").strip()
            }
            for key, item in update_map.items():
                existing_items[key] = item
            self.store.update_sample_library_record(
                record["sample_key"],
                **field_updates,
                custom_metadata_json=json.dumps(list(existing_items.values()), ensure_ascii=False) if update_map else None,
            )
            updated_count += 1
        if metadata_templates is not None:
            normalized_templates = self._build_shared_metadata_templates(metadata_templates)
            self.store.upsert_sample_library_metadata_templates(normalized_templates)
        return {
            "updated_count": updated_count,
            "selected_count": len(normalized_keys),
            "updated_fields": sorted(field_updates.keys()),
            "updated_metadata_keys": sorted(update_map.keys()),
        }

    def update_visible(
        self,
        sample_key: str,
        *,
        role: str,
        username: str,
        group_name: str,
        genome_id: str | None = None,
        pathogen_type: str | None = None,
        sample_alias: str | None = None,
        taxid: str | None = None,
        mlst_st: str | None = None,
        serotype_result: str | None = None,
        resistance_gene_hits: str | None = None,
        virulence_gene_hits: str | None = None,
        resistance_mge_hits: str | None = None,
        virulence_mge_hits: str | None = None,
        description: str | None = None,
        sample_source: str | None = None,
        collection_date: str | None = None,
        gender: str | None = None,
        country: str | None = None,
        host_info: str | None = None,
        location_json: str | None = None,
        sample_type: str | None = None,
        sequencing_method: str | None = None,
        genome_length: str | None = None,
        note: str | None = None,
        visibility_scope: str | None = None,
        custom_metadata_json: list[dict[str, str]] | str | None = None,
        metadata_templates: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
        if not self._can_edit_record(record, role=role, username=username):
            raise PermissionError("当前用户无权修改此样本")
        metadata_json = None
        if custom_metadata_json is not None:
            if isinstance(custom_metadata_json, str):
                normalized_metadata = _normalize_fixed_metadata_items(_parse_metadata_items(custom_metadata_json))
                self.validate_metadata_items(normalized_metadata)
                metadata_json = json.dumps(normalized_metadata, ensure_ascii=False)
            else:
                normalized_metadata = [
                    {
                        "key": str(item.get("key") or "").strip(),
                        "label": str(item.get("label") or item.get("key") or "").strip(),
                        "type": str(item.get("type") or "text").strip() or "text",
                        "options": [
                            str(option).strip()
                            for option in (item.get("options") or [])
                            if str(option).strip()
                        ] if isinstance(item.get("options"), list) else [],
                        "value": (
                            {
                                "province": str((item.get("value") or {}).get("province") or "").strip(),
                                "city": str((item.get("value") or {}).get("city") or "").strip(),
                                "district": str((item.get("value") or {}).get("district") or "").strip(),
                                "detail": str((item.get("value") or {}).get("detail") or "").strip(),
                            }
                            if str(item.get("type") or "text").strip() == "location"
                            else str(item.get("value") or "").strip()
                        ),
                    }
                    for item in custom_metadata_json
                    if isinstance(item, dict) and (
                        str(item.get("key") or "").strip()
                        or str(item.get("label") or "").strip()
                        or str(item.get("value") or "").strip()
                        or (isinstance(item.get("value"), dict) and any(str(v).strip() for v in item.get("value").values()))
                    )
                ]
                normalized_metadata = _normalize_fixed_metadata_items(normalized_metadata)
                self.validate_metadata_items(normalized_metadata)
                metadata_json = json.dumps(normalized_metadata, ensure_ascii=False)
        updated = self.store.update_sample_library_record(
            record["sample_key"],
            genome_id=genome_id,
            pathogen_type=_normalize_pathogen_type(pathogen_type),
            sample_alias=sample_alias,
            taxid=taxid,
            mlst_st=mlst_st,
            serotype_result=serotype_result,
            resistance_gene_hits=resistance_gene_hits,
            virulence_gene_hits=virulence_gene_hits,
            resistance_mge_hits=resistance_mge_hits,
            virulence_mge_hits=virulence_mge_hits,
            description=description,
            sample_source=sample_source,
            collection_date=collection_date,
            gender=gender,
            country=country,
            host_info=host_info,
            location_json=location_json,
            sample_type=sample_type,
            sequencing_method=sequencing_method,
            genome_length=genome_length,
            note=note,
            visibility_scope=visibility_scope,
            custom_metadata_json=metadata_json,
        )
        if metadata_templates is not None:
            normalized_templates = self._build_shared_metadata_templates(metadata_templates)
            self.store.upsert_sample_library_metadata_templates(normalized_templates)
        return self.get_visible(updated["sample_key"], role=role, username=username, group_name=group_name)

    def analyze_visible(
        self,
        sample_key: str,
        *,
        role: str,
        username: str,
        group_name: str,
        thread: int = 6,
        skip_serotype: bool = False,
        run_pipeline: bool = True,
    ) -> dict[str, Any]:
        record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
        if not self._can_edit_record(record, role=role, username=username):
            raise PermissionError("当前用户无权分析此样本")
        fasta_path = Path(str(record.get("final_fasta_path") or "").strip()).expanduser().resolve()
        if not fasta_path.is_file():
            raise ValueError(f"final.fasta 不存在: {fasta_path}")

        sample_name = _safe_analysis_sample_name(record.get("sample_name") or fasta_path.stem)
        run_root = analysis_run_root(self.store.project_root, record, username=username)
        run_root.mkdir(parents=True, exist_ok=True)
        stats = _read_fasta_stats(fasta_path)
        analysis_context = self._build_fasta_analysis_context(
            fasta_path=fasta_path,
            skip_serotype=skip_serotype,
        )
        output_dir = run_root / "fasta_only"
        analysis_result: dict[str, Any] = {
            "mode": "fasta",
            "status": "basic_completed",
            "sample_name": sample_name,
            "fasta_path": str(fasta_path),
            "output_dir": str(output_dir),
            "stats": stats,
            "pipeline": {},
            "analysis_signature": analysis_context.get("signature", ""),
            "analysis_context": analysis_context,
        }

        if run_pipeline:
            current_signature_payload = analysis_context.get("signature_payload") if isinstance(analysis_context.get("signature_payload"), dict) else {}
            previous_run = self._find_matching_fasta_analysis_run(
                record=record,
                run_root=run_root,
                signature=str(analysis_context.get("signature") or ""),
                semantic_signature=_semantic_analysis_signature(current_signature_payload),
                analysis_context=analysis_context,
            )
            if previous_run:
                previous_output_dir = previous_run["output_dir"]
                if previous_output_dir.resolve() != output_dir.resolve():
                    if output_dir.exists():
                        shutil.rmtree(output_dir)
                    shutil.copytree(previous_output_dir, output_dir)
                    provenance_path = output_dir / "fasta_only_provenance.json"
                    if not provenance_path.is_file():
                        provenance_path = self._write_fasta_analysis_provenance(
                            output_dir=output_dir,
                            analysis_context=analysis_context,
                            command=[],
                            thread=thread,
                            skip_serotype=skip_serotype,
                            completed=None,
                        )
                    log_path = output_dir / "sample_database_analysis.log"
                    self._write_fasta_analysis_index(
                        run_root=run_root,
                        output_dir=output_dir,
                        analysis_context=analysis_context,
                        provenance_path=provenance_path,
                        log_path=log_path,
                    )
                    previous_run = {
                        **previous_run,
                        "output_dir": output_dir,
                        "provenance_path": provenance_path,
                        "log_path": log_path,
                    }
                else:
                    output_dir = previous_output_dir
                exact_match = _metadata_value(record, "analysis_signature") == str(analysis_context.get("signature") or "") or previous_run.get("signature") == str(analysis_context.get("signature") or "")
                analysis_result["output_dir"] = str(output_dir)
                analysis_result["status"] = "skipped_unchanged"
                analysis_result["skip_reason"] = "脚本、输入 FASTA、数据库索引与关键软件版本未变化" if exact_match else "FASTA、pipeline、索引、参考库和软件版本未变化，仅管理层代码变化"
                analysis_result["pipeline"] = {
                    "skipped": True,
                    "returncode": 0,
                    "reason": analysis_result["skip_reason"],
                    "log_path": str(previous_run.get("log_path") or ""),
                    "provenance_path": str(previous_run.get("provenance_path") or ""),
                    "env_name": analysis_context.get("runtime", {}).get("env_name", ""),
                    "python": analysis_context.get("runtime", {}).get("python", ""),
                    "software_versions": analysis_context.get("software_versions", {}),
                }
                analysis_result.update(self._collect_pipeline_result(output_dir))
            else:
                mismatch_details = self._fasta_analysis_mismatch_details(
                    run_root=run_root,
                    current_signature_payload=current_signature_payload,
                )
                partial_base_run = self._find_latest_completed_fasta_analysis_run(record=record, run_root=run_root)
                partial_plan = self._build_partial_rerun_plan(mismatch_details)
                if (
                    partial_base_run
                    and (partial_plan or not mismatch_details)
                    and self._needs_serotype_refresh(partial_base_run["output_dir"], analysis_context)
                    and "serotype_only" not in partial_plan
                ):
                    partial_plan = [*partial_plan, "serotype_only"]
                if partial_plan and partial_base_run:
                    previous_output_dir = partial_base_run["output_dir"]
                    if previous_output_dir.resolve() != output_dir.resolve():
                        if output_dir.exists():
                            shutil.rmtree(output_dir)
                        shutil.copytree(previous_output_dir, output_dir)
                    pipeline_result = self._run_partial_rerun_plan(
                        output_dir=output_dir,
                        thread=thread,
                        skip_serotype=skip_serotype,
                        analysis_context=analysis_context,
                        plan=partial_plan,
                    )
                    analysis_result["pipeline"] = pipeline_result
                    analysis_result["status"] = "completed" if pipeline_result.get("returncode") == 0 else "pipeline_failed"
                    if pipeline_result.get("returncode") == 0:
                        analysis_result["skip_reason"] = str(pipeline_result.get("reason") or "")
                        analysis_result.update(self._collect_pipeline_result(output_dir))
                else:
                    if output_dir.exists():
                        shutil.rmtree(output_dir)
                    pipeline_result = self._run_fasta_pipeline(
                        fasta_path=fasta_path,
                        output_dir=output_dir,
                        thread=thread,
                        skip_serotype=skip_serotype,
                        analysis_context=analysis_context,
                    )
                    analysis_result["pipeline"] = pipeline_result
                    analysis_result["status"] = "completed" if pipeline_result.get("returncode") == 0 else "pipeline_failed"
                    if pipeline_result.get("returncode") == 0:
                        analysis_result.update(self._collect_pipeline_result(output_dir))

        metadata_items = self._build_analysis_metadata(record, analysis_result)
        result_fields = self._build_analysis_record_fields(record, analysis_result)
        updated = self.store.update_sample_library_record(
            record["sample_key"],
            **result_fields,
            custom_metadata_json=json.dumps(metadata_items, ensure_ascii=False),
        )
        return {
            "status": analysis_result["status"],
            "sample": self.get_visible(updated["sample_key"], role=role, username=username, group_name=group_name),
            "analysis": analysis_result,
            "updated_fields": sorted(result_fields.keys()) + ["custom_metadata_json"],
        }

    def preview_fasta_analysis(
        self,
        sample_key: str,
        *,
        role: str,
        username: str,
        group_name: str,
        skip_serotype: bool = False,
    ) -> dict[str, Any]:
        record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
        if not self._can_edit_record(record, role=role, username=username):
            raise PermissionError("当前用户无权分析此样本")
        fasta_path = Path(str(record.get("final_fasta_path") or "").strip()).expanduser().resolve()
        if not fasta_path.is_file():
            return {
                "sample_key": sample_key,
                "sample_name": record.get("sample_name") or "",
                "decision": "blocked",
                "will_skip": False,
                "will_run": False,
                "reason": f"final.fasta 不存在: {fasta_path}",
                "details": [],
            }
        sample_name = _safe_analysis_sample_name(record.get("sample_name") or fasta_path.stem)
        run_root = analysis_run_root(self.store.project_root, record, username=username)
        analysis_context = self._build_fasta_analysis_context(
            fasta_path=fasta_path,
            skip_serotype=skip_serotype,
        )
        signature = str(analysis_context.get("signature") or "")
        semantic_signature = _semantic_analysis_signature(analysis_context.get("signature_payload"))
        previous_run = self._find_matching_fasta_analysis_run(
            record=record,
            run_root=run_root,
            signature=signature,
            semantic_signature=semantic_signature,
            analysis_context=analysis_context,
        )
        if previous_run:
            exact_match = _metadata_value(record, "analysis_signature") == signature or previous_run.get("signature") == signature
            return {
                "sample_key": sample_key,
                "sample_name": record.get("sample_name") or sample_name,
                "decision": "skip",
                "will_skip": True,
                "will_run": False,
                "reason": "完整分析签名一致，可跳过重复分析" if exact_match else "FASTA、pipeline、索引、参考库和软件版本未变化，仅管理层代码变化，可跳过重复分析",
                "output_dir": str(previous_run.get("output_dir") or ""),
                "provenance_path": str(previous_run.get("provenance_path") or ""),
                "details": [
                    "输入 FASTA 指纹一致",
                    "分析 pipeline 与关键数据库资源未变化",
                    "已有可复用的 fasta_only_provenance.json",
                ],
            }
        details = []
        if _metadata_value(record, "analysis_status") != "completed":
            details.append("当前样本没有已完成的 FASTA 分析记录")
        if not _metadata_value(record, "analysis_output_dir"):
            details.append("样本主档缺少 analysis_output_dir")
        if not (run_root / "fasta_only_latest.json").is_file():
            details.append("未找到 fasta_only_latest.json 索引")
        mismatch_details = self._fasta_analysis_mismatch_details(
            run_root=run_root,
            current_signature_payload=analysis_context.get("signature_payload") if isinstance(analysis_context.get("signature_payload"), dict) else {},
        )
        partial_plan = self._build_partial_rerun_plan(mismatch_details)
        partial_base_run = self._find_latest_completed_fasta_analysis_run(record=record, run_root=run_root)
        needs_serotype_refresh = bool(partial_base_run and self._needs_serotype_refresh(partial_base_run["output_dir"], analysis_context))
        if needs_serotype_refresh and (partial_plan or not mismatch_details) and "serotype_only" not in partial_plan:
            partial_plan = [*partial_plan, "serotype_only"]
            mismatch_details = [*mismatch_details, "已有 FASTA 分析输出缺少可用血清型结果"]
        if partial_plan and partial_base_run:
            return {
                "sample_key": sample_key,
                "sample_name": record.get("sample_name") or sample_name,
                "decision": "partial",
                "will_skip": False,
                "will_run": True,
                "reason": self._partial_rerun_reason(partial_plan),
                "details": mismatch_details + [self._partial_rerun_detail(partial_plan)],
                "current_signature": signature,
            }
        details.extend([item for item in mismatch_details if item not in details])
        if not details:
            details.append("已有结果签名与当前 FASTA、pipeline、索引、参考库或软件版本不一致")
        reason = "未找到可复用的同签名分析结果，点击分析会重新运行 pipeline"
        if mismatch_details:
            reason = "；".join(mismatch_details[:3])
        return {
            "sample_key": sample_key,
            "sample_name": record.get("sample_name") or sample_name,
            "decision": "run",
            "will_skip": False,
            "will_run": True,
            "reason": reason,
            "details": details,
            "current_signature": signature,
        }

    def preview_batch_fasta_analysis(
        self,
        sample_keys: list[str],
        *,
        role: str,
        username: str,
        group_name: str,
        skip_serotype: bool = False,
    ) -> dict[str, Any]:
        unique_keys = list(dict.fromkeys([str(item or "").strip() for item in sample_keys if str(item or "").strip()]))
        if not unique_keys:
            raise ValueError("请先选择至少一个可分析样本")

        items: list[dict[str, Any]] = []
        for sample_key in unique_keys:
            try:
                preview = self.preview_fasta_analysis(
                    sample_key,
                    role=role,
                    username=username,
                    group_name=group_name,
                    skip_serotype=skip_serotype,
                )
            except PermissionError as exc:
                record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
                preview = {
                    "sample_key": sample_key,
                    "sample_name": record.get("sample_name") or sample_key,
                    "decision": "blocked",
                    "will_skip": False,
                    "will_run": False,
                    "reason": str(exc),
                    "details": [],
                }
            items.append(preview)

        skip_items = [item for item in items if item.get("decision") == "skip"]
        partial_items = [item for item in items if item.get("decision") == "partial"]
        run_items = [item for item in items if item.get("decision") == "run"]
        blocked_items = [item for item in items if item.get("decision") == "blocked"]
        if blocked_items:
            decision = "blocked"
            reason = f"{len(blocked_items)} 个样本暂时不能分析，请先处理 FASTA 路径或权限问题"
        elif run_items:
            decision = "confirm"
            reason = f"{len(run_items)} 个样本需要重新运行 pipeline，{len(partial_items)} 个样本只需局部刷新，{len(skip_items)} 个样本预计可跳过"
        elif partial_items:
            decision = "confirm"
            reason = f"{len(partial_items)} 个样本只需局部刷新，{len(skip_items)} 个样本预计可跳过"
        else:
            decision = "skip"
            reason = "所选样本均已有可复用分析结果，启动后将快速跳过重复分析"

        return {
            "decision": decision,
            "total": len(items),
            "will_skip_count": len(skip_items),
            "will_partial_count": len(partial_items),
            "will_run_count": len(run_items),
            "blocked_count": len(blocked_items),
            "requires_confirmation": not blocked_items,
            "reason": reason,
            "items": items,
        }

    def _resolve_fasta_pipeline_runtime(self) -> dict[str, Any]:
        app_root = Path(__file__).resolve().parent.parent
        pipeline_env = str(os.environ.get("NM_FASTA_PIPELINE_ENV") or "nm_fasta_pipeline").strip() or "nm_fasta_pipeline"
        explicit_python = str(os.environ.get("NM_FASTA_PIPELINE_PYTHON") or "").strip()
        conda_bin = os.environ.get("NM_CONDA_BIN") or shutil.which("conda") or shutil.which("mamba") or ""
        conda_base = (
            Path(conda_bin).expanduser().resolve().parents[1]
            if conda_bin and Path(conda_bin).expanduser().is_file()
            else Path(os.environ.get("NM_CONDA_ROOT", "/opt/conda")).expanduser()
        )
        env_prefix = Path(os.environ.get("NM_FASTA_PIPELINE_PREFIX") or conda_base / "envs" / pipeline_env).expanduser()
        env_python = Path(explicit_python).expanduser() if explicit_python else env_prefix / "bin" / "python"
        if env_python.is_file():
            python_command = [str(env_python)]
            env_bin = str(env_prefix / "bin")
        elif conda_bin and Path(conda_bin).expanduser().is_file():
            python_command = [str(Path(conda_bin).expanduser()), "run", "--no-capture-output", "-n", pipeline_env, "python"]
            env_bin = ""
        else:
            python_command = [sys.executable]
            env_bin = ""
        env = {
            **os.environ,
            "PYTHONDONTWRITEBYTECODE": "1",
            "NM_FASTA_PIPELINE_ENV": pipeline_env,
            "SHELL": "/bin/bash",
        }
        python_path_entries = [str(app_root)]
        existing_python_path = env.get("PYTHONPATH", "")
        if existing_python_path:
            python_path_entries.append(existing_python_path)
        env["PYTHONPATH"] = os.pathsep.join(python_path_entries)
        if env_bin:
            env["CONDA_PREFIX"] = str(env_prefix)
            env["CONDA_DEFAULT_ENV"] = pipeline_env
            env["PATH"] = os.pathsep.join([env_bin, env.get("PATH", "")])
        return {
            "env_name": pipeline_env,
            "env_prefix": str(env_prefix),
            "env_bin": env_bin,
            "python_command": python_command,
            "python": python_command[-1] if python_command else "",
            "env": env,
            "app_root": str(app_root),
        }

    def _collect_fasta_software_versions(self, runtime: dict[str, Any]) -> dict[str, Any]:
        cache_key = json.dumps(
            {
                "env_name": runtime.get("env_name", ""),
                "env_prefix": runtime.get("env_prefix", ""),
                "python_command": runtime.get("python_command", []),
                "path": (runtime.get("env") or {}).get("PATH", "") if isinstance(runtime.get("env"), dict) else "",
            },
            ensure_ascii=False,
            sort_keys=True,
        )
        cache = getattr(self, "_fasta_software_versions_cache", {})
        if isinstance(cache, dict) and cache_key in cache:
            return cache[cache_key]
        env = runtime.get("env") if isinstance(runtime.get("env"), dict) else os.environ.copy()
        versions = {
            "python": _command_version([*(runtime.get("python_command") or [sys.executable]), "--version"], env),
        }
        for name, command in FASTA_ONLY_SOFTWARE_VERSION_COMMANDS.items():
            versions[name] = _command_version(command, env)
        if not isinstance(cache, dict):
            cache = {}
        cache[cache_key] = versions
        setattr(self, "_fasta_software_versions_cache", cache)
        return versions

    def _build_fasta_analysis_context(self, *, fasta_path: Path, skip_serotype: bool) -> dict[str, Any]:
        def static_fingerprint(path: Path) -> dict[str, Any]:
            cache_key = _path_fingerprint_cache_key(path)
            if cache_key is None:
                return _path_fingerprint(path)
            cache = getattr(self, "_path_fingerprint_cache", None)
            if not isinstance(cache, dict):
                cache = {}
            cached = cache.get(cache_key)
            if isinstance(cached, dict):
                return dict(cached)
            fingerprint = _path_fingerprint(path)
            cache[cache_key] = dict(fingerprint)
            setattr(self, "_path_fingerprint_cache", cache)
            return fingerprint

        runtime = self._resolve_fasta_pipeline_runtime()
        delivery_root = Path(os.environ.get("NM_FASTA_DELIVERY_ROOT") or FASTA_ONLY_DELIVERY_ROOT).expanduser()
        pubmlst_index = Path(os.environ.get("NM_PUBMLST_BLAST_INDEX") or FASTA_ONLY_PUBMLST_BLAST_INDEX).expanduser()
        cgmlst_profiles = Path(
            os.environ.get("NM_CGMLST_V3_PROFILES")
            or Path(__file__).resolve().parent.parent / "bigsdb.txt"
        ).expanduser()
        pipeline_script = Path(__file__).resolve().parent / "pipeline" / "run_nm_fasta_pipeline.py"
        serotype_runner = Path(__file__).resolve().parent / "pipeline" / "run_nm_serotype.py"
        meningotype_env_name = str(os.environ.get("NM_MENINGOTYPE_ENV") or "meningotype").strip() or "meningotype"
        meningotype_prefix = Path(
            os.environ.get("NM_MENINGOTYPE_PREFIX")
            or Path(os.environ.get("NM_CONDA_ROOT", "/opt/conda")).expanduser() / "envs" / meningotype_env_name
        ).expanduser()
        checkm2_env_name = str(os.environ.get("NM_CHECKM2_ENV") or "checkm2").strip() or "checkm2"
        checkm2_prefix = Path(
            os.environ.get("NM_CHECKM2_PREFIX")
            or Path(os.environ.get("NM_CONDA_ROOT", "/opt/conda")).expanduser() / "envs" / checkm2_env_name
        ).expanduser()
        checkm2_bin = Path(os.environ.get("NM_CHECKM2_BIN", str(checkm2_prefix / "bin" / "checkm2"))).expanduser()
        checkm2_db = Path(str(os.environ.get("NM_CHECKM2_DB") or os.environ.get("CHECKM2DB") or "")).expanduser()
        delivery_resources = {
            "delivery_root": static_fingerprint(delivery_root),
            "nm_ref_fasta": static_fingerprint(Path(os.environ.get("NM_REF_FASTA", str(delivery_root / "database" / "NMref" / "ref.fna")))),
            "nm_ref_gff": static_fingerprint(Path(os.environ.get("NM_REF_GFF", str(delivery_root / "database" / "NMref" / "genomic.gff")))),
            "vfdb_meta": static_fingerprint(Path(os.environ.get("META_VF_META_TABLE", str(delivery_root / "database" / "vfdb" / "VFs_meta.tsv")))),
            "card_sequences": static_fingerprint(Path(os.environ.get("META_CARD_SEQUENCES", str(delivery_root / "database" / "card" / "sequences")))),
            "nm_amr_site_table": static_fingerprint(Path(os.environ.get("NM_AMR_SITE_TABLE", str(delivery_root / "database" / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv")))),
        }
        software_versions = self._collect_fasta_software_versions(runtime)
        signature_payload = {
            "provenance_version": FASTA_ONLY_PROVENANCE_VERSION,
            "input_fasta": _path_fingerprint(fasta_path),
            "skip_serotype": bool(skip_serotype),
            "pipeline_steps": FASTA_ONLY_STEP_PLAN,
            "pipeline_module": FASTA_ONLY_PIPELINE_MODULE,
            "pipeline_script": static_fingerprint(pipeline_script),
            "serotype_runner": static_fingerprint(serotype_runner),
            "meningotype_env": {
                "env_name": meningotype_env_name,
                "prefix": str(meningotype_prefix),
                "python": static_fingerprint(meningotype_prefix / "bin" / "python"),
                "meningotype": static_fingerprint(meningotype_prefix / "bin" / "meningotype"),
                "blastn": static_fingerprint(meningotype_prefix / "bin" / "blastn"),
                "blastx": static_fingerprint(meningotype_prefix / "bin" / "blastx"),
                "mlst": static_fingerprint(meningotype_prefix / "bin" / "mlst"),
                "isPcr": static_fingerprint(meningotype_prefix / "bin" / "isPcr"),
            },
            "checkm2_env": {
                "enabled": str(os.environ.get("NM_CHECKM2_ENABLED", "1")).strip(),
                "env_name": checkm2_env_name,
                "prefix": str(checkm2_prefix),
                "checkm2": static_fingerprint(checkm2_bin),
                "database": static_fingerprint(checkm2_db) if str(checkm2_db) != "." else {"path": "", "exists": False},
            },
            "manager_script": static_fingerprint(Path(__file__)),
            "pubmlst_blast_index": static_fingerprint(pubmlst_index),
            "cgmlst_v3_profiles": static_fingerprint(cgmlst_profiles),
            "delivery_resources": delivery_resources,
            "software_versions": {
                name: {
                    "returncode": payload.get("returncode"),
                    "version": payload.get("version"),
                }
                for name, payload in software_versions.items()
                if isinstance(payload, dict)
            },
        }
        return {
            "signature": _json_signature(signature_payload),
            "signature_payload": signature_payload,
            "software_versions": software_versions,
            "runtime": {key: value for key, value in runtime.items() if key != "env"},
            "delivery_root": str(delivery_root),
            "pubmlst_blast_index": str(pubmlst_index),
            "pipeline_steps": FASTA_ONLY_STEP_PLAN,
        }

    def _write_fasta_analysis_provenance(
        self,
        *,
        output_dir: Path,
        analysis_context: dict[str, Any],
        command: list[str],
        thread: int,
        skip_serotype: bool,
        completed: subprocess.CompletedProcess[str] | None = None,
    ) -> Path:
        output_dir.mkdir(parents=True, exist_ok=True)
        provenance_path = output_dir / "fasta_only_provenance.json"
        payload = {
            "provenance_version": FASTA_ONLY_PROVENANCE_VERSION,
            "created_at": self._now(),
            "analysis_signature": analysis_context.get("signature", ""),
            "command": command,
            "requested_thread": int(thread or 1),
            "skip_serotype": bool(skip_serotype),
            "runtime": analysis_context.get("runtime", {}),
            "software_versions": analysis_context.get("software_versions", {}),
            "signature_payload": analysis_context.get("signature_payload", {}),
        }
        if completed is not None:
            payload["returncode"] = completed.returncode
            payload["stdout_tail"] = (completed.stdout or "")[-4000:]
            payload["stderr_tail"] = (completed.stderr or "")[-4000:]
        pubmlst_stats_path = output_dir / "pubmlst_exact_prefilter_stats.json"
        if pubmlst_stats_path.is_file():
            try:
                payload["pubmlst_exact_prefilter"] = json.loads(pubmlst_stats_path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                pass
        provenance_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
        return provenance_path

    def _write_fasta_analysis_index(
        self,
        *,
        run_root: Path,
        output_dir: Path,
        analysis_context: dict[str, Any],
        provenance_path: Path,
        log_path: Path,
    ) -> Path:
        run_root.mkdir(parents=True, exist_ok=True)
        index_path = run_root / "fasta_only_latest.json"
        index_path.write_text(
            json.dumps(
                {
                    "updated_at": self._now(),
                    "analysis_signature": str(analysis_context.get("signature") or ""),
                    "output_dir": str(output_dir),
                    "provenance_path": str(provenance_path),
                    "log_path": str(log_path),
                },
                ensure_ascii=False,
                indent=2,
            ),
            encoding="utf-8",
        )
        return index_path

    def _read_fasta_analysis_marker(self, path: Path) -> dict[str, Any]:
        try:
            payload = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            return {}
        if not isinstance(payload, dict):
            return {}
        output_dir = Path(str(payload.get("output_dir") or path.parent)).expanduser()
        provenance_path = Path(str(payload.get("provenance_path") or path)).expanduser()
        log_path = Path(str(payload.get("log_path") or output_dir / "sample_database_analysis.log")).expanduser()
        if not output_dir.is_dir():
            return {}
        provenance_payload: dict[str, Any] = payload
        if provenance_path.is_file() and provenance_path.resolve() != path.resolve():
            try:
                loaded = json.loads(provenance_path.read_text(encoding="utf-8"))
                if isinstance(loaded, dict):
                    provenance_payload = loaded
            except Exception:
                provenance_payload = payload
        signature_payload = provenance_payload.get("signature_payload") if isinstance(provenance_payload.get("signature_payload"), dict) else {}
        return {
            "signature": str(payload.get("analysis_signature") or ""),
            "semantic_signature": _semantic_analysis_signature(signature_payload),
            "signature_payload": signature_payload,
            "output_dir": output_dir.resolve(),
            "provenance_path": provenance_path.resolve() if provenance_path.exists() else provenance_path,
            "log_path": log_path.resolve() if log_path.exists() else log_path,
            "returncode": provenance_payload.get("returncode"),
        }

    def _is_reusable_fasta_analysis_marker(self, marker: dict[str, Any]) -> bool:
        output_dir = marker.get("output_dir")
        if not isinstance(output_dir, Path) or not output_dir.is_dir():
            return False
        returncode = marker.get("returncode")
        if returncode not in (None, "", 0, "0"):
            return False
        signature_payload = marker.get("signature_payload") if isinstance(marker.get("signature_payload"), dict) else {}
        require_serotype = not bool(signature_payload.get("skip_serotype"))
        return self._has_reusable_fasta_analysis_output(output_dir, require_serotype=require_serotype)

    def _fasta_analysis_mismatch_details(
        self,
        *,
        run_root: Path,
        current_signature_payload: dict[str, Any],
    ) -> list[str]:
        markers: list[dict[str, Any]] = []
        index_path = run_root / "fasta_only_latest.json"
        if index_path.is_file():
            marker = self._read_fasta_analysis_marker(index_path)
            if marker:
                markers.append(marker)
        if run_root.is_dir():
            for provenance_path in sorted(run_root.glob("*/fasta_only_provenance.json"), reverse=True):
                marker = self._read_fasta_analysis_marker(provenance_path)
                if marker:
                    markers.append(marker)
        seen = set()
        for marker in markers:
            payload = marker.get("signature_payload") if isinstance(marker.get("signature_payload"), dict) else {}
            if not payload:
                continue
            key = json.dumps(payload, ensure_ascii=False, sort_keys=True)
            if key in seen:
                continue
            seen.add(key)
            details = _fasta_signature_diff_details(payload, current_signature_payload)
            if details:
                return details
        return []

    def _find_matching_fasta_analysis_run(
        self,
        *,
        record: dict[str, Any],
        run_root: Path,
        signature: str,
        semantic_signature: str = "",
        analysis_context: dict[str, Any] | None = None,
    ) -> dict[str, Any] | None:
        if not signature:
            return None
        metadata_output_text = _metadata_value(record, "analysis_output_dir")
        metadata_provenance_text = _metadata_value(record, "analysis_provenance_path")
        metadata_log_text = _metadata_value(record, "analysis_log_path")
        metadata_output = Path(metadata_output_text).expanduser()
        metadata_provenance = Path(metadata_provenance_text).expanduser() if metadata_provenance_text else metadata_output / "fasta_only_provenance.json"
        metadata_log = Path(metadata_log_text).expanduser() if metadata_log_text else metadata_output / "sample_database_analysis.log"
        if (
            analysis_context
            and metadata_output_text
            and metadata_output.is_dir()
            and _metadata_value(record, "analysis_status") == "completed"
        ):
            repaired = self._repair_missing_fasta_analysis_provenance(
                record=record,
                run_root=run_root,
                output_dir=metadata_output,
                analysis_context=analysis_context,
            )
            if repaired and (repaired.get("signature") == signature or (semantic_signature and repaired.get("semantic_signature") == semantic_signature)):
                return repaired
        if (
            _metadata_value(record, "analysis_signature") == signature
            and _metadata_value(record, "analysis_status") == "completed"
            and metadata_output.is_dir()
        ):
            marker = {
                "signature": signature,
                "semantic_signature": semantic_signature,
                "signature_payload": analysis_context.get("signature_payload") if isinstance((analysis_context or {}).get("signature_payload"), dict) else {},
                "output_dir": metadata_output.resolve(),
                "provenance_path": metadata_provenance,
                "log_path": metadata_log,
            }
            if self._is_reusable_fasta_analysis_marker(marker):
                return marker
        if (
            semantic_signature
            and _metadata_value(record, "analysis_status") == "completed"
            and metadata_output.is_dir()
            and metadata_provenance.is_file()
        ):
            marker = self._read_fasta_analysis_marker(metadata_provenance)
            if marker.get("semantic_signature") == semantic_signature and self._is_reusable_fasta_analysis_marker(marker):
                return marker

        index_path = run_root / "fasta_only_latest.json"
        if index_path.is_file():
            marker = self._read_fasta_analysis_marker(index_path)
            if self._is_reusable_fasta_analysis_marker(marker) and (marker.get("signature") == signature or (semantic_signature and marker.get("semantic_signature") == semantic_signature)):
                return marker

        for provenance_path in sorted(run_root.glob("*/fasta_only_provenance.json"), key=lambda path: path.stat().st_mtime, reverse=True):
            marker = self._read_fasta_analysis_marker(provenance_path)
            if self._is_reusable_fasta_analysis_marker(marker) and (marker.get("signature") == signature or (semantic_signature and marker.get("semantic_signature") == semantic_signature)):
                return marker
        return None

    def _repair_missing_fasta_analysis_provenance(
        self,
        *,
        record: dict[str, Any],
        run_root: Path,
        output_dir: Path,
        analysis_context: dict[str, Any],
    ) -> dict[str, Any] | None:
        provenance_text = _metadata_value(record, "analysis_provenance_path")
        log_text = _metadata_value(record, "analysis_log_path")
        provenance_path = Path(provenance_text).expanduser() if provenance_text else output_dir / "fasta_only_provenance.json"
        log_path = Path(log_text).expanduser() if log_text else output_dir / "sample_database_analysis.log"
        if provenance_path.is_file() and log_path.is_file():
            return None
        require_serotype = not bool((analysis_context.get("signature_payload") or {}).get("skip_serotype"))
        if not self._has_reusable_fasta_analysis_output(output_dir, require_serotype=require_serotype):
            return None
        log_path.parent.mkdir(parents=True, exist_ok=True)
        if not log_path.is_file():
            log_path.write_text(
                "\n".join(
                    [
                        "$ repair-missing-fasta-analysis-provenance",
                        f"REPAIRED_AT={self._now()}",
                        f"SAMPLE={record.get('sample_name') or record.get('sample_key') or ''}",
                        f"OUTPUT_DIR={output_dir}",
                        f"ANALYSIS_SIGNATURE={analysis_context.get('signature', '')}",
                        "REASON=existing FASTA analysis outputs were present but provenance/log files were missing",
                        "",
                    ]
                ),
                encoding="utf-8",
            )
        if not provenance_path.is_file():
            provenance_path = self._write_fasta_analysis_provenance(
                output_dir=output_dir,
                analysis_context=analysis_context,
                command=["repair-missing-fasta-analysis-provenance"],
                thread=0,
                skip_serotype=bool((analysis_context.get("signature_payload") or {}).get("skip_serotype")),
                completed=None,
            )
        self._write_fasta_analysis_index(
            run_root=run_root,
            output_dir=output_dir,
            analysis_context=analysis_context,
            provenance_path=provenance_path,
            log_path=log_path,
        )
        return {
            "signature": str(analysis_context.get("signature") or ""),
            "semantic_signature": _semantic_analysis_signature(analysis_context.get("signature_payload")),
            "signature_payload": analysis_context.get("signature_payload") if isinstance(analysis_context.get("signature_payload"), dict) else {},
            "output_dir": output_dir.resolve(),
            "provenance_path": provenance_path.resolve() if provenance_path.exists() else provenance_path,
            "log_path": log_path.resolve() if log_path.exists() else log_path,
        }

    def _find_latest_completed_fasta_analysis_run(
        self,
        *,
        record: dict[str, Any],
        run_root: Path,
    ) -> dict[str, Any] | None:
        metadata_output_text = _metadata_value(record, "analysis_output_dir")
        metadata_provenance_text = _metadata_value(record, "analysis_provenance_path")
        metadata_log_text = _metadata_value(record, "analysis_log_path")
        metadata_output = Path(metadata_output_text).expanduser() if metadata_output_text else Path()
        if (
            metadata_output_text
            and metadata_output.is_dir()
            and _metadata_value(record, "analysis_status") == "completed"
        ):
            return {
                "output_dir": metadata_output.resolve(),
                "provenance_path": Path(metadata_provenance_text).expanduser() if metadata_provenance_text else metadata_output / "fasta_only_provenance.json",
                "log_path": Path(metadata_log_text).expanduser() if metadata_log_text else metadata_output / "sample_database_analysis.log",
            }
        index_path = run_root / "fasta_only_latest.json"
        if index_path.is_file():
            marker = self._read_fasta_analysis_marker(index_path)
            output_dir = marker.get("output_dir") if marker else None
            if marker and isinstance(output_dir, Path) and self._has_reusable_fasta_analysis_output(output_dir, require_serotype=False):
                return marker
        if run_root.is_dir():
            for provenance_path in sorted(run_root.glob("*/fasta_only_provenance.json"), key=lambda path: path.stat().st_mtime, reverse=True):
                marker = self._read_fasta_analysis_marker(provenance_path)
                output_dir = marker.get("output_dir") if marker else None
                if marker and isinstance(output_dir, Path) and self._has_reusable_fasta_analysis_output(output_dir, require_serotype=False):
                    return marker
        return None

    def _has_reusable_fasta_analysis_output(self, output_dir: Path, *, require_serotype: bool = False) -> bool:
        if not output_dir.is_dir():
            return False
        collected = self._collect_pipeline_result(output_dir)
        has_core_output = any(
            collected.get(key)
            for key in (
                "assemble_result_path",
                "mlst_result_path",
                "pubmlst_allele_best_path",
                "amr_mutation_result_path",
            )
        )
        if not has_core_output:
            return False
        if require_serotype and not self._has_reusable_serotype_output(output_dir):
            return False
        return True

    def _has_reusable_serotype_output(self, output_dir: Path) -> bool:
        for path in self._candidate_serotype_result_paths(output_dir):
            if self._serotype_result_is_reusable(path):
                return True
        return False

    def _candidate_serotype_result_paths(self, output_dir: Path) -> list[Path]:
        paths = sorted(output_dir.rglob("*_serotype_result.tsv"))
        primary: list[Path] = []
        secondary: list[Path] = []
        for path in paths:
            parts = set(path.parts)
            if {"staramr_result", "hits"}.intersection(parts):
                secondary.append(path)
                continue
            parent = path.parent
            if parent.parent.name == "fastq_analysis":
                primary.append(path)
            else:
                secondary.append(path)
        return [*primary, *secondary]

    def _serotype_result_is_reusable(self, path: Path) -> bool:
        rows = _read_tsv_dicts(path)
        if not rows:
            return False
        for row in rows:
            note = _first_value([row], ("注释", "note", "message", "error"))
            if "meningotype 未生成结果" in note:
                continue
            serogroup = _first_value([row], ("SEROGROUP", "血清型", "血清群", "serotype", "serogroup"))
            if self._looks_like_serotype_error(serogroup):
                continue
            if serogroup and serogroup.strip() not in {"", "-", "NA", "N/A", "nan", "None"}:
                return True
            for key in ("MLST", "PorA", "FetA", "PorB", "fHbp", "NHBA", "BAST", "ctrA"):
                value = str(row.get(key) or "").strip()
                if value and value not in {"-", "NA", "N/A", "nan", "None"} and not self._looks_like_serotype_error(value):
                    return True
        return False

    @staticmethod
    def _looks_like_serotype_error(value: str) -> bool:
        text = str(value or "").strip().lower()
        return bool(text) and (
            text.startswith("error:")
            or "check file exists" in text
            or "traceback" in text
            or "no such file" in text
        )

    def _needs_serotype_refresh(self, output_dir: Path, analysis_context: dict[str, Any]) -> bool:
        signature_payload = analysis_context.get("signature_payload") if isinstance(analysis_context.get("signature_payload"), dict) else {}
        if bool(signature_payload.get("skip_serotype")):
            return False
        if not self._has_reusable_fasta_analysis_output(output_dir, require_serotype=False):
            return False
        return not self._has_reusable_serotype_output(output_dir)

    def _build_partial_rerun_plan(self, mismatch_details: list[str]) -> list[str]:
        normalized = [str(item or "").strip() for item in mismatch_details if str(item or "").strip()]
        if not normalized:
            return []
        ignorable_pipeline_markers = {
            "FASTA 分析脚本 run_nm_fasta_pipeline.py 已变化",
            "分析步骤定义变化",
        }
        cgmlst_changed = "cgMLST v3 Profile 表变化" in normalized
        checkm2_changed = "CheckM2 完整性/污染率分析配置变化" in normalized
        if cgmlst_changed or checkm2_changed:
            normalized = [
                item for item in normalized
                if item not in ignorable_pipeline_markers
            ]
        elif "FASTA 分析脚本 run_nm_fasta_pipeline.py 已变化" in normalized:
            normalized = [item for item in normalized if item != "FASTA 分析脚本 run_nm_fasta_pipeline.py 已变化"]
            if not normalized:
                return ["pubmlst_only"]
        supported = {
            "PubMLST BLAST 索引变化": "pubmlst_only",
            "cgMLST v3 Profile 表变化": "cgmlst_only",
            "耐药位点判读表变化": "amr_site_only",
            "血清型分析脚本 run_nm_serotype.py 已变化": "serotype_only",
            "血清型分析环境变化": "serotype_only",
            "CheckM2 完整性/污染率分析配置变化": "checkm2_only",
        }
        plan: list[str] = []
        for item in normalized:
            step = supported.get(item)
            if not step:
                return []
            if step not in plan:
                plan.append(step)
        return plan

    def _partial_rerun_reason(self, plan: list[str]) -> str:
        labels = {
            "pubmlst_only": "PubMLST locus/allele 命中",
            "cgmlst_only": "cgMLST v3 分型",
            "amr_site_only": "耐药位点补充判读",
            "serotype_only": "血清群/型鉴定",
            "checkm2_only": "CheckM2 完整性/污染率",
        }
        parts = [labels[item] for item in plan if item in labels]
        return f"仅因{'、'.join(parts)}相关资源变化，将局部重跑对应步骤" if parts else "检测到可局部重跑的步骤"

    def _partial_rerun_detail(self, plan: list[str]) -> str:
        labels = {
            "pubmlst_only": "刷新 PubMLST allele 命中结果",
            "cgmlst_only": "基于现有 allele 命中刷新 cgMLST v3 结果",
            "amr_site_only": "刷新耐药位点判读结果",
            "serotype_only": "刷新血清型鉴定结果",
            "checkm2_only": "刷新 CheckM2 完整性/污染率",
        }
        parts = [labels[item] for item in plan if item in labels]
        return f"将复用现有 fasta_only 输出，只局部更新：{'、'.join(parts)}" if parts else "将复用现有输出执行局部更新"

    def _run_partial_rerun_plan(
        self,
        *,
        output_dir: Path,
        thread: int,
        skip_serotype: bool,
        analysis_context: dict[str, Any],
        plan: list[str],
    ) -> dict[str, Any]:
        log_path = output_dir / "sample_database_analysis.log"
        stdout_buffer = io.StringIO()
        stderr_buffer = io.StringIO()
        commands: list[list[str]] = []
        returncode = 0
        for step in plan:
            if step == "pubmlst_only":
                result = self._rerun_pubmlst_only_step(
                    output_dir=output_dir,
                    thread=thread,
                    analysis_context=analysis_context,
                    stdout_buffer=stdout_buffer,
                    stderr_buffer=stderr_buffer,
                )
                commands.extend(result.get("commands") or [])
                returncode = max(returncode, int(result.get("returncode") or 0))
            elif step == "cgmlst_only":
                result = self._rerun_cgmlst_only_step(
                    output_dir=output_dir,
                    stdout_buffer=stdout_buffer,
                    stderr_buffer=stderr_buffer,
                )
                commands.extend(result.get("commands") or [])
                returncode = max(returncode, int(result.get("returncode") or 0))
            elif step == "amr_site_only":
                result = self._rerun_amr_site_only_step(output_dir=output_dir, analysis_context=analysis_context, stdout_buffer=stdout_buffer, stderr_buffer=stderr_buffer)
                commands.extend(result.get("commands") or [])
                returncode = max(returncode, int(result.get("returncode") or 0))
            elif step == "serotype_only":
                result = self._rerun_serotype_only_step(
                    output_dir=output_dir,
                    thread=thread,
                    stdout_buffer=stdout_buffer,
                    stderr_buffer=stderr_buffer,
                )
                commands.extend(result.get("commands") or [])
                returncode = max(returncode, int(result.get("returncode") or 0))
            elif step == "checkm2_only":
                result = self._rerun_checkm2_only_step(
                    output_dir=output_dir,
                    thread=thread,
                    stdout_buffer=stdout_buffer,
                    stderr_buffer=stderr_buffer,
                )
                commands.extend(result.get("commands") or [])
                returncode = max(returncode, int(result.get("returncode") or 0))

        base_reason = self._partial_rerun_reason(plan)
        stdout_text = stdout_buffer.getvalue()
        stderr_text = stderr_buffer.getvalue()
        log_path.write_text(
            "\n".join(
                [*(["$ " + " ".join(command) for command in commands] or ["$ partial-rerun"]), f"PARTIAL_RERUN={','.join(plan)}", f"REASON={base_reason}", f"ANALYSIS_SIGNATURE={analysis_context.get('signature', '')}", "", "STDOUT:", stdout_text, "", "STDERR:", stderr_text]
            ),
            encoding="utf-8",
        )
        provenance_path = self._write_fasta_analysis_provenance(
            output_dir=output_dir,
            analysis_context=analysis_context,
            command=commands[0] if len(commands) == 1 else ["partial-rerun", *plan],
            thread=thread,
            skip_serotype=skip_serotype,
            completed=None,
        )
        run_root = output_dir.parent
        self._write_fasta_analysis_index(
            run_root=run_root,
            output_dir=output_dir,
            analysis_context=analysis_context,
            provenance_path=provenance_path,
            log_path=log_path,
        )
        return {
            "partial_rerun": ",".join(plan),
            "reason": base_reason,
            "returncode": returncode,
            "log_path": str(log_path),
            "provenance_path": str(provenance_path),
            "analysis_signature": str(analysis_context.get("signature") or ""),
            "env_name": analysis_context.get("runtime", {}).get("env_name", ""),
            "python": analysis_context.get("runtime", {}).get("python", ""),
            "software_versions": analysis_context.get("software_versions", {}),
            "stdout_tail": stdout_text[-4000:],
            "stderr_tail": stderr_text[-4000:],
        }

    def _rerun_pubmlst_only_step(
        self,
        *,
        output_dir: Path,
        thread: int,
        analysis_context: dict[str, Any],
        stdout_buffer: io.StringIO,
        stderr_buffer: io.StringIO,
    ) -> dict[str, Any]:
        from .pipeline.run_nm_fasta_pipeline import run_pubmlst_allele_blast

        target_loci = self._current_pubmlst_incremental_loci(analysis_context)
        command = [sys.executable, "-m", FASTA_ONLY_PIPELINE_MODULE, "--pubmlst-only", "-o", str(output_dir), "-t", str(max(1, min(int(thread or 6), 32)))]
        if target_loci:
            command.extend(["--target-loci", ",".join(target_loci)])
        returncode = 0
        try:
            with contextlib.redirect_stdout(stdout_buffer), contextlib.redirect_stderr(stderr_buffer):
                outputs = run_pubmlst_allele_blast(output_dir.resolve(), int(thread or 1), target_loci=target_loci or None)
            if not outputs:
                if target_loci:
                    stdout_buffer.write("PubMLST allele 局部重跑未发现需要刷新 nucleotide locus。\n")
                else:
                    stderr_buffer.write("PubMLST allele 局部重跑未生成结果文件。\n")
                    returncode = 1
        except Exception as exc:
            stderr_buffer.write(str(exc) + "\n")
            returncode = 1
        return {"returncode": returncode, "commands": [command], "target_loci": target_loci}

    def _rerun_cgmlst_only_step(
        self,
        *,
        output_dir: Path,
        stdout_buffer: io.StringIO,
        stderr_buffer: io.StringIO,
    ) -> dict[str, Any]:
        from .pipeline.run_nm_fasta_pipeline import run_nm_cgmlst_v3_typing

        command = ["partial-rerun", "cgmlst-only", "-o", str(output_dir)]
        hits_paths = sorted(output_dir.rglob("*.pubmlst_allele_hits.tsv"))
        if not hits_paths:
            stderr_buffer.write("cgMLST v3 局部刷新未找到已有 PubMLST allele 命中结果。\n")
            return {"returncode": 1, "commands": [command]}
        try:
            with contextlib.redirect_stdout(stdout_buffer), contextlib.redirect_stderr(stderr_buffer):
                outputs = run_nm_cgmlst_v3_typing(output_dir.resolve(), hits_paths=hits_paths)
            if not outputs:
                stderr_buffer.write("cgMLST v3 局部刷新未生成结果文件。\n")
                return {"returncode": 1, "commands": [command]}
        except Exception as exc:
            stderr_buffer.write(str(exc) + "\n")
            return {"returncode": 1, "commands": [command]}
        return {"returncode": 0, "commands": [command]}

    def _current_pubmlst_incremental_loci(self, analysis_context: dict[str, Any]) -> list[str]:
        signature_payload = analysis_context.get("signature_payload") if isinstance(analysis_context.get("signature_payload"), dict) else {}
        pubmlst_payload = signature_payload.get("pubmlst_blast_index") if isinstance(signature_payload.get("pubmlst_blast_index"), dict) else {}
        index_path = Path(str(pubmlst_payload.get("path") or analysis_context.get("pubmlst_blast_index") or "")).expanduser()
        try:
            index = json.loads(index_path.read_text(encoding="utf-8"))
        except Exception:
            return []
        if not index.get("incremental"):
            return []
        values = index.get("target_safe_names")
        if not isinstance(values, list):
            return []
        return [str(item or "").strip() for item in values if str(item or "").strip()]

    def _rerun_amr_site_only_step(
        self,
        *,
        output_dir: Path,
        analysis_context: dict[str, Any],
        stdout_buffer: io.StringIO,
        stderr_buffer: io.StringIO,
    ) -> dict[str, Any]:
        runtime = self._resolve_fasta_pipeline_runtime()
        python_command = list(runtime.get("python_command") or [sys.executable])
        env = runtime.get("env") if isinstance(runtime.get("env"), dict) else os.environ.copy()
        site_table = Path(os.environ.get("NM_AMR_SITE_TABLE") or FASTA_ONLY_DELIVERY_ROOT / "database" / "NM_mutate" / "neisseria_meningitidis_snp_amr_associations_literature_updated.csv").expanduser()
        script_path = Path(__file__).resolve().parent.parent / "scripts" / "check_neisseria_meningitidis_amr_sites.py"
        commands: list[list[str]] = []
        returncode = 0
        sample_dirs = [path for path in sorted((output_dir / "fastq_analysis").iterdir()) if path.is_dir()] if (output_dir / "fastq_analysis").is_dir() else []
        for sample_dir in sample_dirs:
            gbk_path = next(iter(sorted(sample_dir.glob("*_prokka/*.gbk"))), None) or (sample_dir / "tt.gbk" if (sample_dir / "tt.gbk").is_file() else None)
            if not gbk_path:
                stderr_buffer.write(f"{sample_dir.name}: 未找到可用于耐药位点判读的 GBK 文件。\n")
                returncode = 1
                continue
            output_path = sample_dir / f"{sample_dir.name}.neisseria_amr_calls.csv"
            command = [*python_command, str(script_path), str(gbk_path), "--site-table", str(site_table), "--output", str(output_path)]
            commands.append(command)
            completed = subprocess.run(command, env=env, text=True, capture_output=True)
            if completed.stdout:
                stdout_buffer.write(completed.stdout)
                if not completed.stdout.endswith("\n"):
                    stdout_buffer.write("\n")
            if completed.stderr:
                stderr_buffer.write(completed.stderr)
                if not completed.stderr.endswith("\n"):
                    stderr_buffer.write("\n")
            if completed.returncode != 0 or not output_path.is_file():
                returncode = 1
        if not sample_dirs:
            stderr_buffer.write("耐药位点局部重跑未找到 fastq_analysis 样本目录。\n")
            returncode = 1
        return {"returncode": returncode, "commands": commands}

    def _rerun_checkm2_only_step(
        self,
        *,
        output_dir: Path,
        thread: int,
        stdout_buffer: io.StringIO,
        stderr_buffer: io.StringIO,
    ) -> dict[str, Any]:
        from .pipeline.run_nm_fasta_pipeline import _run_checkm2_quality

        command = ["partial-rerun", "checkm2-only", "-o", str(output_dir), "-t", str(max(1, int(thread or 1)))]
        fastq_root = output_dir / "fastq_analysis"
        sample_dirs = [path for path in sorted(fastq_root.iterdir()) if path.is_dir()] if fastq_root.is_dir() else []
        if not sample_dirs:
            stderr_buffer.write("CheckM2 局部刷新未找到 fastq_analysis 样本目录。\n")
            return {"returncode": 1, "commands": [command]}

        returncode = 0
        original_cwd = Path.cwd()
        for sample_dir in sample_dirs:
            final_fasta = sample_dir / f"{sample_dir.name}.final.fasta"
            if not final_fasta.is_file():
                candidates = sorted(sample_dir.glob("*.final.fasta"))
                final_fasta = candidates[0] if candidates else final_fasta
            if not final_fasta.is_file():
                stderr_buffer.write(f"{sample_dir.name}: 未找到 *.final.fasta，无法刷新 CheckM2。\n")
                returncode = 1
                continue

            try:
                os.chdir(sample_dir)
                result = _run_checkm2_quality(sample_dir.name, final_fasta.resolve(), int(thread or 1))
            except Exception as exc:
                stderr_buffer.write(f"{sample_dir.name}: CheckM2 局部刷新失败: {exc}\n")
                returncode = 1
                continue
            finally:
                os.chdir(original_cwd)

            status = str(result.get("status") or "")
            completeness = str(result.get("completeness") or "").strip()
            contamination = str(result.get("contamination") or "").strip()
            if status != "completed" or not completeness or not contamination:
                stderr_buffer.write(f"{sample_dir.name}: CheckM2 未得到可回填的完整性/污染率，status={status or '-'}。\n")
                returncode = 1
                continue

            assemble_path = sample_dir / f"{sample_dir.name}.assemble.result.tsv"
            if not assemble_path.is_file():
                assemble_candidates = sorted(sample_dir.glob("*.assemble.result.tsv"))
                assemble_path = assemble_candidates[0] if assemble_candidates else assemble_path
            if not assemble_path.is_file():
                stderr_buffer.write(f"{sample_dir.name}: 未找到 assemble.result.tsv，无法回填 CheckM2 结果。\n")
                returncode = 1
                continue

            rows = []
            with assemble_path.open("r", encoding="utf-8-sig", errors="replace", newline="") as handle:
                reader = csv.DictReader(handle, delimiter="\t")
                fieldnames = list(reader.fieldnames or [])
                for column in ("污染率", "完整性"):
                    if column not in fieldnames:
                        fieldnames.append(column)
                for row in reader:
                    row["污染率"] = contamination
                    row["完整性"] = completeness
                    rows.append(row)
            if not rows:
                stderr_buffer.write(f"{sample_dir.name}: assemble.result.tsv 为空，无法回填 CheckM2 结果。\n")
                returncode = 1
                continue
            with assemble_path.open("w", encoding="utf-8", newline="") as handle:
                writer = csv.DictWriter(handle, delimiter="\t", fieldnames=fieldnames, extrasaction="ignore")
                writer.writeheader()
                writer.writerows(rows)
            stdout_buffer.write(f"{sample_dir.name}: CheckM2 完整性={completeness}, 污染率={contamination}\n")

        return {"returncode": returncode, "commands": [command]}

    def _rerun_serotype_only_step(
        self,
        *,
        output_dir: Path,
        thread: int,
        stdout_buffer: io.StringIO,
        stderr_buffer: io.StringIO,
    ) -> dict[str, Any]:
        from .pipeline.run_nm_serotype import parse_serotype_summary, resolve_env_prefix_from_settings, run_meningotype

        fastq_root = output_dir / "fastq_analysis"
        final_fasta_paths: list[Path] = []
        if fastq_root.is_dir():
            for sample_dir in sorted(path for path in fastq_root.iterdir() if path.is_dir()):
                named_fasta = sample_dir / f"{sample_dir.name}.final.fasta"
                if named_fasta.is_file():
                    final_fasta_paths.append(named_fasta)
                else:
                    final_fasta_paths.extend(sorted(sample_dir.glob("*.final.fasta")))
        else:
            final_fasta_paths = sorted(output_dir.glob("*.final.fasta"))
        if not final_fasta_paths:
            stderr_buffer.write("血清型局部刷新未找到 *.final.fasta。\n")
            return {"returncode": 1, "commands": [["partial-rerun", "serotype-only", "-o", str(output_dir)]]}

        env_prefix = resolve_env_prefix_from_settings()
        commands: list[list[str]] = []
        returncode = 0
        for final_fasta in final_fasta_paths:
            name = final_fasta.name
            sample_prefix = final_fasta.with_name(name[:-len(".final.fasta")] if name.endswith(".final.fasta") else final_fasta.stem)
            output_path = sample_prefix.with_name(f"{sample_prefix.name}_serotype_result.tsv")
            command = [
                str(env_prefix / "bin" / "python"),
                "-m",
                "sample_database_app.pipeline.run_nm_serotype",
                "-i",
                str(final_fasta),
                "-o",
                str(output_path),
                "-t",
                str(max(1, min(int(thread or 6), 32))),
            ]
            commands.append(command)
            try:
                code = run_meningotype(final_fasta.resolve(), output_path.resolve(), env_prefix, int(thread or 1))
            except Exception as exc:
                stderr_buffer.write(f"{final_fasta}: {exc}\n")
                returncode = 1
                continue
            summary = parse_serotype_summary(output_path)
            stdout_buffer.write(
                f"{final_fasta.name}: serotype returncode={code}, SEROGROUP={summary.get('SEROGROUP', '-')}\n"
            )
            if code != 0 or not summary or self._looks_like_serotype_error(str(summary.get("SEROGROUP") or "")):
                if output_path.is_file():
                    stderr_buffer.write(f"{output_path}: 血清型局部刷新未得到有效 SEROGROUP。\n")
                else:
                    stderr_buffer.write(f"{output_path}: 血清型局部刷新未生成结果文件。\n")
                returncode = 1
        return {"returncode": returncode, "commands": commands}

    def _run_fasta_pipeline(
        self,
        *,
        fasta_path: Path,
        output_dir: Path,
        thread: int,
        skip_serotype: bool,
        analysis_context: dict[str, Any],
    ) -> dict[str, Any]:
        output_dir.mkdir(parents=True, exist_ok=True)
        runtime = self._resolve_fasta_pipeline_runtime()
        pipeline_env = str(runtime.get("env_name") or "nm_fasta_pipeline")
        python_command = list(runtime.get("python_command") or [sys.executable])
        command = [
            *python_command,
            "-m",
            FASTA_ONLY_PIPELINE_MODULE,
            "-i",
            str(fasta_path),
            "-o",
            str(output_dir),
            "-t",
            str(max(1, min(int(thread or 6), 32))),
        ]
        if skip_serotype:
            command.append("--skip-serotype")
        env = runtime.get("env") if isinstance(runtime.get("env"), dict) else os.environ.copy()
        completed = subprocess.run(
            command,
            cwd=str(runtime.get("app_root") or Path(__file__).resolve().parent.parent),
            env=env,
            text=True,
            capture_output=True,
        )
        log_path = output_dir / "sample_database_analysis.log"
        log_path.write_text(
            "\n".join(
                [
                    "$ " + " ".join(command),
                    f"NM_FASTA_PIPELINE_ENV={pipeline_env}",
                    f"NM_FASTA_PIPELINE_PYTHON={python_command[-1] if python_command else ''}",
                    f"CONDA_PREFIX={env.get('CONDA_PREFIX', '')}",
                    f"ANALYSIS_SIGNATURE={analysis_context.get('signature', '')}",
                    f"PYTHONPATH={env.get('PYTHONPATH', '')}",
                    f"SHELL={env.get('SHELL', '')}",
                    f"PATH={env.get('PATH', '')}",
                    "",
                    "STDOUT:",
                    completed.stdout or "",
                    "",
                    "STDERR:",
                    completed.stderr or "",
                ]
            ),
            encoding="utf-8",
        )
        provenance_path = self._write_fasta_analysis_provenance(
            output_dir=output_dir,
            analysis_context=analysis_context,
            command=command,
            thread=thread,
            skip_serotype=skip_serotype,
            completed=completed,
        )
        run_root = output_dir.parent
        self._write_fasta_analysis_index(
            run_root=run_root,
            output_dir=output_dir,
            analysis_context=analysis_context,
            provenance_path=provenance_path,
            log_path=log_path,
        )
        return {
            "returncode": completed.returncode,
            "log_path": str(log_path),
            "provenance_path": str(provenance_path),
            "analysis_signature": str(analysis_context.get("signature") or ""),
            "env_name": pipeline_env,
            "python": python_command[-1] if python_command else "",
            "software_versions": analysis_context.get("software_versions", {}),
            "stdout_tail": (completed.stdout or "")[-4000:],
            "stderr_tail": (completed.stderr or "")[-4000:],
        }

    def _collect_pipeline_result(self, output_dir: Path) -> dict[str, Any]:
        result: dict[str, Any] = {}
        assemble_path = next(iter(sorted(output_dir.rglob("*.assemble.result.tsv"))), None)
        if assemble_path:
            rows = _read_tsv_dicts(assemble_path)
            result["assemble_result_path"] = str(assemble_path)
            result["assembly"] = {
                "contig_count": _first_value(rows, ("Contig数量", "contig_count", "num_seqs")),
                "completeness": _first_value(rows, ("完整性", "completeness")),
                "contamination": _first_value(rows, ("污染率", "contamination")),
                "n50": _first_value(rows, ("N50长度", "N50")),
                "max_contig_length": _first_value(rows, ("最长片段长度", "max_len")),
            }

        mlst_path = next(iter(sorted(output_dir.rglob("*.mlst_Stat.txt"))), None)
        if mlst_path:
            rows = _read_tsv_dicts(mlst_path)
            result["mlst_result_path"] = str(mlst_path)
            result["mlst_st"] = _first_value(rows, ("序列分型(ST)", "ST", "mlst_st"))
            result["mlst_species_name"] = _first_value(rows, ("物种信息", "species", "scheme"))

        serotype_path = next(iter(self._candidate_serotype_result_paths(output_dir)), None)
        if serotype_path:
            rows = _read_tsv_dicts(serotype_path)
            result["serotype_result_path"] = str(serotype_path)
            serotype_result = _first_value(
                rows,
                ("SEROGROUP", "血清型", "血清群", "亚型预测", "serotype", "serogroup", "prediction", "result", "type"),
            )
            result["serotype_result"] = "-" if self._looks_like_serotype_error(serotype_result) else serotype_result

        pubmlst_best_path = next(iter(sorted(output_dir.rglob("*.pubmlst_allele_best.tsv"))), None)
        if pubmlst_best_path:
            rows = _read_tsv_dicts(pubmlst_best_path)
            informative_rows = [row for row in rows if _first_value([row], ("locus",)) and _first_value([row], ("allele",))]
            result["pubmlst_allele_best_path"] = str(pubmlst_best_path)
            result["pubmlst_allele_count"] = len(informative_rows)
            result["pubmlst_allele_hits"] = _summarize_pubmlst_allele_rows(informative_rows)

        cgmlst_path = next(iter(sorted(output_dir.rglob("*.cgmlst_v3_result.tsv"))), None)
        if cgmlst_path:
            rows = _read_tsv_dicts(cgmlst_path)
            result["cgmlst_v3_result_path"] = str(cgmlst_path)
            result["cgmlst_v3"] = rows[0] if rows else {}

        amr_call_path = next(iter(sorted(output_dir.rglob("*.neisseria_amr_calls.csv"))), None)
        if amr_call_path:
            rows = _read_tsv_dicts(amr_call_path)
            mutation_count, mutation_hits, mutation_rows = _summarize_amr_mutation_rows(rows)
            result["amr_mutation_result_path"] = str(amr_call_path)
            result["amr_mutation_count"] = mutation_count
            result["amr_mutation_hits"] = mutation_hits
            result["amr_mutation_hits_json"] = mutation_rows

        resistance_rows: list[dict[str, str]] = []
        virulence_rows: list[dict[str, str]] = []
        for path in sorted(output_dir.rglob("*")):
            if not path.is_file() or path.suffix.lower() not in {".tsv", ".txt", ".csv"}:
                continue
            name = path.name.lower()
            if any(token in name for token in ("vfdb", "virulence")):
                virulence_rows.extend(self._nonempty_gene_rows(_read_tsv_dicts(path)))
            if any(token in name for token in ("card", "amr", "resistance", "staramr", "resfinder")):
                resistance_rows.extend(self._nonempty_gene_rows(_read_tsv_dicts(path)))
        result["resistance_count"] = len(resistance_rows) if resistance_rows else 0
        result["virulence_count"] = len(virulence_rows) if virulence_rows else 0
        result["resistance_gene_hits"] = _summarize_gene_rows(resistance_rows)
        result["resistance_gene_hits_json"] = _collect_gene_names(resistance_rows)
        result["virulence_gene_hits"] = _summarize_gene_rows(virulence_rows)
        result["virulence_gene_hits_json"] = _collect_gene_names(virulence_rows)
        return result

    def _nonempty_gene_rows(self, rows: list[dict[str, str]]) -> list[dict[str, str]]:
        filtered: list[dict[str, str]] = []
        for row in rows:
            if _first_value([row], GENE_NAME_COLUMNS):
                filtered.append(row)
        return filtered

    def _build_analysis_record_fields(self, record: dict[str, Any], analysis_result: dict[str, Any]) -> dict[str, Any]:
        stats = analysis_result.get("stats") if isinstance(analysis_result.get("stats"), dict) else {}
        assembly = analysis_result.get("assembly") if isinstance(analysis_result.get("assembly"), dict) else {}
        def pick(mapping: dict[str, Any], key: str, fallback: object = "") -> object:
            return mapping[key] if key in mapping and mapping.get(key) is not None else fallback

        genome_length = str(stats.get("genome_length") or record.get("genome_length") or "")
        fields: dict[str, Any] = {
            "genome_length": genome_length,
            "total_length": self.human_bp(genome_length),
            "contig_count": str(assembly.get("contig_count") or stats.get("contig_count") or record.get("contig_count") or ""),
            "completeness": str(assembly.get("completeness") or record.get("completeness") or ""),
            "contamination": str(assembly.get("contamination") or record.get("contamination") or ""),
            "mlst_st": str(analysis_result.get("mlst_st") or record.get("mlst_st") or ""),
            "serotype_result": str(analysis_result.get("serotype_result") or record.get("serotype_result") or ""),
            "resistance_count": str(pick(analysis_result, "resistance_count", record.get("resistance_count") or "")),
            "virulence_count": str(pick(analysis_result, "virulence_count", record.get("virulence_count") or "")),
            "resistance_gene_hits": str(analysis_result.get("resistance_gene_hits") or record.get("resistance_gene_hits") or ""),
            "virulence_gene_hits": str(analysis_result.get("virulence_gene_hits") or record.get("virulence_gene_hits") or ""),
            "amr_mutation_count": str(pick(analysis_result, "amr_mutation_count", record.get("amr_mutation_count") or "")),
            "amr_mutation_hits": str(analysis_result.get("amr_mutation_hits") or record.get("amr_mutation_hits") or ""),
            "sample_type": MENINGITIDIS_SAMPLE_TYPE,
            "pathogen_type": MENINGITIDIS_PATHOGEN_TYPE,
        }
        return fields

    def _build_analysis_metadata(self, record: dict[str, Any], analysis_result: dict[str, Any]) -> list[dict[str, Any]]:
        stats = analysis_result.get("stats") if isinstance(analysis_result.get("stats"), dict) else {}
        assembly = analysis_result.get("assembly") if isinstance(analysis_result.get("assembly"), dict) else {}
        pipeline = analysis_result.get("pipeline") if isinstance(analysis_result.get("pipeline"), dict) else {}
        analysis_context = analysis_result.get("analysis_context") if isinstance(analysis_result.get("analysis_context"), dict) else {}
        signature_payload = analysis_context.get("signature_payload") if isinstance(analysis_context.get("signature_payload"), dict) else {}
        pipeline_script = signature_payload.get("pipeline_script") if isinstance(signature_payload.get("pipeline_script"), dict) else {}
        pubmlst_index = signature_payload.get("pubmlst_blast_index") if isinstance(signature_payload.get("pubmlst_blast_index"), dict) else {}
        updates = [
            {"key": "analysis_status", "label": "FASTA分析状态", "type": "text", "value": str(analysis_result.get("status") or "")},
            {"key": "analysis_time", "label": "FASTA分析时间", "type": "text", "value": self._now()},
            {"key": "analysis_output_dir", "label": "分析输出目录", "type": "text", "value": str(analysis_result.get("output_dir") or "")},
            {"key": "analysis_log_path", "label": "分析日志", "type": "text", "value": str(pipeline.get("log_path") or "")},
            {"key": "analysis_provenance_path", "label": "分析溯源记录", "type": "text", "value": str(pipeline.get("provenance_path") or "")},
            {"key": "analysis_signature", "label": "分析签名", "type": "text", "value": str(analysis_result.get("analysis_signature") or pipeline.get("analysis_signature") or "")},
            {"key": "analysis_skip_reason", "label": "分析跳过原因", "type": "text", "value": str(analysis_result.get("skip_reason") or pipeline.get("reason") or "")},
            {"key": "analysis_pipeline_script_hash", "label": "分析脚本SHA256", "type": "text", "value": str(pipeline_script.get("sha256") or "")},
            {"key": "analysis_pubmlst_blast_index_hash", "label": "PubMLST BLAST索引SHA256", "type": "text", "value": str(pubmlst_index.get("sha256") or "")},
            {"key": "analysis_software_versions", "label": "分析软件版本", "type": "text", "value": _compact_software_versions(pipeline.get("software_versions") if isinstance(pipeline.get("software_versions"), dict) else analysis_context.get("software_versions", {}))},
            {"key": "analysis_env", "label": "分析环境", "type": "text", "value": str(pipeline.get("env_name") or os.environ.get("NM_FASTA_PIPELINE_ENV") or "nm_fasta_pipeline")},
            {"key": "analysis_python", "label": "分析 Python", "type": "text", "value": str(pipeline.get("python") or "")},
            {"key": "fasta_contig_count", "label": "FASTA序列数", "type": "number", "value": str(stats.get("contig_count") or "")},
            {"key": "fasta_total_length", "label": "FASTA总长度", "type": "number", "value": str(stats.get("genome_length") or "")},
            {"key": "fasta_n50", "label": "FASTA N50", "type": "number", "value": str(assembly.get("n50") or stats.get("n50") or "")},
            {"key": "fasta_gc_percent", "label": "FASTA GC%", "type": "number", "value": str(stats.get("gc_percent") or "")},
            {"key": "analysis_mlst_st", "label": "分析MLST ST", "type": "text", "value": str(analysis_result.get("mlst_st") or "")},
            {"key": "analysis_serotype", "label": "分析血清群/型", "type": "text", "value": str(analysis_result.get("serotype_result") or "")},
            {"key": "analysis_pubmlst_allele_count", "label": "PubMLST allele命中数", "type": "number", "value": str(analysis_result.get("pubmlst_allele_count") or "")},
            {"key": "analysis_pubmlst_allele_hits", "label": "PubMLST allele命中", "type": "text", "value": str(analysis_result.get("pubmlst_allele_hits") or "")},
            {"key": "analysis_pubmlst_allele_best_path", "label": "PubMLST allele最佳命中文件", "type": "text", "value": str(analysis_result.get("pubmlst_allele_best_path") or "")},
            {"key": "analysis_cgmlst_v3_cgst", "label": "cgMLST v3 cgST", "type": "text", "value": str((analysis_result.get("cgmlst_v3") or {}).get("cgST") or "")},
            {"key": "analysis_cgmlst_v3_status", "label": "cgMLST v3 状态", "type": "text", "value": str((analysis_result.get("cgmlst_v3") or {}).get("status") or "")},
            {"key": "analysis_cgmlst_v3_completion", "label": "cgMLST v3 完成率", "type": "number", "value": str((analysis_result.get("cgmlst_v3") or {}).get("completion_percent") or "")},
            {"key": "analysis_cgmlst_v3_exact_loci", "label": "cgMLST v3 精确位点", "type": "number", "value": str((analysis_result.get("cgmlst_v3") or {}).get("exact_loci") or "")},
            {"key": "analysis_cgmlst_v3_missing_loci", "label": "cgMLST v3 缺失位点", "type": "number", "value": str((analysis_result.get("cgmlst_v3") or {}).get("missing_loci") or "")},
            {"key": "analysis_cgmlst_v3_ambiguous_loci", "label": "cgMLST v3 模糊位点", "type": "number", "value": str((analysis_result.get("cgmlst_v3") or {}).get("ambiguous_loci") or "")},
            {"key": "analysis_cgmlst_v3_lincode", "label": "cgMLST v3 LINcode", "type": "text", "value": str((analysis_result.get("cgmlst_v3") or {}).get("LINcode") or "")},
            {"key": "analysis_cgmlst_v3_clonal_complex", "label": "cgMLST v3 克隆群", "type": "text", "value": str((analysis_result.get("cgmlst_v3") or {}).get("clonal complex") or "")},
            {"key": "analysis_cgmlst_v3_result_path", "label": "cgMLST v3 结果文件", "type": "text", "value": str(analysis_result.get("cgmlst_v3_result_path") or "")},
            {"key": "analysis_resistance_genes", "label": "分析耐药基因", "type": "text", "value": str(analysis_result.get("resistance_gene_hits") or "")},
            {"key": "analysis_resistance_genes_json", "label": "耐药基因JSON", "type": "json", "value": json.dumps(analysis_result.get("resistance_gene_hits_json") or [], ensure_ascii=False)},
            {"key": "analysis_amr_mutation_count", "label": "耐药突变数量", "type": "number", "value": str(analysis_result.get("amr_mutation_count") or "")},
            {"key": "analysis_amr_mutations", "label": "耐药突变", "type": "text", "value": str(analysis_result.get("amr_mutation_hits") or "")},
            {"key": "analysis_amr_mutation_result_path", "label": "耐药突变判读文件", "type": "text", "value": str(analysis_result.get("amr_mutation_result_path") or "")},
            {"key": "analysis_amr_mutation_hits_json", "label": "耐药突变JSON", "type": "json", "value": json.dumps(analysis_result.get("amr_mutation_hits_json") or [], ensure_ascii=False)},
            {"key": "analysis_virulence_genes", "label": "分析毒力基因", "type": "text", "value": str(analysis_result.get("virulence_gene_hits") or "")},
            {"key": "analysis_virulence_genes_json", "label": "毒力基因JSON", "type": "json", "value": json.dumps(analysis_result.get("virulence_gene_hits_json") or [], ensure_ascii=False)},
        ]
        return _merge_metadata_items(record.get("custom_metadata_json"), updates)

    def delete_visible(self, sample_key: str, *, role: str, username: str, group_name: str) -> None:
        record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
        if not self._can_delete_record(record, role=role, username=username):
            raise PermissionError("当前用户无权删除此样本")
        self.store.delete_sample_library_record(sample_key)

    def submit_personal_to_main(self, sample_key: str, *, role: str, username: str, group_name: str) -> dict[str, Any]:
        record = self.get_visible(sample_key, role=role, username=username, group_name=group_name)
        if str(record.get("library_scope") or "") != "personal":
            raise ValueError("只有个人数据库样本可以提交至主数据库")
        owner = str(record.get("owner") or "").strip()
        if role != "admin" and owner != username:
            raise PermissionError("只能提交自己的个人数据库样本")
        existing = self.store.find_pending_submission_for_sample(sample_key)
        owner_group = str(record.get("owner_group") or "").strip() or group_name
        payload_json = json.dumps(record, ensure_ascii=False)
        if existing:
            return self.store.upsert_sample_library_submission(
                {
                    **existing,
                    "sample_name": record.get("sample_name") or "",
                    "owner": owner or username,
                    "owner_group": owner_group,
                    "payload_json": payload_json,
                    "status": "pending",
                    "review_note": "",
                    "reviewed_by": "",
                    "reviewed_at": "",
                }
            )
        return self.store.upsert_sample_library_submission(
            {
                "request_id": f"submission::{uuid4().hex}",
                "personal_sample_key": sample_key,
                "sample_name": record.get("sample_name") or "",
                "owner": owner or username,
                "owner_group": owner_group,
                "payload_json": payload_json,
                "status": "pending",
                "review_note": "",
                "reviewed_by": "",
                "reviewed_at": "",
            }
        )

    def review_submission(self, request_id: str, *, action: str, admin_username: str, note: str = "") -> dict[str, Any]:
        submission = self.store.get_sample_library_submission(request_id)
        if action not in {"approve", "reject"}:
            raise ValueError("action must be approve or reject")
        if submission.get("status") != "pending":
            raise ValueError("当前审核申请已处理")
        payload = json.loads(str(submission.get("payload_json") or "{}") or "{}")
        if action == "approve":
            main_record = dict(payload)
            main_record["sample_key"] = f"main::{request_id}"
            main_record["library_scope"] = "main"
            main_record["visibility_scope"] = "group"
            main_record["source_submission_id"] = request_id
            self.store.upsert_sample_library_record(main_record)
            version_stamp = self._now().replace(":", "").replace("-", "").replace("T", "-")[:15]
            self.store.create_sample_library_version_log(
                {
                    "event_id": f"sample-version::{uuid4().hex}",
                    "version_label": f"main-publish-{version_stamp}",
                    "request_id": request_id,
                    "sample_key": main_record["sample_key"],
                    "sample_name": submission.get("sample_name") or main_record.get("sample_name") or "",
                    "owner": submission.get("owner") or "",
                    "owner_group": submission.get("owner_group") or "",
                    "action": "publish",
                    "summary": "个人库样本经审核发布入主数据库",
                    "operator": admin_username,
                    "payload_json": json.dumps(
                        {
                            "source_submission_id": request_id,
                            "personal_sample_key": submission.get("personal_sample_key") or "",
                            "published_sample_key": main_record["sample_key"],
                            "review_note": note,
                        },
                        ensure_ascii=False,
                    ),
                    "created_at": self._now(),
                }
            )
        return self.store.upsert_sample_library_submission(
            {
                **submission,
                "status": "approved" if action == "approve" else "rejected",
                "review_note": note,
                "reviewed_by": admin_username,
                "reviewed_at": self._now(),
            }
        )

    def import_task_samples(self, task: dict, *, library_scope: str = "personal") -> dict[str, Any]:
        report_source = self.resolve_report_source(task, "")
        sample_names = list(report_source.get("samples") or [])
        if report_source.get("mode") != "multi":
            fallback_name = self.resolve_report_sample_name(task, report_source["report_dir"])
            sample_names = [fallback_name] if fallback_name else [""]

        imported_rows: list[dict[str, Any]] = []
        skipped: list[dict[str, str]] = []
        for sample_name in sample_names:
            payload = self.build_report_payload(task, sample_name)
            sample_task = payload.get("task") or {}
            task_params = task.get("params") or {}
            normalized_sample = str(sample_task.get("sample_name") or sample_name or "").strip()
            current_report_source = self.resolve_report_source(task, normalized_sample)
            report_dir = Path(str(current_report_source.get("report_dir") or report_source.get("report_dir") or "")).resolve()
            if not normalized_sample:
                skipped.append({"sample_name": sample_name or "-", "reason": "未识别样本名称"})
                continue

            final_fasta = report_dir / f"{normalized_sample}.final.fasta"
            if not final_fasta.is_file():
                skipped.append({"sample_name": normalized_sample, "reason": f"缺少 {normalized_sample}.final.fasta"})
                continue

            metrics = {item.get("key"): item for item in payload.get("overview_metrics", [])}
            species_items = metrics.get("species_estimation", {}).get("items", [])
            q_items = metrics.get("q_metrics", {}).get("items", [])
            checkm_items = metrics.get("checkm_metrics", {}).get("items", [])
            assembly_metric = metrics.get("assembly_profile", {})
            rv_sections = payload.get("sections", {}).get("resistance_virulence", {})
            mge_sections = payload.get("sections", {}).get("mge_monitoring", {})
            serotype_section = payload.get("sections", {}).get("serotype", {})
            genome_length = self._read_fasta_total_length(final_fasta) or assembly_metric.get("total_length")
            fallback_species_name = str(species_items[0].get("display") if len(species_items) > 0 else "") or ""
            species_name = _resolve_import_species_name(
                task_params.get("species"),
                fallback_species_name,
                analysis_target=task_params.get("analysis_target"),
            )
            metadata_items = _build_task_import_metadata_items(species_name, serotype_section)

            record = self.store.upsert_sample_library_record(
                {
                    "sample_key": f"{library_scope}::{task.get('id')}::{normalized_sample}",
                    "genome_id": normalized_sample,
                    "sample_name": normalized_sample,
                    "task_id": str(task.get("id") or ""),
                    "task_name": str(task.get("name") or ""),
                    "owner": str(task.get("owner") or ""),
                    "owner_group": str(task.get("owner_group") or ""),
                    "report_dir": str(report_dir),
                    "output_dir": str(task_params.get("output_dir", "") or ""),
                    "final_fasta_path": str(final_fasta),
                    "species_name": species_name,
                    "pathogen_type": _infer_pathogen_type(
                        species_name,
                        analysis_target=task_params.get("analysis_target"),
                        mlst_st=_extract_mlst_st_from_payload(payload),
                    ),
                    "taxid": "",
                    "mlst_species_name": str(species_items[1].get("display") if len(species_items) > 1 else "") or "",
                    "mlst_st": _extract_mlst_st_from_payload(payload),
                    "serotype_result": _extract_serotype_from_payload(payload),
                    "genome_length": str(genome_length or ""),
                    "q20_rate": str(q_items[0].get("display") if len(q_items) > 0 else "") or "",
                    "q30_rate": str(q_items[1].get("display") if len(q_items) > 1 else "") or "",
                    "completeness": str(checkm_items[0].get("display") if len(checkm_items) > 0 else "") or "",
                    "contamination": str(checkm_items[1].get("display") if len(checkm_items) > 1 else "") or "",
                    "contig_count": str(assembly_metric.get("contig_count") if assembly_metric.get("contig_count") is not None else ""),
                    "plasmid_count": str(assembly_metric.get("plasmid_count") if assembly_metric.get("plasmid_count") is not None else ""),
                    "total_length": self.human_bp(assembly_metric.get("total_length")),
                    "resistance_count": str(len(rv_sections.get("resistance_elements", {}).get("rows", []) or [])),
                    "virulence_count": str(len(rv_sections.get("virulence_elements", {}).get("rows", []) or [])),
                    "resistance_gene_hits": _summarize_detected_genes(rv_sections.get("resistance_elements")),
                    "virulence_gene_hits": _summarize_detected_genes(rv_sections.get("virulence_elements")),
                    "resistance_mge_hits": _summarize_mge_gene_hits(mge_sections.get("resistance")),
                    "virulence_mge_hits": _summarize_mge_gene_hits(mge_sections.get("virulence")),
                    "description": "",
                    "gender": "",
                    "country": "",
                    "location_json": "",
                    "sample_type": str(task_params.get("inputtype", "") or ""),
                    "sequencing_method": str(task_params.get("method", "") or ""),
                    "custom_metadata_json": json.dumps(metadata_items, ensure_ascii=False),
                    "library_scope": library_scope,
                    "visibility_scope": "public" if library_scope == "main" and not str(task.get("owner_group") or "").strip() else "group",
                    "source_submission_id": "",
                }
            )
            imported_rows.append(record)

        return {
            "status": "ok",
            "imported_count": len(imported_rows),
            "skipped_count": len(skipped),
            "items": imported_rows,
            "skipped": skipped,
        }

    def preview_meta_task_bins(self, task: dict) -> dict[str, Any]:
        report_source = self.resolve_report_source(task, "")
        report_dir = Path(str(report_source.get("report_dir") or "")).resolve()
        payload = self.build_report_payload(task, "")
        binning_section = ((payload.get("sections") or {}).get("binning_results") or {})
        quality_table = ((binning_section.get("quality") or {}).get("table") or {})
        taxonomy_table = ((binning_section.get("taxonomy") or {}).get("table") or {})
        quality_columns = quality_table.get("columns") or []
        quality_rows = quality_table.get("rows") or []
        taxonomy_columns = taxonomy_table.get("columns") or []
        taxonomy_rows = taxonomy_table.get("rows") or []

        taxonomy_map: dict[str, str] = {}
        if "Bin名称" in taxonomy_columns and "种" in taxonomy_columns:
            name_index = taxonomy_columns.index("Bin名称")
            species_index = taxonomy_columns.index("种")
            for row in taxonomy_rows:
                bin_name = str(row[name_index] if name_index < len(row) else "").strip()
                species_name = str(row[species_index] if species_index < len(row) else "").strip()
                if bin_name:
                    taxonomy_map[bin_name] = species_name or "-"

        items: list[dict[str, Any]] = []
        if {"Bin名称", "完整性", "污染率"}.issubset(set(quality_columns)):
            name_index = quality_columns.index("Bin名称")
            completeness_index = quality_columns.index("完整性")
            contamination_index = quality_columns.index("污染率")
            for row in quality_rows:
                bin_name = str(row[name_index] if name_index < len(row) else "").strip()
                if not bin_name:
                    continue
                fasta_path = self._resolve_meta_bin_fasta(report_dir, bin_name)
                items.append(
                    {
                        "bin_name": bin_name,
                        "completeness": str(row[completeness_index] if completeness_index < len(row) else "").strip(),
                        "contamination": str(row[contamination_index] if contamination_index < len(row) else "").strip(),
                        "species_name": taxonomy_map.get(bin_name, "-"),
                        "fasta_path": str(fasta_path) if fasta_path else "",
                        "available": bool(fasta_path and fasta_path.is_file()),
                    }
                )
        return {"status": "ok", "items": items, "report_dir": str(report_dir)}

    def import_meta_task_bins(self, task: dict, *, selected_bins: list[str], library_scope: str = "personal") -> dict[str, Any]:
        preview = self.preview_meta_task_bins(task)
        preview_map = {str(item.get("bin_name") or "").strip(): item for item in preview.get("items") or []}
        selected = [str(item or "").strip() for item in selected_bins if str(item or "").strip()]
        params = task.get("params") or {}
        imported_rows: list[dict[str, Any]] = []
        skipped: list[dict[str, str]] = []
        report_dir = Path(str(preview.get("report_dir") or "")).resolve() if preview.get("report_dir") else Path(".").resolve()

        for bin_name in selected:
            item = preview_map.get(bin_name)
            if not item:
                skipped.append({"sample_name": bin_name, "reason": "未找到该 bin 的预览信息"})
                continue
            fasta_path = Path(str(item.get("fasta_path") or "")).expanduser()
            if not fasta_path.is_file():
                skipped.append({"sample_name": bin_name, "reason": "对应 bin fasta 不存在"})
                continue
            genome_length = self._read_fasta_total_length(fasta_path)
            record = self.store.upsert_sample_library_record(
                {
                    "sample_key": f"{library_scope}::{task.get('id')}::{bin_name}",
                    "genome_id": bin_name,
                    "sample_name": bin_name,
                    "task_id": str(task.get("id") or ""),
                    "task_name": str(task.get("name") or ""),
                    "owner": str(task.get("owner") or ""),
                    "owner_group": str(task.get("owner_group") or ""),
                    "report_dir": str(report_dir),
                    "output_dir": str(params.get("output_dir") or ""),
                    "final_fasta_path": str(fasta_path.resolve()),
                    "species_name": str(item.get("species_name") or "").strip(),
                    "taxid": "",
                    "mlst_species_name": "",
                    "genome_length": str(genome_length or ""),
                    "q20_rate": "",
                    "q30_rate": "",
                    "completeness": str(item.get("completeness") or "").strip(),
                    "contamination": str(item.get("contamination") or "").strip(),
                    "contig_count": "",
                    "plasmid_count": "",
                    "total_length": self.human_bp(genome_length),
                    "resistance_count": "",
                    "virulence_count": "",
                    "description": "",
                    "gender": "",
                    "country": "",
                    "location_json": "",
                    "sample_type": "fasta",
                    "sequencing_method": str(params.get("method") or "").strip(),
                    "custom_metadata_json": "[]",
                    "library_scope": library_scope,
                    "visibility_scope": "public" if library_scope == "main" and not str(task.get("owner_group") or "").strip() else "group",
                    "source_submission_id": "",
                }
            )
            imported_rows.append(record)

        return {
            "status": "ok",
            "imported_count": len(imported_rows),
            "skipped_count": len(skipped),
            "items": imported_rows,
            "skipped": skipped,
        }

    def import_local_sample(
        self,
        *,
        owner: str,
        owner_group: str,
        library_scope: str = "personal",
        sample_name: str,
        final_fasta_path: str,
        pathogen_type: str = "",
        species_name: str = "",
        mlst_species_name: str = "",
        mlst_st: str = "",
        serotype_result: str = "",
        resistance_gene_hits: str = "",
        virulence_gene_hits: str = "",
        resistance_mge_hits: str = "",
        virulence_mge_hits: str = "",
        q20_rate: str = "",
        q30_rate: str = "",
        completeness: str = "",
        contamination: str = "",
        contig_count: str = "",
        plasmid_count: str = "",
        resistance_count: str = "",
        virulence_count: str = "",
        genome_id: str = "",
        taxid: str = "",
        description: str = "",
        sample_source: str = "",
        collection_date: str = "",
        gender: str = "",
        country: str = "",
        host_info: str = "",
        location_json: str = "",
        sample_type: str = "",
        sequencing_method: str = "",
        note: str = "",
        custom_metadata_json: str = "[]",
    ) -> dict[str, Any]:
        normalized_sample = str(sample_name or "").strip()
        if not normalized_sample:
            raise ValueError("样本名称不能为空")
        final_fasta = Path(str(final_fasta_path or "").strip()).expanduser().resolve()
        if not final_fasta.is_file():
            raise ValueError(f"final.fasta 不存在: {final_fasta}")
        genome_length = self._read_fasta_total_length(final_fasta)
        normalized_species_name = MENINGITIDIS_SPECIES_NAME
        normalized_metadata = _normalize_fixed_metadata_items(_parse_metadata_items(custom_metadata_json))
        record = self.store.upsert_sample_library_record(
            {
                "sample_key": f"{library_scope}::local::{final_fasta}",
                "genome_id": str(genome_id or normalized_sample).strip(),
                "sample_name": normalized_sample,
                "task_id": "",
                "task_name": "本地导入",
                "owner": str(owner or "").strip(),
                "owner_group": str(owner_group or "").strip(),
                "report_dir": str(final_fasta.parent),
                "output_dir": str(final_fasta.parent),
                "final_fasta_path": str(final_fasta),
                "species_name": normalized_species_name,
                "pathogen_type": MENINGITIDIS_PATHOGEN_TYPE,
                "taxid": str(taxid or "").strip(),
                "mlst_species_name": str(mlst_species_name or "").strip() or MENINGITIDIS_SPECIES_NAME,
                "mlst_st": str(mlst_st or "").strip(),
                "serotype_result": str(serotype_result or "").strip(),
                "resistance_gene_hits": str(resistance_gene_hits or "").strip(),
                "virulence_gene_hits": str(virulence_gene_hits or "").strip(),
                "resistance_mge_hits": str(resistance_mge_hits or "").strip(),
                "virulence_mge_hits": str(virulence_mge_hits or "").strip(),
                "genome_length": str(genome_length or ""),
                "q20_rate": "",
                "q30_rate": "",
                "completeness": str(completeness or "").strip(),
                "contamination": str(contamination or "").strip(),
                "contig_count": str(contig_count or "").strip(),
                "plasmid_count": str(plasmid_count or "").strip(),
                "total_length": self.human_bp(genome_length),
                "resistance_count": str(resistance_count or "").strip(),
                "virulence_count": str(virulence_count or "").strip(),
                "description": str(description or "").strip(),
                "gender": str(gender or "").strip(),
                "country": str(country or "").strip(),
                "location_json": str(location_json or "").strip(),
                "sample_type": str(sample_type or "").strip() or MENINGITIDIS_SAMPLE_TYPE,
                "sequencing_method": str(sequencing_method or "").strip(),
                "custom_metadata_json": json.dumps(normalized_metadata, ensure_ascii=False),
                "sample_alias": "",
                "sample_source": str(sample_source or "").strip(),
                "collection_date": str(collection_date or "").strip(),
                "host_info": str(host_info or "").strip(),
                "note": str(note or "").strip(),
                "library_scope": library_scope,
                "visibility_scope": "public" if library_scope == "main" and not str(owner_group or "").strip() else "group",
                "source_submission_id": "",
            }
        )
        return {
            "status": "ok",
            "imported_count": 1,
            "skipped_count": 0,
            "items": [record],
            "skipped": [],
        }

    def _can_view_record(self, record: dict[str, Any], *, role: str, username: str, group_name: str) -> bool:
        if role == "admin":
            return True
        scope = str(record.get("library_scope") or "main")
        if scope == "main":
            owner_group = str(record.get("owner_group") or "").strip()
            if str(record.get("visibility_scope") or "group") == "public":
                return True
            return bool(group_name) and owner_group == group_name
        return str(record.get("owner") or "") == username

    def _can_edit_record(self, record: dict[str, Any], *, role: str, username: str) -> bool:
        scope = str(record.get("library_scope") or "main")
        owner = str(record.get("owner") or "")
        if scope == "main":
            return role == "admin"
        if role == "admin":
            return owner == username
        return owner == username

    def _can_delete_record(self, record: dict[str, Any], *, role: str, username: str) -> bool:
        return self._can_edit_record(record, role=role, username=username)

    def _enrich_record_permissions(
        self,
        record: dict[str, Any],
        *,
        role: str,
        username: str,
        group_name: str,
        list_view: bool = False,
        metadata_templates: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        record = self._apply_demo_sample_metadata(record)
        scope = str(record.get("library_scope") or "main")
        owner = str(record.get("owner") or "")
        can_submit_to_main = scope == "personal" and (owner == username or role == "admin")
        pending_submission = self.store.find_pending_submission_for_sample(record["sample_key"]) if can_submit_to_main else None
        metadata_completion = self._build_metadata_completion(record.get("custom_metadata_json"), metadata_templates=metadata_templates)
        payload = dict(record)
        if list_view:
            payload["custom_metadata_json"] = self._compact_list_metadata(record.get("custom_metadata_json"))
        return {
            **payload,
            "can_edit": self._can_edit_record(record, role=role, username=username),
            "can_delete": self._can_delete_record(record, role=role, username=username),
            "can_submit_to_main": can_submit_to_main,
            "pending_submission_status": pending_submission.get("status") if pending_submission else "",
            "pending_submission_id": pending_submission.get("request_id") if pending_submission else "",
            **metadata_completion,
        }

    def _compact_list_metadata(self, raw_metadata_json: object) -> str:
        list_keys = {
            "analysis_status",
            "analysis_time",
            "analysis_output_dir",
            "analysis_log_path",
            "case_id",
            "ward_department",
            "surveillance_source",
            "suspected_syndrome",
            "sampling_site",
        }
        compact_items: list[dict[str, Any]] = []
        for item in _parse_metadata_items(raw_metadata_json):
            key = str(item.get("key") or "").strip()
            if key not in list_keys:
                continue
            value = item.get("value")
            if isinstance(value, (list, dict)) and key.startswith("analysis_"):
                continue
            compact_items.append(item)
        return json.dumps(compact_items, ensure_ascii=False)

    def _build_metadata_completion(self, raw_metadata_json: object, metadata_templates: list[dict[str, Any]] | None = None) -> dict[str, Any]:
        template_map = {
            str(item.get("key") or "").strip(): item
            for item in (metadata_templates if metadata_templates is not None else self.list_metadata_templates())
            if str(item.get("key") or "").strip()
        }
        items = {
            str(item.get("key") or "").strip(): item
            for item in _parse_metadata_items(raw_metadata_json)
            if str(item.get("key") or "").strip()
        }
        missing_required: list[str] = []
        missing_recommended: list[str] = []

        def _has_value(item: dict[str, Any], template: dict[str, Any]) -> bool:
            field_type = str(item.get("type") or template.get("type") or "text").strip() or "text"
            value = item.get("value")
            if field_type == "location":
                parts = value if isinstance(value, dict) else {}
                return any(str(parts.get(part) or "").strip() for part in ("province", "city", "district", "detail"))
            return bool(str(value or "").strip())

        for key, template in template_map.items():
            requirement = str(template.get("requirement") or "").strip()
            if requirement not in {"required", "recommended"}:
                continue
            current = items.get(key) or {}
            if _has_value(current, template):
                continue
            label = str(template.get("label") or key).strip()
            if requirement == "required":
                missing_required.append(label)
            else:
                missing_recommended.append(label)

        if missing_required:
            status = "missing_required"
            label = "缺关键字段"
            tone = "danger"
        elif missing_recommended:
            status = "missing_recommended"
            label = f"缺 {len(missing_recommended)} 项"
            tone = "warning"
        else:
            status = "complete"
            label = "主档完整"
            tone = "success"

        return {
            "metadata_completion_status": status,
            "metadata_completion_label": label,
            "metadata_completion_tone": tone,
            "metadata_missing_required_count": len(missing_required),
            "metadata_missing_recommended_count": len(missing_recommended),
            "metadata_missing_required_fields": missing_required,
            "metadata_missing_recommended_fields": missing_recommended,
            "metadata_missing_summary": "；".join(missing_required or missing_recommended),
        }

    def _apply_demo_sample_metadata(self, record: dict[str, Any]) -> dict[str, Any]:
        if not self._looks_like_demo_record(record):
            return record
        existing_items = _parse_metadata_items(record.get("custom_metadata_json"))
        if existing_items:
            return record

        sample_name = str(record.get("sample_name") or "").strip()
        species_name = str(record.get("species_name") or "").strip()
        location = self._parse_record_location(record.get("location_json"))
        sample_source = str(record.get("sample_source") or "").strip()
        collection_date = str(record.get("collection_date") or "").strip()
        seed = sum(ord(ch) for ch in sample_name) % 97
        city = location.get("city") or location.get("province") or "上海"
        district = location.get("district") or "示范区"
        detail = location.get("detail") or f"{city}示例监测点"
        syndrome = self._suggest_demo_syndrome(species_name, sample_source)
        surveillance_source = self._suggest_demo_source(sample_source, species_name, seed)
        cluster_status = self._suggest_demo_cluster_status(sample_source, seed)
        specimen_category = self._suggest_demo_specimen_category(sample_source)
        collection_unit = f"{city}疾控采样组"
        submitting_unit = f"{city}{district}示例送检单位"
        department = self._suggest_demo_department(syndrome, surveillance_source)
        sample_token = sample_name.split("_")[0].replace("GCF", "").replace("GCA", "").replace("|", "")[:10] or "DEMO"
        case_code = f"DEMO-{collection_date.replace('-', '') or '202603'}-{seed:02d}"
        patient_code = f"PAT-{sample_token or f'{seed:02d}'}"
        traditional_result = f"{species_name or '病原'} 传统检测提示阳性，建议与测序结果联合解读。"
        epidemiology_link = f"演示样本：{city}{district}区域监测链路，用于展示样本主档与结果统计联动。"
        metadata_items = [
            {"key": "case_id", "label": "病例/事件编号", "type": "text", "value": case_code},
            {"key": "patient_id", "label": "患者/个案编号", "type": "text", "value": patient_code},
            {
                "key": "surveillance_source",
                "label": "监测来源",
                "type": "select",
                "options": [item["options"] for item in DEFAULT_SAMPLE_METADATA_TEMPLATES if item["key"] == "surveillance_source"][0],
                "value": surveillance_source,
            },
            {
                "key": "suspected_syndrome",
                "label": "疑似症候群",
                "type": "select",
                "options": [item["options"] for item in DEFAULT_SAMPLE_METADATA_TEMPLATES if item["key"] == "suspected_syndrome"][0],
                "value": syndrome,
            },
            {"key": "submitting_unit", "label": "送检单位", "type": "text", "value": submitting_unit},
            {"key": "collection_unit", "label": "采样单位", "type": "text", "value": collection_unit},
            {"key": "ward_department", "label": "科室/病区", "type": "text", "value": department},
            {
                "key": "specimen_category",
                "label": "标本类别",
                "type": "select",
                "options": [item["options"] for item in DEFAULT_SAMPLE_METADATA_TEMPLATES if item["key"] == "specimen_category"][0],
                "value": specimen_category,
            },
            {
                "key": "collection_site",
                "label": "采样地点",
                "type": "location",
                "value": {
                    "province": location.get("province") or "",
                    "city": location.get("city") or "",
                    "district": location.get("district") or "",
                    "detail": detail,
                },
            },
            {
                "key": "cluster_status",
                "label": "聚集性状态",
                "type": "select",
                "options": [item["options"] for item in DEFAULT_SAMPLE_METADATA_TEMPLATES if item["key"] == "cluster_status"][0],
                "value": cluster_status,
            },
            {"key": "epidemiology_link", "label": "流行病学关联", "type": "text", "value": epidemiology_link},
            {"key": "traditional_result", "label": "传统检测结果", "type": "text", "value": traditional_result},
        ]
        return {
            **record,
            "custom_metadata_json": json.dumps(metadata_items, ensure_ascii=False),
        }

    def _looks_like_demo_record(self, record: dict[str, Any]) -> bool:
        text = " ".join(
            [
                str(record.get("note") or ""),
                str(record.get("description") or ""),
                str(record.get("report_dir") or ""),
                str(record.get("sample_name") or ""),
            ]
        ).lower()
        if "自动生成示例" in text or "demo_data" in text or "示例样本" in text:
            return True
        sample_name = str(record.get("sample_name") or "").strip().lower()
        return sample_name.startswith(("gcf_", "gca_", "rna"))

    def _parse_record_location(self, raw_value: object) -> dict[str, str]:
        text = str(raw_value or "").strip()
        if not text:
            return {"province": "", "city": "", "district": "", "detail": ""}
        try:
            parsed = json.loads(text)
        except Exception:
            return {"province": "", "city": "", "district": "", "detail": text}
        if not isinstance(parsed, dict):
            return {"province": "", "city": "", "district": "", "detail": ""}
        return {
            "province": str(parsed.get("province") or "").strip(),
            "city": str(parsed.get("city") or "").strip(),
            "district": str(parsed.get("district") or "").strip(),
            "detail": str(parsed.get("detail") or "").strip(),
        }

    def _suggest_demo_syndrome(self, species_name: str, sample_source: str) -> str:
        species = species_name.lower()
        source = sample_source.lower()
        if "环境" in sample_source or "污水" in sample_source or "食品" in sample_source:
            return "环境异常事件"
        if "血" in sample_source:
            return "败血症/血流感染"
        if "脑膜炎奈瑟" in species_name or "meningitidis" in species:
            return "脑膜炎/脑膜脑炎"
        if any(name in species for name in ["klebsiella", "acinetobacter", "pseudomonas", "staphylococcus aureus"]):
            return "医院感染监测"
        if "escherichia coli" in species or "coli" in species:
            return "腹泻/肠道感染" if "粪" in sample_source else "泌尿生殖道感染"
        return "不明原因感染"

    def _suggest_demo_source(self, sample_source: str, species_name: str, seed: int) -> str:
        if "环境" in sample_source:
            return "环境监测"
        if "污水" in sample_source:
            return "污水监测"
        if "食品" in sample_source:
            return "食品监测"
        if "脑膜炎奈瑟" in species_name or "Neisseria meningitidis" in species_name:
            return "发热门诊" if seed % 2 == 0 else "住院"
        options = ["门急诊", "住院", "ICU", "社区监测"]
        return options[seed % len(options)]

    def _suggest_demo_cluster_status(self, sample_source: str, seed: int) -> str:
        if "环境" in sample_source:
            return "聚集性"
        options = ["散发", "聚集性", "待判定", "暴发相关"]
        return options[seed % len(options)]

    def _suggest_demo_specimen_category(self, sample_source: str) -> str:
        if "血" in sample_source:
            return "血液"
        if "环境" in sample_source:
            return "环境拭子"
        if "污水" in sample_source or "水" in sample_source:
            return "污水/水体"
        if "食品" in sample_source:
            return "食品"
        return "其他"

    def _suggest_demo_department(self, syndrome: str, surveillance_source: str) -> str:
        if syndrome == "脑膜炎/脑膜脑炎":
            return "神经感染组"
        if syndrome == "败血症/血流感染":
            return "感染科 / 重症医学科"
        if syndrome == "医院感染监测":
            return "医院感染管理科"
        if "环境" in surveillance_source or "污水" in surveillance_source or "食品" in surveillance_source:
            return "公共卫生监测组"
        return "临床微生物室"

    def _now(self) -> str:
        from .store import utc_now_iso
        return utc_now_iso()

    def _default_release_label(self) -> str:
        stamp = self._now().replace("T", " ").replace("Z", "")
        return f"SampleDB {stamp}"

    def _build_release_snapshot(self, *, scope: str) -> list[dict[str, Any]]:
        rows = self.store.list_sample_library_by_scope(scope)
        snapshot = [self._normalize_release_record(row) for row in rows]
        snapshot.sort(key=lambda item: (str(item.get("sample_name") or ""), str(item.get("sample_key") or "")))
        return snapshot

    def _normalize_release_record(self, record: dict[str, Any]) -> dict[str, Any]:
        payload = {
            key: value
            for key, value in record.items()
            if key not in {"imported_at", "updated_at"}
        }
        payload["location_json"] = self._normalize_json_string(payload.get("location_json"), fallback={})
        payload["custom_metadata_json"] = self._normalize_json_string(payload.get("custom_metadata_json"), fallback=[])
        for key, value in list(payload.items()):
            if isinstance(value, str):
                payload[key] = value.strip()
        return payload

    def _normalize_json_string(self, raw_value: Any, *, fallback: object) -> str:
        text = str(raw_value or "").strip()
        if not text:
            return json.dumps(fallback, ensure_ascii=False, sort_keys=True)
        try:
            parsed = json.loads(text)
        except Exception:
            return json.dumps(fallback, ensure_ascii=False, sort_keys=True)
        return json.dumps(parsed, ensure_ascii=False, sort_keys=True)

    def _parse_release_snapshot(self, raw_snapshot: str | None) -> list[dict[str, Any]]:
        try:
            parsed = json.loads(str(raw_snapshot or "[]") or "[]")
        except Exception:
            parsed = []
        if not isinstance(parsed, list):
            return []
        normalized: list[dict[str, Any]] = []
        for item in parsed:
            if isinstance(item, dict):
                normalized.append(self._normalize_release_record(item))
        return normalized

    def _parse_release_snapshot_payload(self, raw_snapshot: str | None) -> Any:
        try:
            return json.loads(str(raw_snapshot or "[]") or "[]")
        except Exception:
            return []

    def _enrich_release_version(self, release: dict[str, Any]) -> dict[str, Any]:
        snapshot = self._resolve_release_snapshot(release)
        sample_keys = [
            str(item.get("sample_key") or "").strip()
            for item in snapshot
            if str(item.get("sample_key") or "").strip()
        ]
        payload = self._parse_release_snapshot_payload(release.get("snapshot_json"))
        storage_mode = payload.get("storage") if isinstance(payload, dict) else "full"
        return {
            **release,
            "storage_mode": storage_mode or "full",
            "snapshot_count": len(snapshot),
            "snapshot_sample_keys_json": json.dumps(sample_keys, ensure_ascii=False),
        }

    def _resolve_release_snapshot(self, release: dict[str, Any] | None) -> list[dict[str, Any]]:
        if not release:
            return []
        payload = self._parse_release_snapshot_payload(release.get("snapshot_json"))
        if isinstance(payload, list):
            return self._parse_release_snapshot(release.get("snapshot_json"))
        if not isinstance(payload, dict) or payload.get("storage") != "delta":
            return []

        base_snapshot = self._normalize_release_snapshot_items(payload.get("base_snapshot"))
        base_release_id = str(payload.get("base_release_id") or "").strip()
        if base_release_id:
            try:
                base_snapshot = self._resolve_release_snapshot(self.store.get_sample_library_release_version(base_release_id))
            except Exception:
                base_snapshot = []
        return self._apply_release_delta_patch(base_snapshot, payload.get("patch") if isinstance(payload.get("patch"), dict) else {})

    def _normalize_release_snapshot_items(self, items: Any) -> list[dict[str, Any]]:
        if not isinstance(items, list):
            return []
        normalized: list[dict[str, Any]] = []
        for item in items:
            if isinstance(item, dict):
                normalized.append(self._normalize_release_record(item))
        normalized.sort(key=lambda item: (str(item.get("sample_name") or ""), str(item.get("sample_key") or "")))
        return normalized

    def _build_release_delta_payload(
        self,
        previous_release: dict[str, Any] | None,
        previous_snapshot: list[dict[str, Any]],
        current_snapshot: list[dict[str, Any]],
    ) -> dict[str, Any]:
        previous_map = {str(item.get("sample_key") or ""): item for item in previous_snapshot if str(item.get("sample_key") or "").strip()}
        current_map = {str(item.get("sample_key") or ""): item for item in current_snapshot if str(item.get("sample_key") or "").strip()}
        added_keys = sorted(set(current_map) - set(previous_map))
        deleted_keys = sorted(set(previous_map) - set(current_map))
        updated_keys = [
            key
            for key in sorted(set(current_map) & set(previous_map))
            if current_map[key] != previous_map[key]
        ]
        patch = {
            "added": [current_map[key] for key in added_keys],
            "updated": [current_map[key] for key in updated_keys],
            "deleted": deleted_keys,
        }
        payload: dict[str, Any] = {
            "storage": "delta",
            "schema_version": 1,
            "base_release_id": str((previous_release or {}).get("release_id") or ""),
            "patch": patch,
        }
        if not previous_release:
            payload["base_snapshot"] = []
        return payload

    def _apply_release_delta_patch(self, base_snapshot: list[dict[str, Any]], patch: dict[str, Any]) -> list[dict[str, Any]]:
        snapshot_map = {
            str(item.get("sample_key") or ""): dict(item)
            for item in base_snapshot
            if str(item.get("sample_key") or "").strip()
        }
        deleted_items = patch.get("deleted") if isinstance(patch.get("deleted"), list) else []
        added_items = patch.get("added") if isinstance(patch.get("added"), list) else []
        updated_items = patch.get("updated") if isinstance(patch.get("updated"), list) else []
        for sample_key in deleted_items:
            snapshot_map.pop(str(sample_key or "").strip(), None)
        for item in added_items:
            if isinstance(item, dict):
                normalized = self._normalize_release_record(item)
                sample_key = str(normalized.get("sample_key") or "").strip()
                if sample_key:
                    snapshot_map[sample_key] = normalized
        for item in updated_items:
            if isinstance(item, dict):
                normalized = self._normalize_release_record(item)
                sample_key = str(normalized.get("sample_key") or "").strip()
                if sample_key:
                    snapshot_map[sample_key] = normalized
        snapshot = list(snapshot_map.values())
        snapshot.sort(key=lambda item: (str(item.get("sample_name") or ""), str(item.get("sample_key") or "")))
        return snapshot

    def _compare_release_snapshots(
        self,
        previous_snapshot: list[dict[str, Any]],
        current_snapshot: list[dict[str, Any]],
    ) -> dict[str, Any]:
        previous_map = {str(item.get("sample_key") or ""): item for item in previous_snapshot if str(item.get("sample_key") or "").strip()}
        current_map = {str(item.get("sample_key") or ""): item for item in current_snapshot if str(item.get("sample_key") or "").strip()}
        added_keys = sorted(set(current_map.keys()) - set(previous_map.keys()))
        deleted_keys = sorted(set(previous_map.keys()) - set(current_map.keys()))
        updated_items: list[dict[str, Any]] = []
        for sample_key in sorted(set(current_map.keys()) & set(previous_map.keys())):
            previous_item = previous_map[sample_key]
            current_item = current_map[sample_key]
            changed_fields = sorted(
                [
                    key
                    for key in set(previous_item.keys()) | set(current_item.keys())
                    if previous_item.get(key) != current_item.get(key)
                ]
            )
            if changed_fields:
                updated_items.append(
                    {
                        "sample_key": sample_key,
                        "sample_name": current_item.get("sample_name") or previous_item.get("sample_name") or sample_key,
                        "changed_fields": changed_fields,
                    }
                )
        return {
            "change_count": len(added_keys) + len(deleted_keys) + len(updated_items),
            "added_count": len(added_keys),
            "updated_count": len(updated_items),
            "deleted_count": len(deleted_keys),
            "changes": {
                "added": [
                    {
                        "sample_key": key,
                        "sample_name": current_map[key].get("sample_name") or key,
                    }
                    for key in added_keys
                ],
                "updated": updated_items,
                "deleted": [
                    {
                        "sample_key": key,
                        "sample_name": previous_map[key].get("sample_name") or key,
                    }
                    for key in deleted_keys
                ],
            },
        }

    def _read_fasta_total_length(self, path: Path) -> int | None:
        if not path.is_file():
            return None
        total = 0
        try:
            with path.open("r", encoding="utf-8", errors="ignore") as handle:
                for line in handle:
                    if line.startswith(">"):
                        continue
                    total += len(line.strip())
        except OSError:
            return None
        return total or None

    def _resolve_meta_bin_fasta(self, report_dir: Path, bin_name: str) -> Path | None:
        direct_candidates = [
            report_dir / "BASALT_out" / "meta_drep_out" / "binning_genomes" / f"{bin_name}.fa",
            report_dir / "BASALT_out" / "meta_drep_out" / "binning_genomes" / f"{bin_name}.fasta",
        ]
        for candidate in direct_candidates:
            if candidate.is_file():
                return candidate.resolve()
        for suffix in ("fa", "fasta", "fna"):
            matches = sorted(report_dir.rglob(f"{bin_name}.{suffix}"))
            for candidate in matches:
                if candidate.is_file():
                    return candidate.resolve()
        return None

    def _build_shared_metadata_templates(self, metadata_templates: list[dict[str, Any]]) -> list[dict[str, Any]]:
        template_map: dict[str, dict[str, Any]] = {}

        for item in self._merge_default_metadata_templates(metadata_templates):
            if not isinstance(item, dict):
                continue
            key = str(item.get("key") or "").strip()
            if not key:
                continue
            template_map[key] = {
                "key": key,
                "label": str(item.get("label") or key).strip(),
                "type": str(item.get("type") or "text").strip() or "text",
                "options": [str(option).strip() for option in (item.get("options") or []) if str(option).strip()]
                if isinstance(item.get("options"), list)
                else [],
                "group": str(item.get("group") or "").strip(),
                "requirement": str(item.get("requirement") or "").strip(),
                "placeholder": str(item.get("placeholder") or "").strip(),
                "help_text": str(item.get("help_text") or "").strip(),
                "dictionary_name": str(item.get("dictionary_name") or "").strip(),
            }

        for record in self.store.list_sample_library():
            raw_metadata = str(record.get("custom_metadata_json") or "").strip()
            if not raw_metadata:
                continue
            try:
                items = json.loads(raw_metadata)
            except Exception:
                continue
            if not isinstance(items, list):
                continue
            for item in items:
                if not isinstance(item, dict):
                    continue
                key = str(item.get("key") or "").strip()
                if not key:
                    continue
                template_map[key] = {
                    "key": key,
                    "label": str(item.get("label") or template_map.get(key, {}).get("label") or key).strip(),
                    "type": str(item.get("type") or template_map.get(key, {}).get("type") or "text").strip() or "text",
                    "options": [str(option).strip() for option in (item.get("options") or []) if str(option).strip()]
                    if isinstance(item.get("options"), list)
                    else template_map.get(key, {}).get("options", []),
                    "group": str(item.get("group") or template_map.get(key, {}).get("group") or "").strip(),
                    "requirement": str(item.get("requirement") or template_map.get(key, {}).get("requirement") or "").strip(),
                    "placeholder": str(item.get("placeholder") or template_map.get(key, {}).get("placeholder") or "").strip(),
                    "help_text": str(item.get("help_text") or template_map.get(key, {}).get("help_text") or "").strip(),
                    "dictionary_name": str(item.get("dictionary_name") or template_map.get(key, {}).get("dictionary_name") or "").strip(),
                }

        if "suspected_syndrome" in template_map:
            template_map["suspected_syndrome"] = {
                **template_map["suspected_syndrome"],
                "type": "select",
                "options": [FIXED_SUSPECTED_SYNDROME],
                "requirement": "required",
                "help_text": "脑膜炎奈瑟菌库固定使用脑膜炎/脑膜脑炎症候群。",
                "dictionary_name": "症候群标准词表",
            }

        return list(template_map.values())

    def _merge_default_metadata_templates(self, items: list[dict[str, Any]] | None) -> list[dict[str, Any]]:
        merged: dict[str, dict[str, Any]] = {}
        for position, item in enumerate(DEFAULT_SAMPLE_METADATA_TEMPLATES):
            merged[str(item["key"])] = {
                "key": str(item["key"]),
                "label": str(item.get("label") or item["key"]),
                "type": str(item.get("type") or "text"),
                "options": list(item.get("options") or []),
                "group": str(item.get("group") or "").strip(),
                "requirement": str(item.get("requirement") or "").strip(),
                "placeholder": str(item.get("placeholder") or "").strip(),
                "help_text": str(item.get("help_text") or "").strip(),
                "dictionary_name": str(item.get("dictionary_name") or "").strip(),
                "position": position,
            }
        for item in items or []:
            if not isinstance(item, dict):
                continue
            key = str(item.get("key") or "").strip()
            if not key:
                continue
            current = merged.get(key, {"key": key, "label": key, "type": "text", "options": [], "position": len(merged)})
            merged[key] = {
                "key": key,
                "label": str(item.get("label") or current["label"]).strip(),
                "type": str(item.get("type") or current["type"]).strip() or "text",
                "options": [str(option).strip() for option in (item.get("options") or current["options"]) if str(option).strip()],
                "group": str(item.get("group") or current.get("group") or "").strip(),
                "requirement": str(item.get("requirement") or current.get("requirement") or "").strip(),
                "placeholder": str(item.get("placeholder") or current.get("placeholder") or "").strip(),
                "help_text": str(item.get("help_text") or current.get("help_text") or "").strip(),
                "dictionary_name": str(item.get("dictionary_name") or current.get("dictionary_name") or "").strip(),
                "position": int(item.get("position")) if str(item.get("position") or "").strip().isdigit() else current["position"],
                "updated_at": item.get("updated_at", current.get("updated_at", "")),
            }
        if "suspected_syndrome" in merged:
            merged["suspected_syndrome"] = {
                **merged["suspected_syndrome"],
                "type": "select",
                "options": [FIXED_SUSPECTED_SYNDROME],
                "requirement": "required",
                "help_text": "脑膜炎奈瑟菌库固定使用脑膜炎/脑膜脑炎症候群。",
                "dictionary_name": "症候群标准词表",
            }
        return sorted(merged.values(), key=lambda item: (int(item.get("position") or 0), str(item.get("label") or "")))
