#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import re
import sys
from dataclasses import dataclass
from pathlib import Path


EXPECTED_AA_LENGTHS = {
    "penA": 581,
    "gyrA": 875,
    "parC": 752,
    "rpoB": 1300,
    "folP": 282,
    "mtrR": 210,
}

GENE_PATTERNS = {
    "penA": [
        re.compile(r"\bpena\b", re.I),
        re.compile(r"\bpenicillin[- ]binding protein(?:\s+|[-_])?2\b", re.I),
        re.compile(r"\bpeptidoglycan d,d-transpeptidase pena\b", re.I),
        re.compile(r"\bpbp2\b", re.I),
    ],
    "gyrA": [
        re.compile(r"\bgyra\b", re.I),
        re.compile(r"\bdna gyrase subunit a\b", re.I),
    ],
    "parC": [
        re.compile(r"\bparc\b", re.I),
        re.compile(r"\bdna topoisomerase iv subunit a\b", re.I),
    ],
    "rpoB": [
        re.compile(r"\brpob\b", re.I),
        re.compile(r"\bdna-directed rna polymerase subunit beta(?:\s+rpob)?\b", re.I),
    ],
    "folP": [
        re.compile(r"\bfolp\b", re.I),
        re.compile(r"\bdihydropteroate synthase\b", re.I),
    ],
    "mtrR": [
        re.compile(r"\bmtrr\b", re.I),
        re.compile(r"\btranscriptional regulator mtrr\b", re.I),
    ],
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
class CandidateProtein:
    record_id: str
    description: str
    gene: str
    protein: str


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Assess known Neisseria meningitidis AMR-associated sites from a protein FASTA (.faa)."
    )
    parser.add_argument("faa", type=Path, help="Input protein FASTA (.faa)")
    parser.add_argument(
        "--site-table",
        type=Path,
        default=Path("/Users/wuhhh/Desktop/徐老师/代码/metagenomic/database/NM_mutate/neisseria_meningitidis_snp_amr_associations_literature_updated.csv"),
        help="CSV table containing known AMR-associated sites.",
    )
    parser.add_argument("--output", type=Path, required=True, help="Output CSV path.")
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


def infer_gene(description: str) -> str | None:
    for gene, patterns in GENE_PATTERNS.items():
        if any(pattern.search(description) for pattern in patterns):
            return gene
    return None


def iter_fasta_records(path: Path):
    header = ""
    seq_parts: list[str] = []
    with path.open("r", encoding="utf-8", errors="ignore") as handle:
        for raw_line in handle:
            line = raw_line.strip()
            if not line:
                continue
            if line.startswith(">"):
                if header:
                    yield header, "".join(seq_parts)
                header = line[1:].strip()
                seq_parts = []
                continue
            seq_parts.append(line)
    if header:
        yield header, "".join(seq_parts)


def load_candidate_proteins(path: Path) -> list[CandidateProtein]:
    proteins: list[CandidateProtein] = []
    for header, sequence in iter_fasta_records(path):
        description = header.strip()
        record_id = description.split()[0] if description else ""
        gene = infer_gene(description)
        if gene is None:
            continue
        proteins.append(
            CandidateProtein(
                record_id=record_id,
                description=description,
                gene=gene,
                protein=sequence,
            )
        )
    return proteins


def find_best_candidate(proteins: list[CandidateProtein], gene: str) -> tuple[CandidateProtein | None, list[CandidateProtein]]:
    matches = [protein for protein in proteins if protein.gene == gene]
    if not matches:
        return None, []
    expected = EXPECTED_AA_LENGTHS.get(gene, 0)
    matches.sort(key=lambda item: (abs(len(item.protein) - expected), -len(item.protein), item.record_id))
    return matches[0], matches


def assess_target(candidate: CandidateProtein | None, duplicates: list[CandidateProtein], target: TargetSite) -> dict[str, str]:
    row = {
        "gene": target.gene,
        "drug_class": target.drug_class,
        "drug": target.drug,
        "protein_change": target.protein_change,
        "nucleotide_change": target.nucleotide_change,
        "association": target.association,
        "evidence_strength": target.evidence_strength,
        "record_id": "",
        "description": "",
        "protein_length": "",
        "expected_length": str(EXPECTED_AA_LENGTHS.get(target.gene, "")),
        "status": "",
        "observed_aa": "",
        "present": "",
        "confidence": "",
        "notes": target.notes,
        "source": target.source,
    }
    if candidate is None:
        row["status"] = "gene_not_found_in_faa"
        row["present"] = "na"
        row["confidence"] = "low"
        return row

    row["record_id"] = candidate.record_id
    row["description"] = candidate.description
    row["protein_length"] = str(len(candidate.protein))
    duplicate_note = ""
    if len(duplicates) > 1:
        duplicate_note = f" Multiple candidate proteins found for {target.gene}: {', '.join(x.record_id for x in duplicates)}."

    if target.protein_change:
        match = PROTEIN_CHANGE_RE.match(target.protein_change)
        if match:
            _, pos_text, alt_aa = match.groups()
            pos = int(pos_text)
            if len(candidate.protein) < pos:
                row["status"] = "position_not_covered"
                row["present"] = "na"
                row["confidence"] = "low"
                row["notes"] = f"{target.notes} Selected protein is too short to cover amino-acid position {pos}.{duplicate_note}".strip()
                return row
            observed = candidate.protein[pos - 1]
            row["observed_aa"] = observed
            row["present"] = "yes" if observed == alt_aa else "no"
            row["status"] = "called"
            row["confidence"] = "high"
            if duplicate_note:
                row["notes"] = f"{target.notes}{duplicate_note}".strip()
            return row
        if INSERTION_RE.match(target.protein_change):
            row["status"] = "manual_review_recommended"
            row["present"] = "na"
            row["confidence"] = "low"
            row["notes"] = f"{target.notes} Insertion-style changes should be confirmed on the CDS nucleotide alignment.{duplicate_note}".strip()
            return row

    if target.nucleotide_change:
        row["status"] = "manual_review_recommended"
        row["present"] = "na"
        row["confidence"] = "low"
        row["notes"] = f"{target.notes} Nucleotide-level targets require CDS-level nucleotide alignment.{duplicate_note}".strip()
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
        "description",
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
    faa = args.faa.resolve()
    site_table = args.site_table.resolve()
    output = args.output.resolve()
    if not faa.is_file():
        print(f"Input protein FASTA not found: {faa}", file=sys.stderr)
        return 1
    if not site_table.is_file():
        print(f"Site table not found: {site_table}", file=sys.stderr)
        return 1
    proteins = load_candidate_proteins(faa)
    targets = load_target_sites(site_table)
    cache: dict[str, tuple[CandidateProtein | None, list[CandidateProtein]]] = {}
    rows: list[dict[str, str]] = []
    for target in targets:
        if target.gene not in cache:
            cache[target.gene] = find_best_candidate(proteins, target.gene)
        candidate, duplicates = cache[target.gene]
        rows.append(assess_target(candidate, duplicates, target))
    write_calls(output, rows)
    print(f"Wrote {len(rows)} calls to {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
