# 脑膜炎奈瑟基因组数据库客户现场部署操作手册

> 适用范围：Ubuntu 20.04 / 22.04 / 24.04，不使用 Docker。  
> 部署方式：运行环境安装脚本 + 数据库资源包 + 主软件 DEB 安装包。  
> 默认访问地址：`http://<服务器IP>/`

## 1. 部署原则与停止条件

现场部署不是“把 DEB 双击装上”这么简单。运行环境、数据库资源、业务数据和主软件必须分层处理，任何一层失败都不能带病交付。

出现以下任一情况，应暂停部署并与客户确认：

- 服务器不是 Ubuntu 20.04、22.04 或 24.04。
- 没有可用的 `sudo` 管理员账户。
- 首次安装时服务器无法访问软件源、Micromamba 和 Conda/Python 包源。
- 根分区或 `/var/lib` 可用空间不足。
- 端口 `80` 或 `5070` 已被其他业务占用，且客户未确认调整方案。
- 旧系统迁移前没有完成备份。
- 数据库资源包或安装包校验和不通过。
- 客户不能提供服务器 IP、访问网段、防火墙策略或验收人员。

当前交付包不是完全离线运行环境包。首次安装需要联网下载 Ubuntu、Micromamba、Conda 和 Python 依赖。若客户服务器禁止联网，必须在出发前另行制作离线运行环境包，或由客户临时开放必要的外网访问。

## 2. 部署架构与目录

| 内容 | 默认位置 |
| --- | --- |
| 主程序 | `/opt/nm-genome-database/app` |
| Web Python 环境 | `/opt/nm-genome-database/venv` |
| Micromamba 与分析环境 | `/opt/nm-genome-database/micromamba` |
| 配置文件 | `/etc/nm-genome-database/nm-genome-database.env` |
| 主数据根目录 | 默认 `/var/lib/nm-genome-database`，现场可指定到数据盘 |
| 业务数据 | `$NM_DATA_ROOT/data` |
| 数据库与分析流程资源 | `$NM_DATA_ROOT/databases` |
| 备份文件 | `$NM_DATA_ROOT/backups` |
| 日志目录 | `/var/log/nm-genome-database` |
| systemd 服务 | `nm-genome-database.service` |
| 服务账户 | `nmdb` |

主软件监听本机 `5070` 端口，由 Nginx 通过 `80` 端口向客户内网提供访问。

## 3. 出发前准备

### 3.1 向客户确认的信息

至少提前 3 个工作日取得以下信息：

- 服务器 Ubuntu 版本、CPU 架构、CPU 核数、内存和磁盘容量。
- 服务器 IP、主机名、客户访问网段和是否需要固定域名。
- 可用的 `sudo` 管理员账户。
- 是否允许服务器临时访问外网。
- 是否使用代理服务器；如使用，取得代理地址和认证方式。
- 端口 `80` 是否允许使用，防火墙由谁调整。
- 是否为全新安装，还是需要迁移旧系统数据。
- 业务数据和数据库资源是否放在独立数据盘，数据盘挂载点是什么。
- 需要导入的数据库资源包版本和预计大小。
- 客户现场验收人员及验收时间。

### 3.2 必须携带的交付物

建议准备两份加密移动硬盘或 U 盘，分别保存：

```text
nm-genome-database-deployment-kit-<版本>.tar.gz
nm-genome-database-deployment-kit-<版本>.tar.gz.sha256
nm-genome-databases-<版本>.tar.zst
nm-genome-databases-<版本>.tar.zst.sha256
```

数据库资源包必须包含：

```text
checksums.sha256
databases/
```

其中分析流程位于 `databases/neisseria_meningitidis_pipeline/`，不再单独使用 `delivery/` 目录。

若为升级或迁移，还需携带：

- 上一个可正常运行版本的 DEB 安装包。
- 已验证可恢复的旧系统备份。
- 旧业务数据目录位置和迁移范围说明。

### 3.3 预计耗时

| 阶段 | 常见耗时 |
| --- | --- |
| 环境检查 | 15 至 30 分钟 |
| 运行环境安装 | 30 至 120 分钟，取决于网络 |
| 主软件安装 | 10 至 20 分钟 |
| 数据库资源拷入 | 取决于资源包大小和磁盘速度 |
| 旧数据迁移 | 取决于旧数据量 |
| 功能验证与重启验证 | 30 至 60 分钟 |

不要把正式部署安排在客户下班前一小时。

## 4. 到场后的环境检查

登录服务器后，先创建现场记录目录：

