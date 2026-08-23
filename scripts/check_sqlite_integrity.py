#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sample_database_app.store import PortalStore


def format_report(report: dict[str, object]) -> str:
    status_label = "正常" if report.get("status") == "ok" else "异常"
    lines = [
        f"SQLite 完整性: {status_label}",
        f"检查类型: {report.get('check', '')}",
        f"日志模式: {report.get('journal_mode', '')}",
        f"同步级别: {report.get('synchronous', '')}",
        f"外键检查: {'开启' if report.get('foreign_keys') else '关闭'}",
        f"忙等待: {report.get('busy_timeout_ms', 0)}ms",
        f"WAL 自动检查点: {report.get('wal_autocheckpoint_pages', 0)} 页",
        f"模式版本: {report.get('schema_version', 0)}",
    ]
    for problem in report.get("problems", []) or []:
        lines.append(f"问题: {problem}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="检查脑膜炎奈瑟基因组数据库 SQLite 完整性和运行时配置")
    parser.add_argument("--database", required=True, help="SQLite 数据库文件路径")
    parser.add_argument("--full", action="store_true", help="执行完整 integrity_check；默认执行 quick_check")
    parser.add_argument("--json", action="store_true", help="以 JSON 输出报告")
    args = parser.parse_args()

    database_path = Path(args.database).expanduser().resolve()
    if not database_path.is_file():
        print(f"SQLite 数据库不存在: {database_path}", file=sys.stderr)
        return 2

    store = PortalStore(db_path=database_path, project_root=database_path.parent)
    try:
        report = store.sqlite_integrity_report(full=args.full)
    except Exception as exc:
        payload = {"status": "degraded", "problems": [str(exc)]}
        print(json.dumps(payload, ensure_ascii=False) if args.json else f"SQLite 检查失败: {exc}", file=sys.stderr)
        return 2

    print(json.dumps(report, ensure_ascii=False, sort_keys=True) if args.json else format_report(report))
    return 0 if report.get("status") == "ok" else 1


if __name__ == "__main__":
    raise SystemExit(main())
