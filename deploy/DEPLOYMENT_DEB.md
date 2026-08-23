# Ubuntu 20.04+ DEB 部署手册

客户现场实施请优先按 [客户现场部署操作手册](CUSTOMER_SITE_DEPLOYMENT_RUNBOOK.md) 执行。本文件主要说明交付物结构、构建方式和技术细节。

本方案把交付物拆成三层，避免软件升级覆盖业务数据或大型分析数据库：

1. `nm-genome-database_<version>_all.deb`：主软件。
2. `install_runtime.sh`：Ubuntu 基础依赖、Python 3.10 Web 环境和生信分析环境。
3. `nm-genome-databases-<version>.tar.zst`：独立数据库与分析流程资源包。

## 支持范围

- Ubuntu 20.04、22.04、24.04。
- 主软件 DEB 为纯 Python `Architecture: all` 包，可用于 `amd64` 和 `arm64`。
- 完整 Bioconda 生信分析环境以 `amd64` 为正式支持目标；`arm64` 默认安装 Web 环境，分析环境需另行验证。
- Ubuntu 20.04 自带 Python 3.8，不能直接运行当前程序；安装器会使用 Micromamba 创建 Python 3.10 环境。

推荐配置：16 核 CPU、64GB 内存、1TB SSD。仅浏览与管理样本时可降低配置。

## 安装目录

| 内容 | 路径 |
| --- | --- |
| 主软件 | `/opt/nm-genome-database/app` |
| Web 虚拟环境 | `/opt/nm-genome-database/venv` |
| Micromamba 环境 | `/opt/nm-genome-database/micromamba` |
| 配置 | `/etc/nm-genome-database/nm-genome-database.env` |
| 主数据根目录 | 默认 `/var/lib/nm-genome-database`，可通过 `/etc/nm-genome-database/install.conf` 指定 |
| 业务数据 | `$NM_DATA_ROOT/data` |
| 数据库与分析流程资源 | `$NM_DATA_ROOT/databases` |
| 备份 | `$NM_DATA_ROOT/backups` |
| 日志 | `/var/log/nm-genome-database` |

服务使用不可登录系统用户 `nmdb` 运行。

## 构建交付物

在项目根目录执行：

```bash
VERSION=1.0.0 bash deploy/build_release.sh
VERSION=20260611 bash deploy/build_database_resources.sh
```

`build_release.sh` 是唯一的应用发布入口：它依次生成 DEB 和部署包，并在打包前执行发布质量门禁。

`build_database_resources.sh` 会自动寻找 `neisseria_meningitidis_pipeline`。只有自动发现失败时，才需要手动指定：

```bash
VERSION=20260611 PIPELINE_ROOT=/path/to/neisseria_meningitidis_pipeline \
  bash deploy/build_database_resources.sh
```

输出：

```text
dist/nm-genome-database_1.0.0_all.deb
dist/nm-genome-database_1.0.0_all.deb.sha256
dist/nm-genome-database-deployment-kit-1.0.0.tar.gz
dist/nm-genome-database-deployment-kit-1.0.0.tar.gz.sha256
dist/nm-genome-databases-20260611.tar.zst
dist/nm-genome-databases-20260611.tar.zst.sha256
```

DEB 不包含以下内容：

- `sample_database_app/data`
- 上传样本、分析结果、树任务与测试数据
- PubMLST、cgMLST、Kraken2、geNomad、CARD、VFDB 等大型数据库
- Conda/Micromamba 分析环境

## 新服务器安装

外发安装优先使用 deployment kit 根目录的一键入口：

```bash
tar -xzf nm-genome-database-deployment-kit-<version>.tar.gz
cd nm-genome-database-deployment-kit-<version>
sudo bash install_all.sh
```

如需把业务数据、数据库资源和备份放到独立数据盘：

```bash
sudo NM_DATA_ROOT=/data/nm-genome-database bash install_all.sh
```

数据库资源包不在当前目录或父目录时：

```bash
sudo DATABASE_BUNDLE=/path/to/nm-genome-databases-<version>.tar.zst bash install_all.sh
```

以下分步流程主要用于排障、升级或特殊现场。

将以下内容复制到服务器：

```text
deploy/install_runtime.sh
sample_database_app/pipeline/conda/
nm-genome-database_<version>_all.deb
nm-genome-databases-<version>.tar.zst
```

### 1. 安装运行环境

```bash
sudo bash deploy/install_runtime.sh
```

只安装 Web 环境、不安装完整生信分析环境：

```bash
sudo INSTALL_ANALYSIS_ENV=0 bash deploy/install_runtime.sh
```

### 2. 安装主软件

如果客户希望把业务数据、数据库资源和备份放到机械盘或独立数据盘，先创建安装配置：

```bash
sudo mkdir -p /etc/nm-genome-database
echo 'NM_DATA_ROOT=/data/nm-genome-database' | sudo tee /etc/nm-genome-database/install.conf
```

`NM_DATA_ROOT` 必须是绝对路径，目标磁盘应提前挂载并写入 `/etc/fstab`。主软件仍安装在 `/opt/nm-genome-database`。

```bash
sudo apt install ./nm-genome-database_<version>_all.deb
```

首次安装会生成：

```text
/root/nm-genome-database-initial-credentials.txt
```