```bash
mkdir -p ~/nmdb-deploy-record
date | tee ~/nmdb-deploy-record/start-time.txt
```

执行并保存基础信息：

```bash
cat /etc/os-release | tee ~/nmdb-deploy-record/os-release.txt
dpkg --print-architecture | tee ~/nmdb-deploy-record/architecture.txt
nproc | tee ~/nmdb-deploy-record/cpu-count.txt
free -h | tee ~/nmdb-deploy-record/memory.txt
df -hT | tee ~/nmdb-deploy-record/disk.txt
ip -br addr | tee ~/nmdb-deploy-record/network.txt
timedatectl | tee ~/nmdb-deploy-record/time.txt
sudo -v
sudo ss -lntp | grep -E ':(80|5070)\b' || true
```

检查外网与 DNS：

```bash
curl -I --connect-timeout 10 https://micro.mamba.pm
curl -I --connect-timeout 10 https://repo.anaconda.com
curl -I --connect-timeout 10 https://pypi.org
```

建议最低资源：

- Web 与数据库浏览：4 核 CPU、16 GB 内存。
- 包含本地生物信息分析：16 核以上 CPU、64 GB 以上内存。
- 数据盘可用空间至少为数据库资源包解压后体积的 2 倍，并预留业务增长空间。

`amd64` 可安装完整分析环境。`arm64` 默认仅建议部署 Web 与数据库管理功能，完整 Bioconda 分析环境需另行验证。

## 5. 拷入并校验交付物

将交付物拷贝到服务器，例如 `/srv/nmdb-install`：

```bash
sudo mkdir -p /srv/nmdb-install
sudo chown "$USER":"$USER" /srv/nmdb-install
cd /srv/nmdb-install

VERSION="1.0.0"
DB_VERSION="实际数据库资源版本"
```

定义便携校验函数。它只比较哈希值，不依赖 `.sha256` 文件中记录的原始打包机路径：

```bash
verify_sha256() {
  file="$1"
  expected="$(awk 'NR == 1 {print $1}' "$file.sha256")"
  actual="$(sha256sum "$file" | awk '{print $1}')"
  [ "$actual" = "$expected" ] || {
    echo "SHA256 校验失败: $file" >&2
    return 1
  }
  echo "SHA256 校验通过: $file"
}
```

拷贝完成后，必须先校验再解压：

```bash
verify_sha256 "nm-genome-database-deployment-kit-${VERSION}.tar.gz"
verify_sha256 "nm-genome-databases-${DB_VERSION}.tar.zst"
```

解压部署包：

```bash
mkdir -p /srv/nmdb-install/kit
tar -xzf "nm-genome-database-deployment-kit-${VERSION}.tar.gz" \
  -C /srv/nmdb-install/kit --strip-components=1
cd /srv/nmdb-install/kit
verify_sha256 "nm-genome-database_${VERSION}_all.deb"
```

任何校验失败都应停止操作并重新获取文件。

## 6. 全新安装流程

### 6.1 安装完整运行环境

在部署包解压目录执行：

```bash
cd /srv/nmdb-install/kit
sudo env \
  PORTAL_ENV_FILE="$PWD/conda/nm_portal.yml" \
  ENV_FILE="$PWD/conda/nm_fasta_pipeline.yml" \
  bash deploy/install_runtime.sh
```

若客户只需要 Web 和数据库管理，不需要本地分析环境：

```bash
cd /srv/nmdb-install/kit
sudo env \
  INSTALL_ANALYSIS_ENV=0 \
  PORTAL_ENV_FILE="$PWD/conda/nm_portal.yml" \
  bash deploy/install_runtime.sh
```

运行环境安装失败时不要继续安装主软件。先检查网络、DNS、代理和软件源。

### 6.2 安装主软件 DEB

如果客户有独立数据盘，必须在安装 DEB 前指定数据根目录。示例：

```bash
sudo mkdir -p /etc/nm-genome-database
echo 'NM_DATA_ROOT=/data/nm-genome-database' | sudo tee /etc/nm-genome-database/install.conf
```

这里的 `/data/nm-genome-database` 应替换为客户实际机械盘或数据盘挂载路径。该路径必须是绝对路径，并且磁盘应已写入 `/etc/fstab`，确保重启后自动挂载。主软件仍安装在 `/opt/nm-genome-database`。

```bash
cd /srv/nmdb-install/kit
sudo apt install "./nm-genome-database_${VERSION}_all.deb"
```

安装完成后记录初始账户信息：

