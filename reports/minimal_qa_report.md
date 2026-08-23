# 生信分析平台最小 QA 自动化测试报告

- 生成时间：2026-07-08 10:12:00
- 测试目标：`tests/test_bio_platform_minimal_qa.py`
- 总体结论：**未通过**
- 运行环境：Python 3.10.20 / Darwin 25.2.0
- 执行命令：`/opt/homebrew/Caskroom/mambaforge/base/envs/TB/bin/python3 -m pytest tests/test_bio_platform_minimal_qa.py --junitxml /var/folders/sv/thx6kxb53l35q2wxmfny94xw0000gn/T/minimal-qa-ps2f9tfb/pytest-junit.xml`

## 汇总

| 总数 | 通过 | 失败 | 错误 | 跳过 |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 |

## 用例明细

| 状态 | 用例 | 验证内容 | 耗时(s) | 失败摘要 |
|---|---|---|---:|---|

> 未解析到 pytest JUnit 结果，可能是测试启动阶段失败。

## 失败输出节选

```text
/opt/homebrew/Caskroom/mambaforge/base/envs/TB/bin/python3: No module named pytest
```

## 建议运行命令

```bash
rtk python3 scripts/run_minimal_qa_report.py
rtk pytest tests/test_bio_platform_minimal_qa.py
rtk pytest tests
```
