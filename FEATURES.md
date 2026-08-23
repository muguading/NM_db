# 脑膜炎奈瑟基因组数据库功能台账

> 这个文件是项目的功能真相表。以后无论在样本处置、分析可视化、监测解读、审核发布、配置权限，还是部署脚本、后台任务、独立页面中新增或优化功能，都必须同步更新这里。

## 维护规则

- 新增功能：在对应模块追加功能点，并在“变更记录”新增一条记录。
- 优化功能：在原功能点后补充当前行为，必要时新增“已优化”说明。
- 删除或下线功能：不要直接抹掉，先标记为“已下线”，说明原因和替代路径。
- 不在主界面出现的能力也要登记，包括 API、后台任务、脚本、部署、数据修复和独立页面。
- 每条功能尽量写清楚三个问题：用户能做什么、系统会产出什么、权限或限制是什么。
- 如果新增功能跨多个界面，只在主归属模块详细描述，其他模块写“关联能力”。

## 当前产品结构

系统是一个面向院内使用的脑膜炎奈瑟菌临床基因组工作台，核心对象是样本主档、组装后 FASTA、分型与耐药结果、可视化结果、知识库版本和主库发布版本。

主界面包含五个工作区：

- 样本处置：入库、筛选、编辑、批量操作、分析发起、科研队列和导出。
- 分析与可视化：FASTA 分析结果、进化树结果、基因邻域结果。
- 监测解读：样本结构统计、风险概览、分型与耐药知识解释。
- 审核发布：个人样本提交、管理员审核、主库版本发布和回退。
- 配置与权限：字段模板、账号、角色、机构和个人账号维护。

## 1. 登录与会话

- 登录页支持账号密码登录。
- 登录页支持根据用户名读取账号预览信息。
- 已登录用户访问首页，未登录用户跳转登录页。
- 支持退出登录。
- 支持读取当前登录用户信息。
- 支持当前用户修改个人显示名和密码。
- 支持持久化会话密钥，避免服务重启导致会话全部失效。
- 支持配置会话有效期。
- 支持开发环境下通过配置开启会话身份切换。
- 支持登录账号的角色、机构、显示名进入会话上下文。

## 2. 样本处置

### 2.1 样本主档

- 展示主数据库样本列表。
- 支持业务使用视图和数据库治理视图。
- 支持样本详情读取。
- 支持样本编辑。
- 支持样本删除。
- 支持样本主档字段完整性判断。
- 支持主档字段模板驱动的录入、导入和校验。
- 支持固定字段与自定义 meta 字段共存。
- 支持记录样本名称、基因组编号、任务名称、负责人、机构、物种、病原类型、样本来源、采样日期、地区、宿主、测序方式、备注等信息。
- 支持保存 FASTA 路径、分析输出目录、分型摘要、耐药毒力摘要、组装质量摘要等分析相关字段。

### 2.2 检索与筛选

- 支持按样本名称、任务、物种、用户等关键词搜索。
- 支持主档快捷筛选：全部样本、未进行 FASTA 分析、主档完整、缺推荐项、缺关键字段。
- 支持结构化筛选：ST、血清型、完整性下限、污染率上限。
- 支持高级组合筛选。
- 支持样本 facets 汇总，用于筛选项和统计辅助。
- 支持清除筛选。
- 支持大列表虚拟渲染，降低前端列表渲染压力。

### 2.3 导入

- 支持本地单样本导入。
- 支持本地 `final.fasta` 导入。
- 支持 CSV / TSV 批量导入。
- 支持批量 FASTA 导入。
- 支持批量导入前预检摘要，统计总样本数、可导入数、失败数、重复样本数、缺 FASTA 数和非法 FASTA 数。
- 支持批量导入失败原因展示与重试提示。
- 支持重复样本默认跳过规则说明，覆盖需用户明确选择，旧结果复用需满足输入和分析上下文一致。
- 支持导入模板下载。
- 支持批量导入前预览和校验。
- 支持从已存在任务或结果目录导入样本记录。
- 支持 meta task bins 预览和导入。
- 支持读取 FASTA 基础统计信息。

### 2.4 批量操作

- 支持批量编辑可见样本字段。
- 支持批量删除样本。
- 支持批量 FASTA 分析预检。
- 支持批量 FASTA 分析任务创建。
- 支持批量操作完成后展示成功、跳过、失败等结果摘要。

### 2.5 科研队列 / 保存视图

- 支持创建科研队列或保存筛选视图。
- 支持列出科研队列。
- 支持删除科研队列。
- 支持按筛选条件恢复队列视图。