```bash
sudo cat /root/nm-genome-database-initial-credentials.txt
```

初始凭据只能交给客户指定管理员，首次登录后必须立即修改密码。

### 6.3 导入数据库资源

```bash
sudo /opt/nm-genome-database/app/deploy/install_database_resources.sh \
  "/srv/nmdb-install/nm-genome-databases-${DB_VERSION}.tar.zst"
```

资源导入完成后执行完整验证：

```bash
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh --databases
```

### 6.4 配置客户内网访问

默认通过服务器 `80` 端口访问。若服务器启用了 UFW，仅开放给客户指定网段：

```bash
CUSTOMER_CIDR="客户网段/CIDR"
sudo ufw allow from "$CUSTOMER_CIDR" to any port 80 proto tcp
sudo ufw status
```

不要在没有客户确认的情况下使用 `sudo ufw allow 80/tcp` 向所有来源开放。

## 7. 旧系统升级或数据迁移

### 7.1 升级前备份

若服务器上已经存在本系统，先执行：

```bash
sudo /opt/nm-genome-database/app/deploy/backup_deployment.sh
```

确认备份文件已生成并记录路径：

```bash
NM_DATA_ROOT="$(awk -F= '/^NM_DATA_ROOT=/ {print $2}' /etc/nm-genome-database/install.conf 2>/dev/null || echo /var/lib/nm-genome-database)"
sudo ls -lh "$NM_DATA_ROOT/backups"
```

### 7.2 从旧数据目录迁移

先停止旧系统写入，再对旧数据目录额外做一份快照。随后执行：

```bash
sudo /opt/nm-genome-database/app/deploy/migrate_business_data.sh \
  /path/to/old/data
```

迁移完成后必须核对：

- 样本数量。
- 用户数量和角色。
- 已上传 FASTA 文件数量。
- 分析任务和结果数量。
- 数据库资源版本。

不要仅凭“页面能打开”判断迁移成功。

## 8. 验收测试

### 8.1 服务与接口检查

```bash
sudo systemctl status nm-genome-database.service --no-pager
sudo nginx -t
curl -fsS http://127.0.0.1:5070/api/health
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh --databases
```

### 8.2 浏览器功能检查

在客户内网电脑打开：

```text
http://<服务器IP>/
```

至少完成以下操作：

- 使用初始管理员账户登录并修改密码。
- 打开数据库列表、样本详情和统计页面。
- 使用测试 FASTA 文件夹执行一次批量导入。
- 检查导入后的样本名称、FASTA 文件和样本数量。
- 若安装了分析环境，提交一个小型 FASTA 分析任务并确认结果生成。
- 验证普通用户与管理员权限边界。
- 使用客户实际常用分辨率检查主页面、表格和弹窗。

### 8.3 重启验证

在客户允许的维护窗口内执行：

```bash
sudo reboot
```

服务器恢复后再次检查：

```bash
sudo systemctl status nm-genome-database.service --no-pager
curl -fsS http://127.0.0.1:5070/api/health
```

重启后无法自动恢复的系统不能签字交付。

## 9. 常见故障处理

### 服务启动失败

```bash
sudo systemctl status nm-genome-database.service --no-pager
sudo journalctl -u nm-genome-database.service -n 200 --no-pager
```

重点检查配置文件、Python 环境、目录权限和数据库连接错误。

### 浏览器显示 502

```bash
sudo nginx -t
sudo systemctl status nginx --no-pager
curl -v http://127.0.0.1:5070/api/health
```

若本机 `5070` 不通，问题在主服务；若本机接口正常而浏览器 502，检查 Nginx 配置和日志。

### 浏览器显示 Welcome to nginx

这通常不是主软件安装失败，而是 Nginx 默认站点仍在接管 80 端口。

先确认主服务是否正常：

```bash
sudo systemctl status nm-genome-database.service --no-pager
sudo ss -lntp | grep 5070
curl -I http://127.0.0.1:5070/
```

如果看到 `HTTP/1.1 302 FOUND` 且 `Location: /login`，说明应用已经正常运行。关闭默认站点并重新加载 Nginx：

