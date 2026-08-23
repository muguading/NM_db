#!/usr/bin/env python3
from __future__ import annotations

import argparse
import html
import importlib.util
import platform
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_TARGET = "tests/test_bio_platform_minimal_qa.py"
DEFAULT_OUTPUT = "reports/minimal_qa_report.md"

TEST_DESCRIPTIONS = {
    "test_health_and_login_page_are_reachable": "验证健康检查接口和登录页可以正常打开。",
    "test_authenticated_home_and_system_status_are_reachable": "验证登录后首页和系统状态接口可以正常访问。",
    "test_protected_api_requires_login": "验证受保护 API 在未登录时会返回 401。",
    "test_local_import_without_file_returns_readable_error": "验证本地 FASTA 导入缺少文件时返回用户可读错误。",
    "test_batch_table_import_rejects_wrong_file_type": "验证 CSV/TSV 批量导入会拒绝错误文件类型。",
    "test_batch_fasta_import_skips_fastq_with_reason": "验证 FASTQ 不会被当作 FASTA 导入，并返回跳过原因。",
    "test_analysis_job_without_samples_is_rejected": "验证空样本分析任务会被参数校验拦截。",
    "test_tree_job_requires_at_least_three_samples": "验证系统发育树任务少于 3 个样本时会被拦截。",
    "test_parse_upload_table_accepts_csv_and_tsv": "验证 CSV 和 TSV 上传表格可以被正确解析。",
    "test_parse_upload_table_rejects_empty_and_unsupported_files": "验证空表格和不支持格式会返回校验错误。",
    "test_fasta_filename_to_sample_name_uses_safe_basename": "验证中文、特殊字符和路径穿越式文件名会被安全处理。",
    "test_analysis_run_root_is_stable_and_user_scoped": "验证分析任务输出路径稳定，并按用户隔离。",
    "test_missing_analysis_result_returns_user_readable_status": "验证缺失分析结果时返回 missing 状态和可读提示。",
}


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run minimal bio-platform QA tests and write a Markdown report.")
    parser.add_argument("--target", default=DEFAULT_TARGET, help="pytest target to run")
    parser.add_argument("--output", default=DEFAULT_OUTPUT, help="Markdown report path")
    return parser.parse_args()


def parse_xml_attrs(raw: str) -> dict[str, str]:
    return {
        key: html.unescape(value)
        for key, value in re.findall(r'([A-Za-z_:][\w:.-]*)="([^"]*)"', raw)
    }


def child_message(body: str, tag: str) -> str:
    match = re.search(rf"<{tag}\b([^>]*)>(.*?)</{tag}>", body, flags=re.DOTALL)
    if not match:
        match = re.search(rf"<{tag}\b([^>]*)/>", body, flags=re.DOTALL)
    if not match:
        return ""
    attrs = parse_xml_attrs(match.group(1))
    text = match.group(2) if len(match.groups()) > 1 else ""
    return html.unescape(attrs.get("message") or re.sub(r"<[^>]+>", "", text).strip())


def status_for_case_body(body: str) -> tuple[str, str]:
    failure = child_message(body, "failure")
    error = child_message(body, "error")
    skipped = child_message(body, "skipped")
    if failure:
        return "FAIL", failure
    if error:
        return "ERROR", error
    if skipped:
        return "SKIP", skipped
    return "PASS", ""


def load_cases(junit_xml: Path) -> list[dict[str, str]]:
    if not junit_xml.is_file():
        return []
    xml_text = junit_xml.read_text(encoding="utf-8", errors="replace")
    cases: list[dict[str, str]] = []
    pattern = re.compile(r"<testcase\b([^>]*)>(.*?)</testcase>|<testcase\b([^>]*)/>", flags=re.DOTALL)
    for match in pattern.finditer(xml_text):
        raw_attrs = match.group(1) or match.group(3) or ""
        body = match.group(2) or ""
        attrs = parse_xml_attrs(raw_attrs)
        name = attrs.get("name") or ""
        status, detail = status_for_case_body(body)
        cases.append(
            {
                "name": name,
                "classname": attrs.get("classname") or "",
                "time": attrs.get("time") or "0",
                "status": status,
                "description": TEST_DESCRIPTIONS.get(name, "验证自动化测试用例定义的行为。"),
                "detail": detail,
            }
        )
    return cases


