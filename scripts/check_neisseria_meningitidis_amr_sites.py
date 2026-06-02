#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import re
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from Bio import SeqIO
from Bio.SeqFeature import SeqFeature


EXPECTED_AA_LENGTHS = {
    "penA": 581,
    "gyrA": 875,
    "parC": 752,
    "rpoB": 1300,
    "folP": 282,
    "mtrR": 210,
}

GENE_ALIASES = {
    "penA": {"pena", "pena_1", "pena_2"},
    "gyrA": {"gyra"},
    "parC": {"parc"},
    "rpoB": {"rpob"},
    "folP": {"folp"},
    "mtrR": {"mtrr"},
}

PROTEIN_CHANGE_RE = re.compile(r"^([A-Z])(\d+)([A-Z])$")
INSERTION_RE = re.compile(r"^(\d+)_(\d+)ins([A-Z]+)$")


@dataclass
class TargetSite:
    drug_class: str
    drug: str
    gene: str
    nucleotide_change: str
    protein_change: str
    association: str
    evidence_strength: str
    notes: str
    source: str


@dataclass
class CandidateFeature:
    record_id: str
    locus_tag: str
    gene: str
    product: str
    protein: str
    location: str
    is_start_exact: bool
    is_end_exact: bool


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Assess known Neisseria meningitidis AMR-associated sites from a Prokka/GenBank annotation."
    )
    parser.add_argument("gbk", type=Path, help="Input GenBank file (.gbk/.gbff)")
    parser.add_argument(
        "--site-table",
        type=Path,
        default=Path("/Users/wuhhh/Desktop/徐老师/代码/metagenomic/database/NM_mutate/neisseria_meningitidis_snp_amr_associations_literature_updated.csv"),
        help="CSV table containing known AMR-associated sites.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=None,
        help="Output CSV path. Defaults to <gbk stem>_amr_site_calls.csv next to the input file.",
    )
    return parser.parse_args()


def load_target_sites(path: Path) -> list[TargetSite]:
    rows: list[TargetSite] = []
    with path.open("r", encoding="utf-8", newline="") as handle:
        reader = csv.DictReader(handle)
        for row in reader:
            gene = str(row.get("gene", "")).strip()
            if gene.endswith("_allele"):
                continue
            if not str(row.get("protein_change", "")).strip() and not str(row.get("nucleotide_change", "")).strip():
                continue
            rows.append(
                TargetSite(
                    drug_class=str(row.get("drug_class", "")).strip(),
                    drug=str(row.get("drug", "")).strip(),
                    gene=gene,
                    nucleotide_change=str(row.get("nucleotide_change", "")).strip(),
                    protein_change=str(row.get("protein_change", "")).strip(),
                    association=str(row.get("association", "")).strip(),
                    evidence_strength=str(row.get("evidence_strength", "")).strip(),
                    notes=str(row.get("notes", "")).strip(),
                    source=str(row.get("source", "")).strip(),
                )
            )
    return rows


def iter_candidate_features(gbk_path: Path) -> Iterable[CandidateFeature]:
    for record in SeqIO.parse(str(gbk_path), "genbank"):
        for feature in record.features:
            if feature.type != "CDS":
                continue
            qualifiers = feature.qualifiers
            gene = str((qualifiers.get("gene") or [""])[0]).strip()
            product = str((qualifiers.get("product") or [""])[0]).strip()
            locus_tag = str((qualifiers.get("locus_tag") or [""])[0]).strip()
            protein = str((qualifiers.get("translation") or [""])[0]).strip()
            if not protein:
                continue
            yield CandidateFeature(
                record_id=str(record.id),
                locus_tag=locus_tag,
                gene=gene,
                product=product,
                protein=protein,
                location=str(feature.location),
                is_start_exact=is_exact_position(feature, start=True),
                is_end_exact=is_exact_position(feature, start=False),
            )


def is_exact_position(feature: SeqFeature, *, start: bool) -> bool:
    position = feature.location.start if start else feature.location.end
    return position.__class__.__name__ == "ExactPosition"


def find_best_feature(features: list[CandidateFeature], gene_name: str) -> tuple[CandidateFeature | None, list[CandidateFeature]]:
    aliases = GENE_ALIASES.get(gene_name, {gene_name.lower()})
    matches = [feature for feature in features if feature.gene.lower() in aliases]
    if not matches:
        return None, []
    matches.sort(key=lambda item: (-len(item.protein), item.record_id, item.locus_tag))
    return matches[0], matches


