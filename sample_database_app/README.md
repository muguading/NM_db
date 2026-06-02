# 脑膜炎奈瑟基因组数据库

从 `/Users/wuhhh/Desktop/徐老师/代码/metagenomic` 的 `bac_analysis_portal` 中抽出的细菌基因组样本数据库模块。

## 启动

```bash
cd /Users/wuhhh/Desktop/戴老板/闵中心医院
python3 -m pip install -r sample_database_app/requirements.txt
python3 -m sample_database_app.app
```

默认地址：`http://127.0.0.1:5070`

## 保留能力

- 主数据库 / 个人数据库
- 本地 `final.fasta` 导入
- CSV / TSV 批量导入
- 样本编辑、删除、提交主库
- 管理员审核
- 主库版本发布与日志
- 主档字段模板与必填校验

## FASTA-only 分析流程

本项目输入固定为组装后的 fasta，因此分析流程不再执行 basecalling、fastq 质控、宿主去除、reads 物种鉴定和基因组组装，而是直接复用交付版脑膜炎奈瑟菌流程的 fasta 后半段：

```text
基因预测/注释 -> 功能注释 -> 耐药与毒力 -> 移动元件 -> MLST -> 血清型 -> 耐药位点补充判读
```

运行前先检查依赖：

```bash
bash scripts/run_nm_fasta_pipeline.sh \
  -i sample_database_app/data/demo.final.fasta \
  -o outputs/nm_fasta_demo \
  --check-deps
```

启动真实分析：

```bash
bash scripts/run_nm_fasta_pipeline.sh \
  -i sample_database_app/data/demo.final.fasta \
  -o outputs/nm_fasta_demo
```

流程说明见 `sample_database_app/pipeline/README.md`。