```bash
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

重新验证公网入口：

```bash
curl -I http://127.0.0.1/
curl -I http://服务器IP/
```

期望返回 `302` 并跳转到 `/login`。如果仍然是默认页，检查是否还有其他 80 端口站点覆盖配置：

```bash
sudo nginx -T | grep -nE 'listen 80|server_name|root /var/www/html|proxy_pass|nm-genome'
```

### 端口冲突

```bash
sudo ss -lntp | grep -E ':(80|5070)\b'
```

确认占用进程后与客户决定调整端口或停用冲突服务，不要直接终止未知进程。

### 数据目录权限异常

```bash
NM_DATA_ROOT="$(awk -F= '/^NM_DATA_ROOT=/ {print $2}' /etc/nm-genome-database/install.conf 2>/dev/null || echo /var/lib/nm-genome-database)"
sudo chown -R nmdb:nmdb "$NM_DATA_ROOT"
sudo chown -R nmdb:nmdb /var/log/nm-genome-database
sudo systemctl restart nm-genome-database.service
```

### 运行环境下载失败

依次检查：

```bash
getent hosts micro.mamba.pm
getent hosts repo.anaconda.com
getent hosts pypi.org
curl -I https://micro.mamba.pm
curl -I https://repo.anaconda.com
curl -I https://pypi.org
```

若客户使用代理，应在客户网络管理员指导下设置 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY`，并重新执行运行环境安装。

## 10. 回滚流程

### 升级失败回滚

1. 停止服务：

```bash
sudo systemctl stop nm-genome-database.service
```

2. 安装上一版本 DEB：

```bash
PREVIOUS_VERSION="上一版本号"
sudo apt install "./nm-genome-database_${PREVIOUS_VERSION}_all.deb"
```

3. 仅在数据或配置已被破坏时恢复备份：

```bash
NM_DATA_ROOT="$(awk -F= '/^NM_DATA_ROOT=/ {print $2}' /etc/nm-genome-database/install.conf 2>/dev/null || echo /var/lib/nm-genome-database)"
BACKUP_FILE="$NM_DATA_ROOT/backups/实际备份文件.tar.zst"
sudo /opt/nm-genome-database/app/deploy/restore_deployment.sh \
  "$BACKUP_FILE"
```

4. 重新执行服务、接口和数据数量验证。

### 全新安装失败撤销

```bash
sudo systemctl stop nm-genome-database.service
sudo apt remove nm-genome-database
```

默认保留数据根目录中的数据。未经客户书面确认，不得删除业务数据、数据库资源或备份。

### 安装后更换数据盘

如果安装后才决定把数据从系统盘迁移到机械盘，使用：

```bash
sudo /opt/nm-genome-database/app/deploy/relocate_data_root.sh /data/nm-genome-database
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh --databases
```

迁移脚本不会自动删除旧目录。验收通过后，再由客户管理员决定是否清理旧数据。

## 11. 离场前交付清单

完成以下事项后方可离场：

- [ ] 客户管理员已修改初始密码。
- [ ] 软件版本、数据库资源版本和安装包 SHA256 已记录。
- [ ] 服务状态、接口健康检查和数据库资源验证均通过。
- [ ] 客户电脑可以通过内网访问。
- [ ] 测试 FASTA 导入通过。
- [ ] 若包含分析环境，测试分析任务通过。
- [ ] 重启后服务自动恢复。
- [ ] 客户已确认备份位置和恢复方式。
- [ ] 客户已取得管理员操作说明和故障联系渠道。
- [ ] 安装介质和临时目录按客户安全要求处理。
- [ ] 双方记录未解决问题、责任人和计划完成时间。

建议将以下命令输出保存到现场记录目录并交付客户：

```bash
sudo systemctl status nm-genome-database.service --no-pager \
  > ~/nmdb-deploy-record/service-status.txt
curl -fsS http://127.0.0.1:5070/api/health \
  > ~/nmdb-deploy-record/health.json
sudo /opt/nm-genome-database/app/deploy/verify_installation.sh --databases \
  > ~/nmdb-deploy-record/verification.txt
date | tee ~/nmdb-deploy-record/finish-time.txt
tar -czf ~/nmdb-deploy-record.tar.gz -C ~ nmdb-deploy-record
```

## 12. 现场验收记录模板

```text
客户名称：
部署地点：
服务器 IP：
服务器 Ubuntu 版本：
CPU 架构：
主软件版本：
DEB SHA256：
数据库资源版本：
数据库资源 SHA256：
部署开始时间：
部署完成时间：
部署类型：全新安装 / 升级 / 数据迁移
迁移前样本数：
迁移后样本数：
健康检查：通过 / 未通过
数据库资源验证：通过 / 未通过
测试导入：通过 / 未通过
测试分析：通过 / 未安装分析环境 / 未通过
重启验证：通过 / 未通过
遗留问题：
实施人员：
客户验收人员：
验收日期：
```