主服务默认监听 `127.0.0.1:5070`，Nginx 对外监听 80 端口。

### 3. 导入数据库资源

```bash
sudo /opt/nm-genome-database/app/deploy/install_database_resources.sh \
  ./nm-genome-databases-<version>.tar.zst
```

安装器会校验 `checksums.sha256`，并将资源复制到：

```text
$NM_DATA_ROOT/databases
```

也可以直接传入已整理好的资源目录：

```bash
sudo install_database_resources.sh /mnt/database-resource-folder
```

目录结构必须为：

```text
database-resource-folder/
├── checksums.sha256
├── databases/
│   ├── pubmlst/
│   ├── cgmlst/
│   ├── amr/
│   ├── kraken2/
│   ├── genomad/
│   ├── mobileog/
│   ├── card/
│   ├── vfdb/
│   └── neisseria_meningitidis_pipeline/
```

旧版资源包中的 `delivery/neisseria_meningitidis_pipeline/` 会在安装时自动合并到 `databases/neisseria_meningitidis_pipeline/`。

### 4. 验证

```bash
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh --databases
curl http://127.0.0.1:5070/api/health
```

`verify_installation.sh` 只用于已完成安装的目标服务器环境。开发机或打包机上的发布前检查请先运行：

```bash
bash scripts/release_quality_check.sh
bash deploy/verify_deb_artifact.sh dist/nm-genome-database_<版本>_all.deb
```

局域网访问：

```text
http://服务器 IP/
```

如果浏览器打开服务器 IP 后显示 `Welcome to nginx!`，不要先重装软件。这通常表示主程序已经启动，但 Nginx 的默认站点仍在接管 80 端口。

先确认主程序是否正常：

```bash
sudo systemctl status nm-genome-database.service --no-pager
sudo ss -lntp | grep 5070
curl -I http://127.0.0.1:5070/
```

若返回 `HTTP/1.1 302 FOUND` 且 `Location: /login`，说明应用服务正常。此时关闭 Nginx 默认站点并重新加载：

```bash
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

再次验证：

```bash
curl -I http://127.0.0.1/
curl -I http://服务器IP/
```

期望同样返回 `302` 并跳转到 `/login`。如果仍然显示默认页，打印当前 Nginx 生效配置定位冲突站点：

```bash
sudo nginx -T | grep -nE 'listen 80|server_name|root /var/www/html|proxy_pass|nm-genome'
```

## 迁移已有业务数据

必须先停止旧服务，保证 SQLite 与相关文件一致：

```bash
sudo systemctl stop old-service
sudo /opt/nm-genome-database/app/deploy/migrate_business_data.sh /path/to/old/data
```

脚本会备份目标服务器已有 `data` 目录，然后使用 `rsync -aH` 迁移并修正权限。

## 配置

编辑：

```bash
sudo nano /etc/nm-genome-database/nm-genome-database.env
sudo systemctl restart nm-genome-database.service
```

启用 HTTPS 后设置：

```text
SAMPLE_DB_HTTPS=1
```

## 独立血清型鉴定

部署完成后可不经过网页，直接对单个 FASTA 运行血清型鉴定：

```bash
sudo -u nmdb /opt/nm-genome-database/app/deploy/run_serotype.sh \
  -i /path/to/sample.fasta \
  -o /tmp/sample_serotype.tsv \
  --json /tmp/sample_serotype.json
```

脚本会自动使用 `/opt/nm-genome-database/micromamba/envs/meningotype` 专用环境，并固定 `SHELL=/bin/bash`，避免 `nmdb` 不可登录 shell 影响子任务。该环境固定使用兼容 `meningotype 0.8.5` 的 Biopython 1.79。

## 升级

升级前备份：

```bash
sudo /opt/nm-genome-database/app/deploy/backup_deployment.sh
```

升级主软件：

```bash
sudo apt install ./nm-genome-database_<new-version>_all.deb
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh
```

DEB 升级只替换 `/opt/nm-genome-database/app` 和服务模板，不删除或覆盖：

```text
/etc/nm-genome-database
/var/lib/nm-genome-database
/var/log/nm-genome-database
```

数据库资源使用 `install_database_resources.sh` 独立升级。

## 备份与恢复

```bash
sudo /opt/nm-genome-database/app/deploy/backup_deployment.sh
sudo /opt/nm-genome-database/app/deploy/restore_deployment.sh \
  $NM_DATA_ROOT/backups/<backup>.tar.zst
```

备份脚本会短暂停止服务，确保 SQLite 备份一致。

如安装后才决定更换数据盘，可以迁移数据根目录：

```bash
sudo /opt/nm-genome-database/app/deploy/relocate_data_root.sh /data/nm-genome-database
```

该脚本会停止服务、复制旧数据、更新 `/etc/nm-genome-database/install.conf` 和运行环境配置，然后重启服务。旧目录不会自动删除，验收通过后再由管理员清理。

## 卸载

```bash
sudo apt remove nm-genome-database
```

普通卸载保留配置、业务数据和数据库。彻底删除配置：

```bash
sudo apt purge nm-genome-database
```

即使执行 `purge`，数据根目录仍需管理员确认后手动删除。

## 日志与排错

```bash
sudo systemctl status nm-genome-database.service
sudo journalctl -u nm-genome-database.service -f
sudo nginx -t
sudo systemctl status nginx
```
