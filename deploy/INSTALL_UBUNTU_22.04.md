# 脑膜炎奈瑟基因组数据库 Ubuntu 22.04 部署

本目录是 Ubuntu 22.04 amd64 的交付目录，包含主软件、数据库资源和一键安装入口。

## 重要前提

- 安装过程需要 root 或 sudo 权限。
- `nm_fasta_pipeline-ubuntu22-amd64-*.tar.zst` 是已验证的分析环境归档；一键安装会优先直接解压它，不会重新解析或下载该环境的 Conda 包。
- 首次安装仍需访问 Ubuntu APT 与 PyPI；其他辅助 Conda 环境（`meningotype`、`checkm2`）首次安装也需要可访问 Conda/Bioconda 软件源。
- 完整分析环境包含 `nm_fasta_pipeline`、`meningotype` 和 `checkm2`。建议至少 16 核 CPU、64GB 内存、1TB SSD。
- 交付包和数据库包均已提供 SHA-256 校验文件。请先将移动磁盘稳定挂载到服务器。

## 一键安装

假设该目录挂载到 `/mnt/10gelizi/nm-genome-database-ubuntu22-2026.07.13`：

```bash
cd /mnt/10gelizi/nm-genome-database-ubuntu22-2026.07.13
sudo bash install_ubuntu_22.04_oneclick.sh
```

若业务数据、分析结果和数据库应落在独立数据盘：

```bash
sudo NM_DATA_ROOT=/data/nm-genome-database bash install_ubuntu_22.04_oneclick.sh
```

安装完成后：

```bash
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh --databases
curl http://127.0.0.1:5070/api/health
sudo cat /root/nm-genome-database-initial-credentials.txt
```

浏览器访问 `http://服务器IP/`。

## 已验证范围

- Ubuntu 22.04 amd64 测试机已验证 DEB 升级、Web 服务、健康检查和基础部署验证。
- 测试机中的 `nm_fasta_pipeline` 环境已验证包含 YAML 指定的核心可执行程序。
- 测试机已存在同名 Conda 环境，完整“从零下载并创建所有 Conda 环境”未作为通过项；首次部署应在网络通畅、内存与磁盘充足的服务器上执行。