def assess_target(feature: CandidateFeature | None, duplicates: list[CandidateFeature], target: TargetSite) -> dict[str, str]:
    row = {
        "gene": target.gene,
        "drug_class": target.drug_class,
        "drug": target.drug,
        "protein_change": target.protein_change,
        "nucleotide_change": target.nucleotide_change,
        "association": target.association,
        "evidence_strength": target.evidence_strength,
        "record_id": "",
        "locus_tag": "",
        "feature_gene": "",
        "product": "",
        "protein_length": "",
        "expected_length": str(EXPECTED_AA_LENGTHS.get(target.gene, "")),
        "status": "",
        "observed_aa": "",
        "present": "",
        "confidence": "",
        "notes": target.notes,
        "source": target.source,
    }
    if feature is None:
        row["status"] = "gene_not_found"
        row["present"] = "na"
        row["confidence"] = "low"
        return row

    row["record_id"] = feature.record_id
    row["locus_tag"] = feature.locus_tag
    row["feature_gene"] = feature.gene
    row["product"] = feature.product
    row["protein_length"] = str(len(feature.protein))

    expected_length = EXPECTED_AA_LENGTHS.get(target.gene)
    duplicate_note = ""
    if len(duplicates) > 1:
        duplicate_note = f" Multiple CDS candidates found for {target.gene}: {', '.join(item.locus_tag or item.record_id for item in duplicates)}."

    if target.protein_change:
        match = PROTEIN_CHANGE_RE.match(target.protein_change)
        if match:
            ref_aa, pos_text, alt_aa = match.groups()
            pos = int(pos_text)
            if len(feature.protein) < pos:
                row["status"] = "position_not_covered"
                row["present"] = "na"
                row["confidence"] = "low"
                row["notes"] = (
                    f"{target.notes} Selected CDS is too short to cover amino-acid position {pos}."
                    f"{duplicate_note}"
                ).strip()
                return row
            observed = feature.protein[pos - 1]
            row["observed_aa"] = observed
            row["present"] = "yes" if observed == alt_aa else "no"
            if expected_length and len(feature.protein) < int(expected_length * 0.8):
                row["status"] = "called_on_shorter_cds"
                row["confidence"] = "medium"
                row["notes"] = (
                    f"{target.notes} CDS is shorter than expected for {target.gene}; interpret this call cautiously."
                    f"{duplicate_note}"
                ).strip()
            elif not feature.is_start_exact:
                row["status"] = "called_on_partial_5prime_cds"
                row["confidence"] = "low"
                row["notes"] = (
                    f"{target.notes} CDS start is not exact in the GenBank annotation, so residue numbering may be shifted."
                    f"{duplicate_note}"
                ).strip()
            else:
                row["status"] = "called"
                row["confidence"] = "high"
                if duplicate_note:
                    row["notes"] = f"{target.notes}{duplicate_note}".strip()
            return row

        insertion = INSERTION_RE.match(target.protein_change)
        if insertion:
            start_pos, end_pos, inserted = insertion.groups()
            row["status"] = "manual_review_recommended"
            row["present"] = "na"
            row["confidence"] = "low"
            row["notes"] = (
                f"{target.notes} Insertion-style changes such as {target.protein_change} are best confirmed by nucleotide/protein alignment."
                f"{duplicate_note}"
            ).strip()
            return row

    if target.nucleotide_change:
        row["status"] = "manual_review_recommended"
        row["present"] = "na"
        row["confidence"] = "low"
        row["notes"] = (
            f"{target.notes} This target is recorded as a nucleotide-level change ({target.nucleotide_change});"
            " direct confirmation needs CDS nucleotide extraction/alignment."
            f"{duplicate_note}"
        ).strip()
        return row

    row["status"] = "unsupported_target_format"
    row["present"] = "na"
    row["confidence"] = "low"
    return row


def write_calls(path: Path, rows: list[dict[str, str]]) -> None:
    fieldnames = [
        "gene",
        "drug_class",
        "drug",
        "protein_change",
        "nucleotide_change",
        "association",
        "evidence_strength",
        "record_id",
        "locus_tag",
        "feature_gene",
        "product",
        "protein_length",
        "expected_length",
        "status",
        "observed_aa",
        "present",
        "confidence",
        "notes",
        "source",
    ]
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def main() -> int:
    args = parse_args()
    gbk_path = args.gbk.resolve()
    if not gbk_path.is_file():
        print(f"Input GenBank file not found: {gbk_path}", file=sys.stderr)
        return 1
    site_table = args.site_table.resolve()
    if not site_table.is_file():
        print(f"Site table not found: {site_table}", file=sys.stderr)
        return 1
    output_path = args.output.resolve() if args.output else gbk_path.with_name(f"{gbk_path.stem}_amr_site_calls.csv")

    features = list(iter_candidate_features(gbk_path))
    targets = load_target_sites(site_table)
    rows: list[dict[str, str]] = []
    feature_cache: dict[str, tuple[CandidateFeature | None, list[CandidateFeature]]] = {}
    for target in targets:
        cached = feature_cache.get(target.gene)
        if cached is None:
            cached = find_best_feature(features, target.gene)
            feature_cache[target.gene] = cached
        rows.append(assess_target(cached[0], cached[1], target))

    write_calls(output_path, rows)
    print(f"Wrote {len(rows)} calls to {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
