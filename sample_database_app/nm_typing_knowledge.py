from __future__ import annotations

import re
import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


MLST_CORE_LOCI = ("abcZ", "adk", "aroE", "fumC", "gdh", "pdhC", "pgm")
KNOWLEDGE_VERSION = "2026-06-05.static-curated"
DEFAULT_REVIEW_PATH = Path(__file__).resolve().parent / "data" / "knowledge_reviews" / "nm_typing_review.json"


SEROGROUPS: list[dict[str, Any]] = [
    {
        "id": "A",
        "name": "Serogroup A",
        "capsule": "A",
        "status": "historically_epidemic",
        "global_signal": "非洲脑膜炎带历史性大流行血清群；A 群结合疫苗推广后，多地发病显著下降。",
        "clinical_note": "一旦检出仍需按侵袭性脑膜炎奈瑟菌处理，重点核对旅行史、疫苗史和聚集性线索。",
        "vaccine_relevance": "MenACWY 覆盖 A 群。",
        "typing_markers": ["capsule locus A", "ctr/cps 完整性", "MLST clonal complex"],
        "common_lineages": ["ST-5 complex", "ST-7 complex"],
        "priority": "high",
    },
    {
        "id": "B",
        "name": "Serogroup B",
        "capsule": "B",
        "status": "endemic_outbreak",
        "global_signal": "欧美和部分高收入国家常见；青少年和高校聚集性事件中需要特别敏感。",
        "clinical_note": "B 群多糖与人体神经细胞黏附分子相似，疫苗策略依赖蛋白抗原组合；需结合 fHbp、NHBA、NadA、PorA/FetA 等抗原信息。",
        "vaccine_relevance": "MenB 疫苗相关；MenACWY 不覆盖 B 群。",
        "typing_markers": ["capsule locus B", "fHbp", "NHBA", "NadA", "PorA VR", "FetA VR"],
        "common_lineages": ["ST-32 complex", "ST-41/44 complex", "ST-269 complex"],
        "priority": "high",
    },
    {
        "id": "C",
        "name": "Serogroup C",
        "capsule": "C",
        "status": "hyperinvasive",
        "global_signal": "可引发暴发和聚集性病例；中国及部分地区需特别关注 ST-4821 complex 与 C 群组合。",
        "clinical_note": "C 群阳性时建议同步查看 ST/cc、PorA/FetA 和耐药位点，避免只给出血清群而漏掉传播风险。",
        "vaccine_relevance": "MenACWY 覆盖 C 群。",
        "typing_markers": ["capsule locus C", "MLST clonal complex", "PorA VR", "FetA VR"],
        "common_lineages": ["ST-11 complex", "ST-4821 complex", "ST-8 complex"],
        "priority": "critical",
    },
    {
        "id": "W",
        "name": "Serogroup W",
        "capsule": "W",
        "status": "emerging_hyperinvasive",
        "global_signal": "与国际旅行、朝觐相关暴发及多个国家的 cc11 谱系扩张有关。",
        "clinical_note": "W 群 + ST-11 complex 是必须抬高优先级的组合，临床表现可不典型。",
        "vaccine_relevance": "MenACWY 覆盖 W 群。",
        "typing_markers": ["capsule locus W", "MLST clonal complex", "PorA/FetA"],
        "common_lineages": ["ST-11 complex"],
        "priority": "critical",
    },
    {
        "id": "X",
        "name": "Serogroup X",
        "capsule": "X",
        "status": "regional_outbreak",
        "global_signal": "在非洲脑膜炎带出现过暴发；全球监测中数量少但公共卫生意义不低。",
        "clinical_note": "X 群阳性不应被当作低价值结果；需要复核 cps、ST/cc 与地理流行病学背景。",
        "vaccine_relevance": "传统 MenACWY 不覆盖 X 群；部分新型五价疫苗覆盖 X 群。",
        "typing_markers": ["capsule locus X", "MLST clonal complex"],
        "common_lineages": ["ST-181 complex", "ST-751 complex"],
        "priority": "high",
    },
    {
        "id": "Y",
        "name": "Serogroup Y",
        "capsule": "Y",
        "status": "endemic_increasing",
        "global_signal": "在美国等地区为重要血清群；成人和肺炎表现相关线索需要关注。",
        "clinical_note": "Y 群检出时应结合年龄、基础疾病、侵袭性来源和 ST-23 complex 等谱系背景解释。",
        "vaccine_relevance": "MenACWY 覆盖 Y 群。",
        "typing_markers": ["capsule locus Y", "MLST clonal complex"],
        "common_lineages": ["ST-23 complex", "ST-167 complex"],
        "priority": "high",
    },
    {
        "id": "NG",
        "name": "Non-groupable / capsule-null",
        "capsule": "缺失、沉默或不可分群",
        "status": "carriage_context",
        "global_signal": "常见于携带株，但并不自动排除侵袭性风险；需要区分技术失败、cps 缺失和 capsule-null locus。",
        "clinical_note": "血液/CSF 等侵袭性样本中出现不可分群结果，必须复核物种鉴定、cps 区域和测序质量。",
        "vaccine_relevance": "无法直接用常规血清群疫苗覆盖关系解释。",
        "typing_markers": ["ctrA/ctrB", "cps locus", "cnl", "assembly completeness"],
        "common_lineages": ["ST-198 complex", "ST-53 complex", "carriage-associated lineages"],
        "priority": "moderate",
    },
]


