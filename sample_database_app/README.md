# 脑膜炎奈瑟基因组数据库

从 `/Users/wuhhh/Desktop/徐老师/代码/metagenomic` 的 `bac_analysis_portal` 中抽出的细菌基因组样本数据库模块。

## 启动

```bash
cd /Users/wuhhh/Desktop/戴老板/闵中心医院
python3 -m pip install -r sample_database_app/requirements.txt
python3 -m sample_database_app.app
```

默认地址：`http://127.0.0.1:5070`

## 演示前自检

管理员登录后进入「配置与权限 -> 系统状态」，核对以下内容：

- SQLite 主库、数据根目录、公共资源目录和前端静态资源可访问。
- 耐药位点规则表、PubMLST 资源目录存在。
- 主库样本、个人样本、字段模板、待审提交、发布版本和活跃后台任务数量符合预期。
- 若状态为“需复核”，先处理面板中的建议，再进行正式演示或交付验收。

也可以在已登录会话中直接调用接口：

```bash
curl -s -b cookies.txt http://127.0.0.1:5070/api/system/status
```

## 质量验证

```bash
cd /Users/wuhhh/Desktop/戴老板/闵中心医院
python3 -m pip install -r sample_database_app/requirements-dev.txt
python3 -m pytest tests
npm test --prefix sample_database_app/static
bash scripts/release_quality_check.sh
```

`scripts/release_quality_check.sh` 用于发布前本地质量检查：只编译应用自研 Python 代码，不扫描 `sample_database_app/public` 下的第三方静态资源。安装后的生产环境验证仍使用 `deploy/verify_installation.sh`。
如果当前 `python3` 环境没有安装 pytest，脚本会回退到 PATH 中的 `pytest` 命令。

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

## Ubuntu DEB 部署

Ubuntu 20.04+ 的正式部署使用“运行环境 + 主软件 DEB + 独立数据库资源包”方案。

完整说明见 [`deploy/DEPLOYMENT_DEB.md`](../deploy/DEPLOYMENT_DEB.md)。
