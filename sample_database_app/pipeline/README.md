# 脑膜炎奈瑟菌 FASTA-only 流程

本项目的输入已经是组装后的 fasta，因此流程从交付版
`delivery/neisseria_meningitidis_pipeline` 的 fasta 分支开始：

1. 规范化输入 fasta 为 `{sample}.final.fasta`
2. 基因预测 / Prokka 注释
3. 功能注释
4. 耐药与毒力分析
5. 移动元件分析
6. MLST 检验
7. 血清型检验
8. 脑膜炎奈瑟菌耐药位点补充判读

明确不执行：basecalling、fastq 质控、宿主去除、reads 物种鉴定、基因组组装。

这个入口复用交付版 `nm_pipeline` 的后半段分析模块；默认交付版路径为：

```text
/Users/wuhhh/Desktop/徐老师/代码/metagenomic/delivery/neisseria_meningitidis_pipeline
```

## 使用

```bash
python3 sample_database_app/pipeline/run_nm_fasta_pipeline.py \
  -i sample_database_app/data/demo.final.fasta \
  -o outputs/nm_fasta_demo
```

输入可以是单个 fasta、fasta 目录，或带表头的 CSV/TSV 表格。表格支持以下列名：

- 样本名：`sample_name`、`样本名称`、`sample`
- fasta 路径：`final_fasta_path`、`fasta`、`三代数据`

默认流程为：

```text
功能注释,耐药与毒力,移动元件分析,mlst检验,血清型检验
```

如需跳过血清型：

```bash
python3 sample_database_app/pipeline/run_nm_fasta_pipeline.py -i input.fa -o out --skip-serotype
```

## 依赖检查

真实分析前先运行：

```bash
python3 sample_database_app/pipeline/run_nm_fasta_pipeline.py \
  -i sample_database_app/data/demo.final.fasta \
  -o outputs/nm_fasta_demo \
  --check-deps
```

FASTA-only 流程仍会调用后半段分析工具，例如 `seqkit`、`prokka`、`abricate`、`kraken2`、`bracken`、`mlst`、`geNomad`、`checkm2`、`plasflow`、`staramr`、`meningotype` 等；只是不会再做 fastq 质控、宿主去除和组装。