CLONAL_COMPLEXES: list[dict[str, Any]] = [
    {
        "id": "cc11",
        "name": "ST-11 complex",
        "representative_sts": ["ST-11"],
        "typical_serogroups": ["C", "W"],
        "risk_level": "critical",
        "interpretation": "典型高侵袭性谱系；与 C/W 群暴发和快速传播风险相关。",
        "watch_for": ["W:cc11", "C:cc11", "旅行/朝觐相关", "医院或学校聚集"],
    },
    {
        "id": "cc32",
        "name": "ST-32 / ET-5 complex",
        "representative_sts": ["ST-32", "ST-33"],
        "typical_serogroups": ["B"],
        "risk_level": "high",
        "interpretation": "经典 B 群高侵袭性谱系之一，适合联动查看 MenB 抗原位点。",
        "watch_for": ["B 群病例", "青少年/高校", "fHbp/PorA/FetA"],
    },
    {
        "id": "cc41_44",
        "name": "ST-41/44 complex",
        "representative_sts": ["ST-41", "ST-44"],
        "typical_serogroups": ["B"],
        "risk_level": "high",
        "interpretation": "B 群常见侵袭性谱系；报告中建议保留完整 cc 名称，避免拆成两个无关 ST。",
        "watch_for": ["B 群", "MenB 抗原谱", "地区性聚集"],
    },
    {
        "id": "cc269",
        "name": "ST-269 complex",
        "representative_sts": ["ST-269"],
        "typical_serogroups": ["B"],
        "risk_level": "high",
        "interpretation": "与 B 群侵袭性疾病相关，欧洲和北美监测中常被单独关注。",
        "watch_for": ["B 群", "青少年病例", "抗原覆盖评估"],
    },
    {
        "id": "cc4821",
        "name": "ST-4821 complex",
        "representative_sts": ["ST-4821"],
        "typical_serogroups": ["C", "B"],
        "risk_level": "critical",
        "interpretation": "中国监测中非常关键的高风险谱系；C 群组合尤其需要公共卫生警觉。",
        "watch_for": ["C:cc4821", "B:cc4821", "中国本地传播", "耐药位点联动复核"],
    },
    {
        "id": "cc23",
        "name": "ST-23 complex",
        "representative_sts": ["ST-23"],
        "typical_serogroups": ["Y"],
        "risk_level": "high",
        "interpretation": "Y 群常见谱系；成人病例、肺炎或基础疾病场景中需要纳入解释。",
        "watch_for": ["Y 群", "成人/老年病例", "肺炎表现"],
    },
    {
        "id": "cc22",
        "name": "ST-22 complex",
        "representative_sts": ["ST-22"],
        "typical_serogroups": ["W", "Y"],
        "risk_level": "moderate",
        "interpretation": "W/Y 相关谱系；风险解释需更多依赖样本来源、聚集性和区域背景。",
        "watch_for": ["W 群", "Y 群", "地区趋势"],
    },
    {
        "id": "cc8",
        "name": "ST-8 / A4 cluster",
        "representative_sts": ["ST-8"],
        "typical_serogroups": ["C"],
        "risk_level": "high",
        "interpretation": "C 群相关高侵袭性谱系；历史暴发和地区扩散监测中有价值。",
        "watch_for": ["C 群", "聚集性病例", "PorA/FetA"],
    },
    {
        "id": "cc5",
        "name": "ST-5 complex",
        "representative_sts": ["ST-5"],
        "typical_serogroups": ["A"],
        "risk_level": "high",
        "interpretation": "A 群历史大流行谱系；在 A 群疫苗后时代检出时应仔细复核输入和旅行线索。",
        "watch_for": ["A 群", "脑膜炎带旅行史", "疫苗史"],
    },
    {
        "id": "cc213",
        "name": "ST-213 complex",
        "representative_sts": ["ST-213"],
        "typical_serogroups": ["B", "C"],
        "risk_level": "moderate",
        "interpretation": "地区性重要谱系；单独 ST 风险判断有限，需结合血清群和样本场景。",
        "watch_for": ["B/C 群", "地方监测趋势", "耐药背景"],
    },
]


