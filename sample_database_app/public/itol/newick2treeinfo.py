#!/usr/bin/env python3
from __future__ import annotations

import argparse
import csv
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

CURRENT_DIR = Path(__file__).resolve().parent
if str(CURRENT_DIR) not in sys.path:
    sys.path.insert(0, str(CURRENT_DIR))

from newick_parser import NewickNode, parse_newick_text


@dataclass
class LayoutCursor:
    next_id: int = 1
    next_tip_y: float = 1.0


def _normalize_branch_length(value: Any) -> float:
    if value is None:
        return 0.0
    return float(value)


def _label_for_clade(clade: NewickNode) -> str:
    if clade.name not in (None, ""):
        return str(clade.name)
    if clade.confidence not in (None, ""):
        confidence = float(clade.confidence)
        return str(int(confidence) if confidence.is_integer() else confidence)
    return ""


def _walk_tree(clade: NewickNode, cursor: LayoutCursor, parent_id: int | None, depth: float) -> tuple[list[dict[str, Any]], int, float]:
    node_id = cursor.next_id
    cursor.next_id += 1

    branch_length = _normalize_branch_length(clade.branch_length)
    x = depth + branch_length
    children = list(clade.children or [])

    if not children:
        y = cursor.next_tip_y
        cursor.next_tip_y += 1.0
        row = {
            "parent": parent_id if parent_id is not None else node_id,
            "node": node_id,
            "branch.length": branch_length,
            "label": _label_for_clade(clade),
            "isTip": 1,
            "x": x,
            "y": y,
            "branch": x - branch_length / 2 if branch_length else x,
            "angle": 0,
        }
        return [row], node_id, y

    rows: list[dict[str, Any]] = []
    child_ys: list[float] = []
    for child in children:
        child_rows, _, child_y = _walk_tree(child, cursor, node_id, x)
        rows.extend(child_rows)
        child_ys.append(child_y)

    y = sum(child_ys) / len(child_ys) if child_ys else cursor.next_tip_y
    row = {
        "parent": parent_id if parent_id is not None else node_id,
        "node": node_id,
        "branch.length": branch_length,
        "label": _label_for_clade(clade),
        "isTip": 0,
        "x": x,
        "y": y,
        "branch": x - branch_length / 2 if branch_length else x,
        "angle": 0,
    }
    rows.append(row)
    return rows, node_id, y


def newick_to_treeinfo(input_path: Path) -> list[dict[str, Any]]:
    root = parse_newick_text(input_path.read_text(encoding="utf-8", errors="ignore"))
    rows, _, _ = _walk_tree(root, LayoutCursor(), None, 0.0)
    rows.sort(key=lambda item: int(item["node"]))
    return rows


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Convert Newick tree to treeinfo.tsv compatible with the old convert.R output.")
    parser.add_argument("input", help="Input Newick file")
    parser.add_argument("-o", "--output", help="Output TSV path. Defaults to <input>.treeinfo.tsv")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    input_path = Path(args.input).expanduser().resolve()
    if not input_path.is_file():
        raise SystemExit(f"Input tree not found: {input_path}")
    output_path = Path(args.output).expanduser().resolve() if args.output else input_path.with_suffix(".treeinfo.tsv")
    rows = newick_to_treeinfo(input_path)
    with output_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["parent", "node", "branch.length", "label", "isTip", "x", "y", "branch", "angle"],
            delimiter="\t",
        )
        writer.writeheader()
        writer.writerows(rows)
    print(output_path)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