### 2.6 数据导出

- 支持按当前筛选条件创建数据库导出任务。
- 支持查询导出任务状态。
- 支持下载导出的样本 CSV。
- 支持导出任务后台运行。

## 3. FASTA-only 分析

- 输入固定为组装后的 FASTA，不执行 basecalling、fastq 质控、宿主去除、reads 物种鉴定和基因组组装。
- 分析流程包括：规范化输入 FASTA、基因预测 / Prokka 注释、功能注释、耐药与毒力分析、移动元件分析、MLST、血清型、脑膜炎奈瑟菌耐药位点补充判读。
- 支持单样本 FASTA 分析。
- 支持批量样本 FASTA 分析。
- 支持分析前预览，判断是否需要运行、跳过或阻断。
- 支持后台分析任务。
- 支持查询最新分析任务。
- 支持查询指定分析任务。
- 支持分析任务控制，包括取消或停止。
- 支持分析任务进度、单样本状态、失败信息展示。
- 支持分析样本锁定，避免同一样本被重复分析或边分析边删除。
- 支持分析输出复用，避免重复运行相同输入和相同上下文的流程。
- 支持部分重跑，包括 PubMLST、cgMLST、耐药位点、血清型等可拆分步骤。
- 支持记录 FASTA 指纹、路径指纹、软件版本、分析上下文和 provenance。
- 支持检查 FASTA 变化、交付资源变化、语义分析签名变化。
- 支持读取并汇总分析结果，包括 MLST、血清型、耐药基因、毒力基因、移动元件、耐药突变、组装质量。
- 支持跳过血清型分析。
- 支持依赖检查模式。

## 4. 分析结果

- 支持在分析与可视化工作区查看 FASTA 分析结果列表。
- 支持打开单个样本最新 FASTA-only 分析结果。
- 支持展示分型、耐药毒力、MGE 风险和组装质量摘要。
- 支持结果页集中展示样本编号、分析状态、分析时间、输入 FASTA MD5 / SHA256、软件版本、知识库版本和日志路径。
- 支持声明分析结果用于科研和监测分析，不作为临床诊断结论。
- 支持单样本一键导出复核包 ZIP，包含主档摘要、分析摘要、MLST、耐药突变、毒力基因、MGE、组装质量、软件版本、数据库版本、pipeline 日志、失败原因和输入 FASTA 指纹。
- 支持从分析结果页返回样本列表。
- 支持移动端分析任务中心。
- 支持在样本处置和分析结果之间跳转。

## 5. 进化树

- 支持创建进化树任务。
- 支持进化树输入预览。
- 支持查询当前活跃树任务。
- 支持查询指定树任务。
- 支持取消树任务。
- 支持列出历史树结果。
- 支持按树名称、locus、方法搜索历史结果。
- 支持按全部结果、最大似然树、最小生成树、Locus 模式、全基因组模式筛选。
- 支持打开独立 GrapeTree / 树查看页面。
- 支持下载 Newick 文件。
- 支持下载树元数据。
- 支持下载 GrapeTree 元数据。
- 支持读取树注释字段值。
- 支持删除树结果。
- 支持矩形树和圆形树视图切换。
- 支持树 SVG / PNG 导出。
- 支持树注释字段搜索、添加、移除。
- 支持注释标记大小、形状、颜色和空值颜色设置。
- 支持移动端树操作入口。

## 6. 基因邻域

- 支持创建基因邻域分析。
- 支持查询候选基因。
- 支持集中管理基因邻域历史结果。
- 支持按图标题、中心基因、样本搜索。
- 支持按完成、运行中、失败状态筛选。
- 支持打开历史基因邻域结果。
- 支持本机移除基因邻域结果。
- 支持导出 SVG。
- 支持导出 PNG。
- 支持移动端基因邻域任务中心。
- 支持移动端单样本视图和全局对比视图。
- 支持移动端缩放、样本切换、图形设置。
- 支持对基因邻域行进行别名设置。
- 支持对基因邻域行进行方向翻转。
- 支持基因邻域 tooltip 和图形交互。

## 7. 监测解读

- 支持结果统计工作区。
- 支持监测态势 brief。
- 支持关键指标 KPI 展示。
- 支持样本结构统计。
- 支持质量风险、分型结构、耐药毒力摘要等监测信息聚合。
- 支持移动端监测仪表盘。
- 支持监测解读与知识库并列阅读。

## 8. 知识库

### 8.1 PubMLST