INTERPRETATION_RULES: list[dict[str, Any]] = [
    {
        "id": "serogroup_first_not_enough",
        "title": "血清群不是风险结论",
        "body": "血清群回答的是 capsule 多糖类别；传播和侵袭性判断必须同时看 ST/cc、样本来源、病例关系和地区流行趋势。",
    },
    {
        "id": "st_without_cc",
        "title": "ST 必须尽量映射 clonal complex",
        "body": "同一个 ST 数字对非专业用户意义很弱；报告中应优先显示 ST + clonal complex + 7 个 MLST 位点完整性。",
    },
    {
        "id": "capsule_switch",
        "title": "警惕 capsule switching",
        "body": "ST/cc 与血清群不符合常见组合时，不要立刻判错；应复核 cps 区域、污染、混样和潜在荚膜转换。",
    },
    {
        "id": "invasive_source",
        "title": "侵袭性样本优先级上调",
        "body": "血液、CSF 或无菌部位样本中，NG、少见血清群或低频 ST 也不能被轻描淡写处理。",
    },
    {
        "id": "vaccine_language",
        "title": "疫苗覆盖只能作为解释线索",
        "body": "MenACWY、MenB 或五价疫苗覆盖关系不等同于个体保护结论；临床处置仍以指南和公共卫生要求为准。",
    },
]


SOURCES: list[dict[str, str]] = [
    {
        "label": "CDC Clinical Overview of Meningococcal Disease",
        "url": "https://www.cdc.gov/meningococcal/hcp/clinical/index.html",
    },
    {
        "label": "CDC Yellow Book: Meningococcal Disease",
        "url": "https://www.cdc.gov/yellow-book/hcp/travel-associated-infections-diseases/meningococcal-disease.html",
    },
    {
        "label": "WHO Meningococcal meningitis vaccine standardization",
        "url": "https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/meningococcal-meningitis",
    },
    {
        "label": "PubMLST Neisseria sequence definition database",
        "url": "https://pubmlst.org/neisseria/",
    },
]


def build_nm_typing_knowledge() -> dict[str, Any]:
    serogroups = [dict(item) for item in SEROGROUPS]
    complexes = [dict(item) for item in CLONAL_COMPLEXES]
    review = load_nm_typing_review()
    return {
        "name": "Neisseria meningitidis serogroup and ST knowledge base",
        "description": "用于把脑膜炎奈瑟菌血清群、MLST ST 与 clonal complex 转换成可审阅的公共卫生解释。",
        "version": KNOWLEDGE_VERSION,
        "review": review,
        "mlst_core_loci": list(MLST_CORE_LOCI),
        "serogroup_count": len(serogroups),
        "clonal_complex_count": len(complexes),
        "critical_count": sum(1 for item in [*serogroups, *complexes] if item.get("priority") == "critical" or item.get("risk_level") == "critical"),
        "serogroups": serogroups,
        "clonal_complexes": complexes,
        "interpretation_rules": [dict(item) for item in INTERPRETATION_RULES],
        "sources": [dict(item) for item in SOURCES],
    }