def count_status(cases: list[dict[str, str]]) -> dict[str, int]:
    counts = {"PASS": 0, "FAIL": 0, "ERROR": 0, "SKIP": 0}
    for case in cases:
        counts[case["status"]] = counts.get(case["status"], 0) + 1
    return counts


def markdown_escape(value: object) -> str:
    return str(value).replace("|", "\\|").replace("\n", "<br>")


def failure_excerpt(output: str, limit: int = 5000) -> str:
    text = output.strip()
    if len(text) <= limit:
        return text
    return text[-limit:]


def build_report(
    *,
    target: str,
    command: list[str],
    returncode: int,
    output: str,
    cases: list[dict[str, str]],
) -> str:
    counts = count_status(cases)
    generated_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    overall = "通过" if returncode == 0 else "未通过"
    lines = [
        "# 生信分析平台最小 QA 自动化测试报告",
        "",
        f"- 生成时间：{generated_at}",
        f"- 测试目标：`{target}`",
        f"- 总体结论：**{overall}**",
        f"- 运行环境：Python {platform.python_version()} / {platform.system()} {platform.release()}",
        f"- 执行命令：`{' '.join(command)}`",
        "",
        "## 汇总",
        "",
        "| 总数 | 通过 | 失败 | 错误 | 跳过 |",
        "|---:|---:|---:|---:|---:|",
        f"| {len(cases)} | {counts.get('PASS', 0)} | {counts.get('FAIL', 0)} | {counts.get('ERROR', 0)} | {counts.get('SKIP', 0)} |",
        "",
        "## 用例明细",
        "",
        "| 状态 | 用例 | 验证内容 | 耗时(s) | 失败摘要 |",
        "|---|---|---|---:|---|",
    ]
    for case in cases:
        detail = markdown_escape(case["detail"][:240])
        lines.append(
            "| "
            + " | ".join(
                [
                    markdown_escape(case["status"]),
                    f"`{markdown_escape(case['name'])}`",
                    markdown_escape(case["description"]),
                    markdown_escape(case["time"]),
                    detail or "-",
                ]
            )
            + " |"
        )
    if not cases:
        lines.extend(["", "> 未解析到 pytest JUnit 结果，可能是测试启动阶段失败。"])
    if returncode != 0:
        lines.extend(
            [
                "",
                "## 失败输出节选",
                "",
                "```text",
                html.unescape(failure_excerpt(output)),
                "```",
            ]
        )
    lines.extend(
        [
            "",
            "## 建议运行命令",
            "",
            "```bash",
            "rtk python3 scripts/run_minimal_qa_report.py",
            "rtk pytest tests/test_bio_platform_minimal_qa.py",
            "rtk pytest tests",
            "```",
            "",
        ]
    )
    return "\n".join(lines)


def pytest_command(target: str, junit_xml: Path) -> list[str]:
    if importlib.util.find_spec("pytest") is not None:
        return [sys.executable, "-m", "pytest", target, "--junitxml", str(junit_xml)]
    pytest_bin = shutil.which("pytest")
    if pytest_bin:
        return [pytest_bin, target, "--junitxml", str(junit_xml)]
    return [sys.executable, "-m", "pytest", target, "--junitxml", str(junit_xml)]


def main() -> int:
    args = parse_args()
    output_path = (PROJECT_ROOT / args.output).resolve()
    output_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="minimal-qa-") as temp_dir:
        junit_xml = Path(temp_dir) / "pytest-junit.xml"
        command = pytest_command(args.target, junit_xml)
        completed = subprocess.run(
            command,
            cwd=PROJECT_ROOT,
            text=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            check=False,
        )
        cases = load_cases(junit_xml)
        report = build_report(
            target=args.target,
            command=command,
            returncode=completed.returncode,
            output=completed.stdout,
            cases=cases,
        )
    output_path.write_text(report, encoding="utf-8")
    print(f"Markdown QA report written to: {output_path}")
    return completed.returncode


if __name__ == "__main__":
    raise SystemExit(main())