- 支持 PubMLST 知识库概览。
- 支持 PubMLST allele 参考库检查。
- 支持启动 PubMLST 更新任务。
- 支持查询当前 PubMLST 任务。
- 支持查询指定 PubMLST 任务。
- 支持取消 PubMLST 任务。
- 支持保存 PubMLST 当前版本快照。
- 支持回退到指定 PubMLST 快照。
- 支持删除单个 PubMLST 快照。
- 支持批量删除折叠的 PubMLST 快照。
- 支持下载 PubMLST 文件。
- 支持 PubMLST locus 搜索。
- 支持展示版本列表、更新状态、任务进度和错误信息。

### 8.2 NM 分型知识

- 支持构建脑膜炎奈瑟菌分型知识。
- 支持血清群、MLST ST、克隆复合群、疫苗相关信息等解释。
- 支持搜索 NM 分型知识。
- 支持标记分型知识已审阅。

### 8.3 耐药规则

- 支持脑膜炎奈瑟菌耐药突变位点规则库。
- 支持展示药物类别、药物、基因、核苷酸变化、蛋白变化、关联、证据强度、备注和来源。
- 支持查看耐药规则证据。
- 支持导入或保存耐药位点规则表。
- 支持耐药规则与分析结果解释关联。

## 9. 审核发布

- 支持个人库样本提交主数据库。
- 支持列出提交审核队列。
- 支持管理员通过提交。
- 支持管理员拒绝提交。
- 支持记录审核备注。
- 支持展示版本日志。
- 支持主数据库发布命名版本。
- 支持列出主数据库发布版本。
- 支持查看版本回退影响。
- 支持执行版本回退。
- 支持移动端审核队列、版本快照和操作时间线。

## 10. 字段模板

- 支持列出样本主档字段模板。
- 支持新增字段模板行。
- 支持保存字段模板。
- 支持字段显示名、类型、必填规则、字段说明和标准词表。
- 支持字段模板版本保存。
- 支持列出字段模板历史版本。
- 支持恢复字段模板历史版本。
- 支持删除字段模板历史版本。
- 支持字段模板驱动导入模板、样本编辑和完整性校验。

## 11. 用户、权限与访问控制

- 支持管理员列出用户。
- 支持管理员创建用户。
- 支持管理员更新用户。
- 支持管理员删除用户。
- 支持用户管理摘要。
- 支持个人账号维护。
- 支持角色归一化。
- 支持机构归属。
- 支持账号过期时间。
- 支持模块授权。
- 支持模块授权过期时间。
- 支持可访问病毒 / 病原范围配置。
- 支持根据角色、用户、机构过滤样本可见性。
- 支持根据权限判断样本是否可编辑、可删除、可提交、可审核。
- 支持全局管理员、机构管理员、普通用户等使用模式。

## 12. 数据存储与审计

- 使用 SQLite 存储主数据。
- 支持数据库初始化和表结构补齐。
- 支持样本库索引。
- 支持样本 meta 字段索引。
- 支持命中结果索引。
- 支持样本状态缓存。
- 支持审计日志记录。
- 支持审计日志列表查询。
- 支持批量导入运行记录。
- 支持研究队列记录。
- 支持 host database 记录。
- 支持 reference panel 记录。
- 支持主库版本日志和发布版本快照。

## 13. 部署、运维与交付

- 支持本地 Python 启动。
- 支持系统状态自检，展示数据库、数据目录、公共资源、前端静态资源、耐药规则表、PubMLST 资源目录、主数据计数、发布版本、待审提交和活跃后台任务。
- 支持 Ubuntu 20.04+ DEB 部署方案。
- 支持运行环境、主软件 DEB、独立数据库资源包拆分。
- 支持安装脚本。
- 支持卸载脚本。
- 支持运行时安装脚本。
- 支持分析环境安装脚本。
- 支持数据库资源包构建和安装脚本。
- 支持部署包构建脚本。
- 支持备份脚本。
- 支持恢复脚本。
- 支持业务数据迁移脚本。
- 支持部署校验脚本。
- 支持数据库资源校验脚本。
- 支持 systemd service 配置。
- 支持 nginx 配置示例。
- 支持环境变量配置示例。
- 支持初始化管理员脚本。

## 14. 测试与质量保护

- 支持前端模板渲染唯一 ID 检查。
- 支持前端拆分结构和静态资源存在性检查。
- 支持静态资源可服务检查。
- 支持批量 FASTA 选择器行为测试。
- 支持批量导入预检统计测试，覆盖 20、200、1000 条样本。
- 支持缺 FASTA、非法 FASTA、重复样本名和部分样本已分析场景测试。
- 支持分析结果页 API、复核包导出表、数据库字段和 pipeline 输出一致性测试。
- 禁止前端和模板使用原生阻塞弹窗。
- 支持前端模块加载测试。
- 支持前端状态模块测试。
- 支持 FASTA 选择逻辑测试。
- 支持 FASTA pipeline 命令测试。
- 支持个人账号维护测试。
- 支持分析结果按用户隔离测试。

