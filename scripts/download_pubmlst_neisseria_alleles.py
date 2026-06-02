#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import unquote
from urllib.request import Request, urlopen


BASE_URL = "https://rest.pubmlst.org/db/pubmlst_neisseria_seqdef"
DEFAULT_OUTPUT = Path("sample_database_app/data/pubmlst/neisseria_meningitidis_api")
PUBMLST_API_KEY = os.environ.get("PUBMLST_API_KEY", "").strip()


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Download PubMLST Neisseria meningitidis locus allele FASTA files."
    )
    parser.add_argument("--out", type=Path, default=DEFAULT_OUTPUT, help="Output directory.")
    parser.add_argument("--force", action="store_true", help="Re-download existing FASTA files.")
    parser.add_argument("--sleep", type=float, default=0.08, help="Pause between loci to be polite.")
    parser.add_argument("--workers", type=int, default=6, help="Concurrent locus downloads.")
    parser.add_argument("--limit", type=int, default=0, help="Debug: download only first N loci.")
    parser.add_argument("--api-key-stdin", action="store_true", help="Read PubMLST API key from standard input.")
    args = parser.parse_args()
    global PUBMLST_API_KEY
    if args.api_key_stdin:
        PUBMLST_API_KEY = sys.stdin.readline().strip()

    output_root = args.out.resolve()
    allele_dir = output_root / "alleles"
    allele_dir.mkdir(parents=True, exist_ok=True)

    started_at = datetime.now(timezone.utc).isoformat()
    print(f"[pubmlst] output: {output_root}")
    print("[pubmlst] fetching loci list...")
    loci_payload = fetch_json(f"{BASE_URL}/loci?return_all=1")
    loci_urls = loci_payload.get("loci") if isinstance(loci_payload, dict) else []
    if not isinstance(loci_urls, list) or not loci_urls:
        raise RuntimeError("No loci returned from PubMLST.")
    if args.limit:
        loci_urls = loci_urls[: args.limit]

    (output_root / "loci.json").write_text(
        json.dumps(
            {
                "source": f"{BASE_URL}/loci?return_all=1",
                "records": len(loci_urls),
                "downloaded_at": started_at,
                "loci": loci_urls,
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )

    manifest_path = output_root / "manifest.jsonl"
    summary: list[dict[str, object]] = []
    errors: list[dict[str, str]] = []

    worker_count = max(1, min(int(args.workers or 1), 12))
    print(f"[pubmlst] downloading {len(loci_urls)} loci with {worker_count} workers...", flush=True)

    with manifest_path.open("w", encoding="utf-8") as manifest:
        with ThreadPoolExecutor(max_workers=worker_count) as pool:
            future_map = {
                pool.submit(download_locus, str(locus_url), output_root, allele_dir, args.force, max(0.0, args.sleep)): str(locus_url)
                for locus_url in loci_urls
            }
            for done_count, future in enumerate(as_completed(future_map), start=1):
                locus_url = future_map[future]
                try:
                    meta = future.result()
                    summary.append(meta)
                    manifest.write(json.dumps(meta, ensure_ascii=False) + "\n")
                    print(
                        f"[{done_count:04d}/{len(loci_urls):04d}] {str(meta['status']):10s} {meta['locus']} ({meta['allele_count']} alleles)",
                        flush=True,
                    )
                except Exception as exc:
                    error = {"locus_url": locus_url, "error": str(exc)}
                    errors.append(error)
                    manifest.write(json.dumps({"status": "error", **error}, ensure_ascii=False) + "\n")
                    print(f"[{done_count:04d}/{len(loci_urls):04d}] ERROR {locus_url}: {exc}", file=sys.stderr, flush=True)
                manifest.flush()

    summary_payload = {
        "source_database": "pubmlst_neisseria_seqdef",
        "base_url": BASE_URL,
        "started_at": started_at,
        "finished_at": datetime.now(timezone.utc).isoformat(),
        "locus_count": len(loci_urls),
        "downloaded_or_present": len(summary),
        "error_count": len(errors),
        "total_alleles": sum(int(item.get("allele_count") or 0) for item in summary),
        "output_root": str(output_root),
        "allele_dir": str(allele_dir),
        "manifest": str(manifest_path),
        "errors": errors,
        "authenticated": bool(PUBMLST_API_KEY),
        "pubmlst_note": (
            "Authenticated PubMLST REST request using PUBMLST_API_KEY."
            if PUBMLST_API_KEY
            else "Unauthenticated PubMLST REST access may be restricted to records submitted on or before 2024-12-31."
        ),
    }
    (output_root / "summary.json").write_text(json.dumps(summary_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary_payload, ensure_ascii=False, indent=2))
    return 1 if errors else 0


def fetch_json(url: str) -> dict:
    return json.loads(fetch_text(url))


def download_locus(locus_url: str, output_root: Path, allele_dir: Path, force: bool, sleep_seconds: float) -> dict[str, object]:
    inferred_locus_id = unquote(locus_url.rstrip("/").split("/")[-1])
    inferred_safe_name = safe_filename(inferred_locus_id)
    inferred_fasta_path = allele_dir / f"{inferred_safe_name}.fasta"
    inferred_meta_path = allele_dir / f"{inferred_safe_name}.json"
    if inferred_fasta_path.is_file() and inferred_meta_path.is_file() and inferred_fasta_path.stat().st_size > 0 and not force:
        try:
            meta = json.loads(inferred_meta_path.read_text(encoding="utf-8"))
        except Exception:
            meta = {}
        allele_count = int(meta.get("allele_count") or count_fasta_records(inferred_fasta_path.read_text(encoding="utf-8", errors="replace")))
        return {
            **meta,
            "locus": str(meta.get("locus") or inferred_locus_id),
            "safe_name": str(meta.get("safe_name") or inferred_safe_name),
            "allele_count": allele_count,
            "fasta": str(inferred_fasta_path.relative_to(output_root)),
            "locus_url": str(meta.get("locus_url") or locus_url),
            "status": "skipped",
            "downloaded_at": datetime.now(timezone.utc).isoformat(),
        }

    locus_payload = fetch_json(locus_url)
    locus_id = str(locus_payload.get("id") or locus_url.rstrip("/").split("/")[-1])
    fasta_url = str(locus_payload.get("alleles_fasta") or f"{locus_url}/alleles_fasta")
    safe_name = safe_filename(locus_id)
    fasta_path = allele_dir / f"{safe_name}.fasta"
    meta_path = allele_dir / f"{safe_name}.json"

    if fasta_path.is_file() and fasta_path.stat().st_size > 0 and not force:
        fasta_text = fasta_path.read_text(encoding="utf-8", errors="replace")
        status = "skipped"
    else:
        time.sleep(sleep_seconds)
        fasta_text = fetch_text(fasta_url)
        if not fasta_text.strip().startswith(">"):
            raise RuntimeError("alleles_fasta response is not FASTA")
        fasta_path.write_text(fasta_text, encoding="utf-8")
        status = "downloaded"

    allele_count = count_fasta_records(fasta_text)
    meta = {
        "locus": locus_id,
        "safe_name": safe_name,
        "data_type": locus_payload.get("data_type", ""),
        "locus_type": locus_payload.get("locus_type", ""),
        "coding_sequence": locus_payload.get("coding_sequence", None),
        "length": locus_payload.get("length", ""),
        "length_varies": locus_payload.get("length_varies", None),
        "allele_count": allele_count,
        "fasta": str(fasta_path.relative_to(output_root)),
        "locus_url": locus_url,
        "alleles_fasta_url": fasta_url,
        "status": status,
        "downloaded_at": datetime.now(timezone.utc).isoformat(),
        "message": locus_payload.get("message", ""),
    }
    meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    return meta


def fetch_text(url: str, *, retries: int = 8) -> str:
    last_error: Exception | None = None
    for attempt in range(1, retries + 1):
        try:
            headers = {
                "Accept": "application/json,text/plain,*/*",
                "User-Agent": "sample-db-pubmlst-downloader/1.0",
            }
            if PUBMLST_API_KEY:
                headers["X-API-Key"] = PUBMLST_API_KEY
            request = Request(url, headers=headers)
            with urlopen(request, timeout=60) as response:
                charset = response.headers.get_content_charset() or "utf-8"
                return response.read().decode(charset, errors="replace")
        except HTTPError as exc:
            last_error = exc
            if attempt == retries:
                break
            retry_after = exc.headers.get("Retry-After") if exc.headers else ""
            if exc.code == 429:
                try:
                    pause = float(retry_after)
                except Exception:
                    pause = 12.0 * attempt
            else:
                pause = 1.5 * attempt
            time.sleep(pause)
        except (URLError, TimeoutError) as exc:
            last_error = exc
            if attempt == retries:
                break
            time.sleep(1.5 * attempt)
    raise RuntimeError(f"failed to fetch {url}: {last_error}")


def count_fasta_records(text: str) -> int:
    return sum(1 for line in text.splitlines() if line.startswith(">"))


def safe_filename(locus_id: str) -> str:
    safe = re.sub(r"[^A-Za-z0-9._-]+", "_", locus_id.strip())
    safe = safe.strip("._")
    return safe or "locus"


if __name__ == "__main__":
    raise SystemExit(main())