def interpret_nm_typing(*, st: Any = "", serogroup: Any = "", sample_source: Any = "", specimen: Any = "") -> dict[str, Any]:
    normalized_st = normalize_st(st)
    normalized_serogroup = normalize_serogroup(serogroup)
    source_text = " ".join(str(value or "") for value in (sample_source, specimen)).lower()
    serogroup_record = find_serogroup(normalized_serogroup)
    complex_record = find_clonal_complex(normalized_st)
    reasons: list[str] = []
    recommendations: list[str] = []
    tags: list[str] = []

    risk = "routine"
    if serogroup_record:
        risk = max_risk(risk, priority_to_risk(serogroup_record.get("priority")))
        reasons.append(f"血清群 {normalized_serogroup}：{serogroup_record.get('global_signal')}")
        tags.append(f"serogroup:{normalized_serogroup}")
    elif normalized_serogroup:
        reasons.append(f"血清群 {normalized_serogroup} 不在当前重点知识库内，建议复核 cps 区域和原始分型输出。")
        recommendations.append("复核血清群原始结果，必要时补充 ctr/cps 区域比对。")

    if complex_record:
        risk = max_risk(risk, complex_record.get("risk_level"))
        reasons.append(f"{complex_record.get('name')}：{complex_record.get('interpretation')}")
        tags.append(complex_record.get("id") or "")
        recommendations.extend(str(item) for item in complex_record.get("watch_for") or [])
    elif normalized_st:
        reasons.append(f"{normalized_st} 暂未映射到当前重点 clonal complex；单独 ST 数字不应作为风险结论。")
        recommendations.append("补充/核对 clonal complex 映射，并保留 7 个 MLST loci 证据。")

    if normalized_serogroup and complex_record:
        typical = {normalize_serogroup(item) for item in complex_record.get("typical_serogroups") or []}
        if typical and normalized_serogroup not in typical:
            risk = max_risk(risk, "high")
            reasons.append("血清群与该 clonal complex 的常见组合不一致，需排除 capsule switching、污染或混样。")
            recommendations.append("复核 cps 区域、组装完整性和样本混杂信号。")
            tags.append("capsule-switch-review")

    invasive_source = any(keyword in source_text for keyword in ("blood", "csf", "cerebrospinal", "脑脊液", "血液", "无菌", "sterile"))
    if invasive_source:
        risk = max_risk(risk, "high")
        reasons.append("样本来源提示侵袭性场景，少见或不可分群结果也不能降级处理。")
        recommendations.append("按侵袭性脑膜炎奈瑟菌结果进行临床与公共卫生复核。")
        tags.append("invasive-source")

    if normalized_serogroup in {"C", "W"} and complex_record and str(complex_record.get("id") or "") == "cc11":
        risk = max_risk(risk, "critical")
        reasons.append(f"{normalized_serogroup} 群 + ST-11 complex 是高优先级组合，需主动评估聚集性和传播风险。")
        recommendations.append("立即核对同科室/同时间窗相似 ST 或血清群样本。")
        tags.append(f"{normalized_serogroup}:cc11")

    if normalized_serogroup == "C" and complex_record and str(complex_record.get("id") or "") == "cc4821":
        risk = max_risk(risk, "critical")
        reasons.append("C 群 + ST-4821 complex 是中国本地监测中必须抬高优先级的组合。")
        recommendations.append("联动查看耐药位点、PorA/FetA，并进行本地传播线索排查。")
        tags.append("C:cc4821")

    if normalized_serogroup in {"NG", "NON-GROUPABLE"}:
        recommendations.append("不可分群结果需区分 capsule-null、cps 缺失和技术失败。")

    recommendations = unique_text(recommendations)[:6]
    if not recommendations:
        recommendations = ["保留 ST、clonal complex、血清群、PorA/FetA 与样本来源共同解释，避免只报告单一字段。"]
    if not reasons:
        risk = "unknown"
        reasons = ["当前样本缺少可用于 NM 分型解释的 ST 或血清群信息。"]
        recommendations = ["补充分型结果后再生成公共卫生解释。"]

    return {
        "risk_level": risk,
        "risk_label": risk_label(risk),
        "normalized_st": normalized_st,
        "normalized_serogroup": normalized_serogroup,
        "clonal_complex": dict(complex_record) if complex_record else {},
        "serogroup": dict(serogroup_record) if serogroup_record else {},
        "summary": build_interpretation_summary(risk, normalized_st, normalized_serogroup, complex_record, serogroup_record),
        "reasons": unique_text(reasons),
        "recommendations": recommendations,
        "tags": [tag for tag in unique_text(tags) if tag],
        "version": KNOWLEDGE_VERSION,
    }


def load_nm_typing_review(path: Path = DEFAULT_REVIEW_PATH) -> dict[str, Any]:
    default = default_nm_typing_review()
    try:
        payload = json.loads(path.read_text(encoding="utf-8")) if path.is_file() else {}
    except Exception:
        payload = {}
    if not isinstance(payload, dict):
        payload = {}
    merged = {**default, **payload}
    merged["status"] = nm_review_status(merged)
    merged["is_current_version"] = str(merged.get("version") or "") == KNOWLEDGE_VERSION
    merged["history"] = [item for item in (merged.get("history") or []) if isinstance(item, dict)][-20:]
    return merged