## 15. 独立页面与公共资源

- 提供独立 GrapeTree / 树查看页面。
- 支持公共资源访问 `/public/<path>`。
- 支持应用图标、登录图、临时标识等静态资源。
- 支持前端 CSS 和 JS 按工作区拆分加载。

## 现有主要接口分组

### 登录与用户

- `GET /login`
- `GET /api/login/profile`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/me`
- `GET /api/me/account`
- `PUT /api/me/account`
- `POST /api/session`
- `GET /api/admin/users`
- `POST /api/admin/users`
- `PUT /api/admin/users/<username>`
- `DELETE /api/admin/users/<username>`

### 样本与导入

- `GET /api/database/samples`
- `POST /api/database/samples/query`
- `POST /api/database/samples/summary`
- `POST /api/database/samples/facets`
- `GET /api/database/samples/<sample_key>`
- `PUT /api/database/samples/<sample_key>`
- `DELETE /api/database/samples/<sample_key>`
- `POST /api/database/samples/batch-update`
- `POST /api/database/samples/batch-delete`
- `POST /api/database/local-import`
- `POST /api/database/batch-import`
- `POST /api/database/batch-import/preview`
- `POST /api/database/batch-fasta-import`
- `POST /api/database/batch-fasta-import/preview`
- `GET /api/database/import-template`

### 分析任务

- `GET /api/database/samples/<sample_key>/analysis-result`
- `GET /api/database/samples/<sample_key>/review-package`
- `POST /api/database/samples/<sample_key>/analysis-preview`
- `POST /api/database/samples/<sample_key>/analyze`
- `POST /api/database/analysis-jobs/preview`
- `GET /api/database/analysis-jobs/preview/<job_id>`
- `POST /api/database/analysis-jobs`
- `GET /api/database/analysis-jobs/latest`
- `GET /api/database/analysis-jobs/<job_id>`
- `POST /api/database/analysis-jobs/<job_id>/control`

### 进化树与基因邻域

- `POST /api/database/tree`
- `POST /api/database/tree/preview`
- `GET /api/database/tree-jobs/active`
- `GET /api/database/tree-jobs/<job_id>`
- `POST /api/database/tree-jobs/<job_id>/cancel`
- `GET /api/database/tree-runs`
- `GET /database/tree-runs/<tree_id>/grapetree`
- `GET /api/database/tree-runs/<tree_id>/annotation-values`
- `DELETE /api/database/tree-runs/<tree_id>`
- `GET /api/database/tree-runs/<tree_id>/newick`
- `GET /api/database/tree-runs/<tree_id>/metadata`
- `GET /api/database/tree-runs/<tree_id>/grapetree-metadata`
- `POST /api/database/gene-neighborhood`
- `POST /api/database/gene-neighborhood/genes`

### 审核发布与字段模板

- `GET /api/database/submissions`
- `POST /api/database/submissions/<request_id>/review`
- `GET /api/database/version-logs`
- `GET /api/database/releases`
- `POST /api/database/releases`
- `POST /api/database/releases/<release_id>/restore`
- `GET /api/database/releases/<release_id>/restore-preview`
- `GET /api/database/metadata-templates`
- `PUT /api/database/metadata-templates`
- `GET /api/database/metadata-template-versions`
- `POST /api/database/metadata-template-versions/<version_id>/restore`
- `DELETE /api/database/metadata-template-versions/<version_id>`

### 科研队列与导出

- `GET /api/database/research-cohorts`
- `POST /api/database/research-cohorts`
- `DELETE /api/database/research-cohorts/<cohort_id>`
- `POST /api/database/exports`
- `GET /api/database/exports/<job_id>`
- `GET /api/database/exports/<job_id>/download`

### 知识库

- `GET /api/knowledge/pubmlst`
- `POST /api/knowledge/pubmlst/jobs`
- `GET /api/knowledge/pubmlst/jobs/current`
- `GET /api/knowledge/pubmlst/jobs/<job_id>`
- `POST /api/knowledge/pubmlst/jobs/<job_id>/cancel`
- `GET /api/knowledge/pubmlst/check`
- `POST /api/knowledge/pubmlst/update`
- `POST /api/knowledge/pubmlst/versions`
- `POST /api/knowledge/pubmlst/versions/<version_id>/restore`
- `DELETE /api/knowledge/pubmlst/versions/<version_id>`
- `DELETE /api/knowledge/pubmlst/versions`
- `GET /api/knowledge/pubmlst/files/<relative_path>`
- `POST /api/knowledge/nm-typing/review`
- `PUT /api/knowledge/amr-sites`

### 健康检查与资源

- `GET /api/health`
- `GET /api/system/status`
- `GET /public/<filename>`

## 后续优化登记区

> 后面做功能优化时，在这里新增记录。不要只写“优化了页面”，要写清楚用户收益和影响范围。

| 日期 | 模块 | 新增 / 优化功能 | 影响界面或接口 | 备注 |
| --- | --- | --- | --- | --- |
| 2026-06-26 | 全局 | 建立功能台账，要求后续任何新增或优化功能同步登记 | `FEATURES.md` | 初始整理现有功能 |
| 2026-06-29 | 配置与权限 / 运维交付 | 新增系统状态自检面板和接口，汇总关键资源、样本/发布/审核计数、活跃任务与交付建议；补充前端 `npm test` 和开发测试依赖入口 | `GET /api/system/status`、配置与权限 -> 系统状态、`sample_database_app/static/package.json`、`sample_database_app/requirements-dev.txt` | 用于演示前巡检和部署后验收 |
| 2026-07-08 | 样本处置 / 分析结果 / 交付复核 | 新增交付主流程入口、批量导入预检摘要、结果页 provenance 展示和单样本复核包 ZIP 导出；补充大批量预检、失败输入、重复样本和复核包一致性测试 | `POST /api/database/batch-import/preview`、`POST /api/database/batch-fasta-import/preview`、`GET /api/database/samples/<sample_key>/analysis-result`、`GET /api/database/samples/<sample_key>/review-package`、样本主档页、批量导入弹窗、结果页、`tests/test_bio_platform_minimal_qa.py`、`tests/test_frontend_architecture.py` | 第一阶段交付可用性优化；结果文案明确用于科研和监测分析，不作为临床诊断结论 |
| 2026-08-18 | 运维交付 | 恢复发布质量门禁：Python 编译/测试、前端测试和 Shell 语法检查在 DEB 与部署包构建前强制执行；样本主档入口测试改为当前弹窗控件契约 | `scripts/release_quality_check.sh`、`deploy/build_deb.sh`、`deploy/build_deployment_kit.sh`、`tests/test_frontend_architecture.py` | 任一质量检查失败时构建不会继续产出发布工件 |
| 2026-08-18 | 运维交付 | 统一发布体系：`build_release.sh` 只生成 DEB 与部署包，云发布复用该入口；移除旧安装器及其服务、配置、数据库包和运维脚本 | `deploy/build_release.sh`、`deploy/build_deployment_kit.sh`、`release_to_cloud.sh`、`deploy/DEPLOYMENT_DEB.md` | 发布交付统一为 `nm-genome-database` |
| 2026-08-19 | 前端交付 | 工作区脚本与样式改为按需加载；版本化静态 URL 支持 Brotli/gzip、长期不可变缓存，安装阶段生成压缩旁车；清理跨工作区重复基础样式 | `sample_database_app/static/js/core/composition.js`、`sample_database_app/app.py`、`deploy/debian/nginx.conf`、`scripts/precompress_static_assets.py` | 初始样本工作区保持可用，其他工作区在首次访问时加载 |
| 2026-08-19 | 前端交互 | 主导航与工作区子标签加入低位移进入动画、激活指示与按压反馈；遵从“减少动态效果”系统偏好，未调整既有色系或模块加载架构 | `sample_database_app/static/js/core/router.js`、`sample_database_app/static/css/10-shell.css`、`sample_database_app/static/css/20-shared-controls.css` | 提升标签切换与主要按钮的状态可辨识度 |
| 2026-08-19 | 基因邻域 | 在历史结果列表点击“打开”后，桌面工作区平滑定位到刚更新的基因邻域可视化区域；减少动态效果偏好下改为即时定位 | `sample_database_app/static/js/features/analysis/visualization.js` | 避免用户仍停留在历史列表底部而看不到已打开的图形 |
| 2026-08-19 | 监测解读 / 样本处置 | 在高风险聚集信号点击“定位该组”后，跳转样本处置，将该组样本选中并按当前聚集顺序置于列表顶部 | `sample_database_app/static/js/features/surveillance/implementation.js` | 便于直接复核聚集样本主档与分析状态 |
