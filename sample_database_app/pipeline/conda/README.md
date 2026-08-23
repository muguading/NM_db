# 当前软件 Conda 环境设计

这里整理的是本项目当前软件需要的环境，不是 delivery 目录原始 Web 工作台的环境。

## 1. Web 样本库环境

`nm_portal.yml` 只负责运行当前样本库 Web 应用：

```bash
conda env create -f sample_database_app/pipeline/conda/nm_portal.yml
conda run --no-capture-output -n nm_portal python -m sample_database_app.app
```

用途：

- 登录、样本库、数据库页面
- 本地 FASTA 导入
- SQLite 数据存储

## 2. FASTA-only 分析环境

`nm_fasta_pipeline.yml` 负责运行当前新增的 FASTA-only 流程入口：

```bash
conda env create -f sample_database_app/pipeline/conda/nm_fasta_pipeline.yml
conda run --no-capture-output -n nm_fasta_pipeline \
  bash scripts/run_nm_fasta_pipeline.sh \
  -i sample_database_app/test_data/nm_mc58_manifest.tsv \
  -o /path/to/output
```

`scripts/run_nm_fasta_pipeline.sh` 会默认设置
`META_MGE_ENV=genomad`，让移动元件步骤调用单独的 `genomad` 环境。

这个环境包含当前脚本直接预检查和 PATH 调用的核心工具：

- `seqkit`
- `prokka`
- `samtools`
- `bedtools`
- `abricate`
- `kraken2`
- `mlst`
- `mummer`，提供 `dnadiff`、`show-coords`、`show-aligns`
- `staramr`
- `diamond`

本机是 Apple Silicon 时，建议用 `osx-64` 子平台创建这个环境，因为
`prokka`、`abricate` 等 bioconda 依赖在原生 `osx-arm64` 下不完整：

```bash
CONDA_SUBDIR=osx-64 mamba create -y -n nm_fasta_pipeline \
  -c conda-forge -c bioconda --override-channels \
  python=3.10 pip pandas numpy biopython openpyxl seqkit prokka samtools \
  bedtools abricate kraken2 mlst mummer staramr diamond minimap2 bwa \
  mosdepth bcftools blast parallel barrnap aragorn prodigal perl perl-bioperl \
  perl-xml-simple
```

## 3. 移动元件环境

`nm_mge.yml` 单独承载 `geNomad`。当前脚本复用的后半段模块里仍会调用
`conda run -n genomad`，所以环境名暂时保留为 `genomad`。它会拖入
TensorFlow 等大依赖，和核心 FASTA 环境分开更稳：

```bash
CONDA_SUBDIR=osx-64 mamba env create -f sample_database_app/pipeline/conda/nm_mge.yml
```

## 4. CheckM2 质量评估环境

FASTA-only 流程会优先尝试使用名为 `checkm2` 的环境计算完整性与污染率。环境存在且
`checkm2 predict` 成功时，结果会写入 `*.assemble.result.tsv` 并回填样本主档；环境缺失、数据库缺失或运行失败时，
流程继续完成，完整性与污染率保持 `-`。

推荐单独创建环境，避免 CheckM2 与主分析环境发生依赖冲突：

```bash
micromamba create -y -n checkm2 -f sample_database_app/pipeline/conda/nm_checkm2.yml
```

`nm_checkm2.yml` 固定使用 `checkm2=1.1.0`，与当前 `uniref100.KO.1.dmnd` 数据库版本匹配。对外部署默认设置 `NM_CHECKM2_LOWMEM=1` 与 `NM_CHECKM2_THREADS=1`，避免 4G 轻量云在 DIAMOND 阶段被系统杀掉。

部署环境变量：

```bash
NM_CHECKM2_ENABLED=1
NM_CHECKM2_ENV=checkm2
NM_CHECKM2_PREFIX=/opt/nm-genome-database/micromamba/envs/checkm2
NM_CHECKM2_BIN=/opt/nm-genome-database/micromamba/envs/checkm2/bin/checkm2
NM_CHECKM2_DB=/var/lib/nm-genome-database/databases/checkm2/CheckM2_database/uniref100.KO.1.dmnd
CHECKM2DB=/var/lib/nm-genome-database/databases/checkm2/CheckM2_database/uniref100.KO.1.dmnd
NM_CHECKM2_LOWMEM=1
NM_CHECKM2_THREADS=1
```

对外数据库资源包会默认把 `sample_database_app/uniref100.KO.1.dmnd` 放到 `NM_CHECKM2_DB` 指向的位置。

## 5. 可选辅助环境

`nm_auxiliary.yml` 是当前脚本复用 delivery 后半段模块时可能会触发的辅助工具集合，包含：

- `checkm2`
- `rgi`
- `meningotype`
- `diamond`
- `blast`

理想状态下，这些工具也可以继续合并进 `nm_fasta_pipeline`；我单独列出它，是因为 `checkm2`、`rgi`、`meningotype` 经常和主环境发生版本冲突，拆出来更稳。

## 仍需外部数据库

Conda 只能解决软件，不会自动解决数据库。当前 FASTA-only 流程还需要：

- Kraken2/Bracken 数据库，环境变量 `META_KRAKEN_DB`
- VFDB 元数据表，环境变量 `META_VF_META_TABLE`
- CARD / abricate / staramr / RGI 数据库
- geNomad 数据库，环境变量 `META_GENOMAD_DB`
- mobileOG 数据库和元数据，环境变量 `META_MOBILEOG_DB`、`META_MOBILEOG_META`

## 当前脚本的重要限制

当前 FASTA-only 脚本复用了 delivery 的 `nm_pipeline` Python 模块。那些模块里有少量历史遗留的硬编码 `conda run -n ...` 调用。如果要完全按本项目环境名运行，下一步应该把这些调用统一改成：

- 优先使用当前 `PATH` 里的命令；
- 必须切环境时，通过环境变量指定环境名；
- 不再写死 `/home/dell/miniconda3/bin/conda`。