def save_nm_typing_review(
    *,
    operator: str = "",
    status: str = "reviewed",
    note: str = "",
    evidence_level: str = "curated",
    path: Path = DEFAULT_REVIEW_PATH,
) -> dict[str, Any]:
    current = load_nm_typing_review(path)
    reviewed_at = datetime.now(timezone.utc).isoformat()
    normalized_status = str(status or "reviewed").strip().lower()
    if normalized_status not in {"draft", "reviewed", "needs_update", "deprecated"}:
        raise ValueError("NM 分型知识库审阅状态只支持 draft / reviewed / needs_update / deprecated")
    record = {
        "version": KNOWLEDGE_VERSION,
        "status": normalized_status,
        "reviewer": str(operator or "").strip() or "system",
        "reviewed_at": reviewed_at,
        "note": str(note or "").strip(),
        "evidence_level": str(evidence_level or "curated").strip() or "curated",
    }
    history = [item for item in (current.get("history") or []) if isinstance(item, dict)]
    history.append(record)
    payload = {
        **current,
        **record,
        "history": history[-20:],
    }
    payload["status"] = nm_review_status(payload)
    payload["is_current_version"] = True
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    return payload


def default_nm_typing_review() -> dict[str, Any]:
    return {
        "version": KNOWLEDGE_VERSION,
        "status": "draft",
        "reviewer": "",
        "reviewed_at": "",
        "note": "静态 curated 基线，等待本地专家审阅确认。",
        "evidence_level": "curated",
        "cadence": "建议每季度审阅一次，暴发或 PubMLST/指南更新后立即复审。",
        "history": [],
    }


def nm_review_status(payload: dict[str, Any]) -> str:
    status = str(payload.get("status") or "draft").strip().lower()
    if str(payload.get("version") or "") != KNOWLEDGE_VERSION:
        return "needs_update"
    if status not in {"draft", "reviewed", "needs_update", "deprecated"}:
        return "draft"
    return status


def normalize_st(value: Any) -> str:
    text = str(value or "").strip()
    if not text or text in {"-", "未分型", "NA", "N/A"}:
        return ""
    match = re.search(r"(?:ST[-_\s]*)?(\d+)", text, flags=re.IGNORECASE)
    return f"ST-{match.group(1)}" if match else text.upper()


def normalize_serogroup(value: Any) -> str:
    text = str(value or "").strip()
    if not text or text in {"-", "未判定", "NA", "N/A"}:
        return ""
    upper = text.upper()
    if "NON" in upper or "不可" in text or "未分群" in text or "NG" == upper:
        return "NG"
    match = re.search(r"(?:SEROGROUP|GROUP|血清群)?\s*([ABCWXY])\b", upper)
    return match.group(1) if match else upper


def find_serogroup(serogroup: str) -> dict[str, Any] | None:
    return next((item for item in SEROGROUPS if normalize_serogroup(item.get("id")) == serogroup), None)


def find_clonal_complex(st: str) -> dict[str, Any] | None:
    if not st:
        return None
    return next((item for item in CLONAL_COMPLEXES if st in {normalize_st(value) for value in item.get("representative_sts") or []}), None)


def priority_to_risk(value: Any) -> str:
    return {"critical": "critical", "high": "high", "moderate": "moderate"}.get(str(value or "").lower(), "routine")


def max_risk(current: Any, candidate: Any) -> str:
    order = {"unknown": 0, "routine": 1, "moderate": 2, "high": 3, "critical": 4}
    current_key = str(current or "routine").lower()
    candidate_key = str(candidate or "routine").lower()
    return candidate_key if order.get(candidate_key, 1) > order.get(current_key, 1) else current_key


def risk_label(value: Any) -> str:
    return {
        "critical": "高优先级",
        "high": "需关注",
        "moderate": "中等关注",
        "routine": "常规解释",
        "unknown": "信息不足",
    }.get(str(value or "").lower(), "常规解释")


def build_interpretation_summary(
    risk: str,
    st: str,
    serogroup: str,
    complex_record: dict[str, Any] | None,
    serogroup_record: dict[str, Any] | None,
) -> str:
    typing_parts = [item for item in (serogroup and f"{serogroup} 群", st, complex_record and complex_record.get("name")) if item]
    if not typing_parts:
        return "当前样本缺少 ST/血清群信息，暂不能生成可靠 NM 分型解释。"
    lead = " / ".join(str(item) for item in typing_parts)
    if risk == "critical":
        return f"{lead} 命中高优先级分型组合，应立即纳入聚集性和传播风险复核。"
    if risk == "high":
        return f"{lead} 具有明确公共卫生解释价值，建议同步查看来源、时间窗和耐药/抗原位点。"
    if serogroup_record or complex_record:
        return f"{lead} 已匹配本地 NM 分型知识库，可作为报告解释和后续监测标签。"
    return f"{lead} 未命中重点谱系，仍需保留完整证据链，避免仅凭单一字段降级。"


def unique_text(values: list[str]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for raw in values:
        text = str(raw or "").strip()
        if not text or text in seen:
            continue
        seen.add(text)
        result.append(text)
    return result
