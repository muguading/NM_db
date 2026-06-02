#!/usr/bin/env python3
from __future__ import annotations

"""
Convert a Newick tree into an iTOL-style JSON payload.

This script is self-contained and does not require the legacy convert.R helper.
The companion convert.R file is still kept in this folder for workflows that
prefer the original ggtree/fortify-based TSV export.
"""

import argparse
import json
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

CURRENT_DIR = Path(__file__).resolve().parent
if str(CURRENT_DIR) not in sys.path:
    sys.path.insert(0, str(CURRENT_DIR))

from newick_parser import NewickNode, parse_newick_text


@dataclass
class ConvertState:
    next_id: int = 1
    max_depth: float = 0.0
    max_step: int = 0
    has_branch_length: bool = False


def _normalize_branch_length(value: Any) -> float | int:
    if value is None:
        return 0
    numeric = float(value)
    if numeric == 0.0:
        return 0
    return numeric


def _convert_clade(clade: NewickNode, state: ConvertState, result: dict[str, Any], depth: float = 0.0) -> tuple[int, int, int]:
    node_id = state.next_id
    state.next_id += 1

    branch_length = _normalize_branch_length(clade.branch_length)
    if branch_length != 0:
        state.has_branch_length = True
    current_depth = depth + (float(branch_length) if branch_length != 0 else 0.0)
    if current_depth > state.max_depth:
        state.max_depth = current_depth

    children = list(clade.children or [])
    if not children:
        result["leaf"].append(str(node_id))
        result["info"]["names"][str(node_id)] = str(clade.name or f"Leaf_{node_id}")
        result["node"][str(node_id)] = {
            "lf": 1,
            "bl": branch_length,
        }
        return node_id, 1, 0

    child_ids: list[str] = []
    max_child_height = 0
    max_child_step = 0
    for child in children:
        child_id, child_height, child_step = _convert_clade(child, state, result, current_depth)
        child_ids.append(str(child_id))
        max_child_height = max(max_child_height, child_height)
        max_child_step = max(max_child_step, child_step)

    node_payload: dict[str, Any] = {
        "kids": child_ids,
        "bl": branch_length,
    }
    if clade.confidence is not None:
        confidence = float(clade.confidence)
        node_payload["bs"] = int(confidence) if confidence.is_integer() else confidence
    result["node"][str(node_id)] = node_payload
    if clade.name:
        result["info"]["internal_names"][str(node_id)] = {"name": str(clade.name)}
    height = max_child_height + 1
    step = max_child_step + 1
    state.max_step = max(state.max_step, step)
    return node_id, height, step


def _assign_parents(result: dict[str, Any], root_id: int) -> None:
    for node_id, payload in result["node"].items():
        kids = payload.get("kids") or []
        for child_id in kids:
            if child_id in result["node"]:
                result["node"][child_id]["par"] = str(node_id)
    result["node"][str(root_id)].pop("par", None)


def convert_newick_to_itol_json(input_path: Path, tree_name: str = "itol_tree") -> dict[str, Any]:
    root = parse_newick_text(input_path.read_text(encoding="utf-8", errors="ignore"))
    state = ConvertState()
    result: dict[str, Any] = {
        "leaf": [],
        "node": {},
        "info": {
            "popup_info": {},
            "tree_name": tree_name,
            "label_background": {},
            "label_style": {},
            "names": {},
            "internal_names": {},
            "node_style": {},
            "newIDs": {},
            "node_metadata": {},
            "branch_label": {},
            "font_style": {},
            "label_color": {},
        },
        "param": {
            "root": 0,
            "has_brl": 0,
            "max_bootstrap": 1,
            "min_bootstrap": 0,
            "tree_height": 0,
            "tree_steps": 0,
            "have_dups": 0,
        },
    }

    root_id, tree_height, tree_steps = _convert_clade(root, state, result, 0.0)
    _assign_parents(result, root_id)

    for node_id, name in result["info"]["names"].items():
        result["info"]["newIDs"][name] = int(node_id)
    for node_id in result["node"].keys():
        if node_id not in result["info"]["names"]:
            result["info"]["newIDs"][node_id] = int(node_id)

    result["param"]["root"] = root_id
    result["param"]["tree_height"] = max(tree_height, int(state.max_depth) if state.max_depth.is_integer() else state.max_depth)
    result["param"]["tree_steps"] = max(tree_steps, state.max_step)
    result["param"]["has_brl"] = 1 if state.has_branch_length else 0
    return result


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Convert a Newick tree into iTOL-style JSON payload.")
    parser.add_argument("input", help="Input Newick file path")
    parser.add_argument("-o", "--output", help="Output JSON file path. Defaults to <input>.itol.json")
    parser.add_argument("--tree-name", default=None, help="Tree name stored in info.tree_name")
    parser.add_argument("--indent", type=int, default=2, help="JSON indent size")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    input_path = Path(args.input).expanduser().resolve()
    if not input_path.is_file():
      raise SystemExit(f"Input tree not found: {input_path}")
    output_path = Path(args.output).expanduser().resolve() if args.output else input_path.with_suffix(".itol.json")
    payload = convert_newick_to_itol_json(input_path, tree_name=args.tree_name or input_path.stem)
    output_path.write_text(json.dumps(payload, ensure_ascii=False, indent=args.indent), encoding="utf-8")
    print(output_path)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
