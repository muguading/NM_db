#!/usr/bin/env python3
"""Generate deterministic gzip and Brotli sidecars for versioned static assets."""
from __future__ import annotations

import argparse
import gzip
from pathlib import Path

import brotli

COMPRESSIBLE_SUFFIXES = {".css", ".js", ".json", ".map", ".svg"}


def precompress(static_root: Path) -> int:
    count = 0
    for source in sorted(path for path in static_root.rglob("*") if path.is_file() and path.suffix in COMPRESSIBLE_SUFFIXES):
        payload = source.read_bytes()
        source.with_name(f"{source.name}.br").write_bytes(brotli.compress(payload, quality=5))
        source.with_name(f"{source.name}.gz").write_bytes(gzip.compress(payload, compresslevel=5, mtime=0))
        count += 1
    return count


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("static_root", type=Path)
    args = parser.parse_args()
    count = precompress(args.static_root.resolve())
    print(f"precompressed {count} static assets")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
