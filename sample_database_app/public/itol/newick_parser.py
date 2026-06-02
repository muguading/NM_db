#!/usr/bin/env python3
from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class NewickNode:
    name: str | None = None
    branch_length: float | None = None
    confidence: float | None = None
    children: list["NewickNode"] = field(default_factory=list)


class NewickParser:
    def __init__(self, text: str):
        self.text = text.strip()
        self.length = len(self.text)
        self.index = 0

    def parse(self) -> NewickNode:
        if not self.text:
            raise ValueError("Empty Newick text")
        node = self._parse_subtree()
        self._skip_ws()
        if self._peek() == ";":
            self.index += 1
        self._skip_ws()
        if self.index != self.length:
            raise ValueError(f"Unexpected trailing content at position {self.index}")
        return node

    def _parse_subtree(self) -> NewickNode:
        self._skip_ws()
        if self._peek() == "(":
            self.index += 1
            children: list[NewickNode] = []
            while True:
                children.append(self._parse_subtree())
                self._skip_ws()
                current = self._peek()
                if current == ",":
                    self.index += 1
                    continue
                if current == ")":
                    self.index += 1
                    break
                raise ValueError(f"Unexpected token {current!r} at position {self.index}")
            label = self._parse_label()
            branch_length = self._parse_branch_length()
            node = NewickNode(branch_length=branch_length, children=children)
            if label:
                confidence = _parse_confidence(label)
                if confidence is not None:
                    node.confidence = confidence
                else:
                    node.name = label
            return node
        label = self._parse_label()
        branch_length = self._parse_branch_length()
        return NewickNode(name=label or None, branch_length=branch_length, children=[])

    def _parse_label(self) -> str:
        self._skip_ws()
        current = self._peek()
        if current in {None, ":", ",", ")", ";"}:
            return ""
        if current in {'"', "'"}:
            quote = current
            self.index += 1
            start = self.index
            while self.index < self.length and self.text[self.index] != quote:
                self.index += 1
            if self.index >= self.length:
                raise ValueError("Unterminated quoted label")
            label = self.text[start:self.index]
            self.index += 1
            return label.strip()
        start = self.index
        while self.index < self.length and self.text[self.index] not in {":", ",", ")", ";"}:
            self.index += 1
        return self.text[start:self.index].strip()

    def _parse_branch_length(self) -> float | None:
        self._skip_ws()
        if self._peek() != ":":
            return None
        self.index += 1
        self._skip_ws()
        start = self.index
        while self.index < self.length and self.text[self.index] not in {",", ")", ";"}:
            self.index += 1
        raw = self.text[start:self.index].strip()
        if not raw:
            return None
        try:
            return float(raw)
        except ValueError as exc:
            raise ValueError(f"Invalid branch length {raw!r}") from exc

    def _skip_ws(self) -> None:
        while self.index < self.length and self.text[self.index].isspace():
            self.index += 1

    def _peek(self) -> str | None:
        if self.index >= self.length:
            return None
        return self.text[self.index]


def _parse_confidence(value: str) -> float | None:
    try:
        return float(value)
    except ValueError:
        return None


def parse_newick_text(text: str) -> NewickNode:
    return NewickParser(text).parse()

