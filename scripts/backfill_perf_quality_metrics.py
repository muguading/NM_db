#!/usr/bin/env python3
"""Backfill deterministic, realistic assembly quality metrics for PERF samples."""

from __future__ import annotations

import argparse
import hashlib
import random
import sqlite3
from pathlib import Path


def bounded_gauss(rng: random.Random, mean: float, sigma: float, low: float, high: float) -> float:
    return min(high, max(low, rng.gauss(mean, sigma)))


def sample_quality(sample_key: str) -> tuple[str, str, str]:
    seed = int.from_bytes(hashlib.sha256(sample_key.encode("utf-8")).digest()[:8], "big")
    rng = random.Random(seed)
    tier_roll = rng.random()

    if tier_roll < 0.84:
        tier = "high"
        completeness = bounded_gauss(rng, 98.35, 1.15, 90.0, 100.0)
        contamination_base = max(0.0, (99.0 - completeness) * 0.16)
        contamination = bounded_gauss(rng, 0.38 + contamination_base, 0.42, 0.0, 4.9)
    elif tier_roll < 0.98:
        tier = "medium"
        if rng.random() < 0.72:
            completeness = bounded_gauss(rng, 87.0, 4.2, 72.0, 89.9)
            contamination_base = max(0.0, (91.0 - completeness) * 0.16)
            contamination = bounded_gauss(rng, 2.0 + contamination_base, 1.15, 0.3, 9.8)
        else:
            completeness = bounded_gauss(rng, 95.0, 2.3, 90.0, 99.5)
            contamination = bounded_gauss(rng, 6.6, 1.25, 5.1, 9.8)
    else:
        tier = "low"
        completeness = bounded_gauss(rng, 75.0, 10.5, 48.0, 91.0)
        contamination_base = max(0.0, (88.0 - completeness) * 0.18)
        contamination = bounded_gauss(rng, 10.8 + contamination_base, 2.2, 10.1, 18.0)

    return f"{completeness:.2f}", f"{contamination:.2f}", tier


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--db",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "sample_database_app" / "data" / "bac_analysis_portal.sqlite3",
    )
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    db_path = args.db.resolve()
    if not db_path.exists():
        raise SystemExit(f"Database not found: {db_path}")

    conn = sqlite3.connect(db_path)
    rows = conn.execute(
        """
        SELECT sample_key
        FROM sample_library
        WHERE sample_key LIKE 'main::perf::%' OR sample_name LIKE 'PERF_%'
        ORDER BY sample_key
        """
    ).fetchall()

    updates: list[tuple[str, str, str]] = []
    counts = {"high": 0, "medium": 0, "low": 0}
    for (sample_key,) in rows:
        completeness, contamination, tier = sample_quality(str(sample_key))
        updates.append((completeness, contamination, str(sample_key)))
        counts[tier] += 1

    if not args.dry_run:
        with conn:
            conn.executemany(
                """
                UPDATE sample_library
                SET completeness = ?, contamination = ?
                WHERE sample_key = ?
                """,
                updates,
            )
    conn.close()

    action = "Would update" if args.dry_run else "Updated"
    print(
        f"{action} {len(updates):,} PERF samples "
        f"(high={counts['high']:,}, medium={counts['medium']:,}, low={counts['low']:,})"
    )


if __name__ == "__main__":
    main()
