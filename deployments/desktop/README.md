# PaperFlow 本地 GUI

这是 PaperFlow 的本地浏览器工作台。它会启动一个 Python 标准库 HTTP 服务。
页面、组件、字体和插画都随包提供，启动 GUI 无需 Node.js 或访问公共 CDN。

```bash
paperflow gui
```

不下载代码也可以先看界面预览：

<https://openraiser.github.io/PaperFlow/deployments/desktop/static/index.html?demo=1>

这个链接使用模拟数据，不会调用本地 API，也不会访问真实飞书或模型服务。
需要在 GitHub 仓库 Settings → Pages 中启用 `main` branch / root 后才会生效。

使用自定义端口，并且不自动打开浏览器：

```bash
paperflow gui --port 8766 --no-browser
```

GUI 与 CLI 共用同一套 SQLite 数据库和运行目录：

- `data/paperflow.db`
- `PAPERFLOW_PDF_DIR`
- `PAPERFLOW_READING_REPORTS_DIR`
- `PAPERFLOW_WIKI_DIR`
- `PAPERFLOW_MONTHLY_REPORT_DIR`
- `PAPERFLOW_TOPIC_INDEX_DIR`

## 自动获取模型列表

打开「设置 → 模型与密钥」或在向导中选择服务商时，工作台会从已保存的服务地址获取模型。OpenAI 及兼容服务和 Anthropic 使用模型目录，Ollama 使用本地已安装的模型列表。展开「向量模型」可查看对应服务的列表。同一面板中的同一服务共用一次查询，点击「刷新」可重新获取。

- 列表较长时可按名称筛选。工作台按名称推测模型用途，其他模型仍可选。查看列表无需生成内容，实际调用权限可在保存后通过连接测试确认。
- 已保存的密钥留在服务端。手动输入新密钥后，点击「刷新」可在当前地址试用，只有保存设置才会写入配置。更改服务地址时需要重新填写或移除原密钥，保存后重新打开面板即可获取新地址的列表。
- 查询失败或服务未提供目录时，可继续使用预设或手动输入模型 ID。刷新列表不会自动更改已选模型。

## 后台精读与重新生成

从论文流提交精读、直接导入 arXiv 或本地 PDF 时，工作台会显示后台任务进度。可以切换页面或刷新后返回。任务保存在服务进程内，重启服务会中断尚未完成的任务。

- 「设置 → 高级设置」可调整精读模型超时。默认每次请求 300 秒，可用 `READING_REPORT_LLM_TIMEOUT` 单独设置。此项不改变普通对话的超时。
- 备用模型通过已配置的 OpenAI 兼容服务获取，可选择具体 ID 或不启用。旧配置里的 `GPT-4o` 按 `gpt-4o` 处理。
- 报告会标明主模型、备用模型或模板。若模型未能生成有效结果，新建任务仍可保存模板并提示。打开报告可点「重新生成」跳过原有结果。重新生成只更新本地报告及已启用的归档，不重复发送飞书消息。模型失败时保留原报告，替换前的 Markdown 文件保存在同目录的 `.paperflow-backups` 中。

## 精读报告保存地址

GUI 里填写的 `arXiv ID / URL` 或 `PDF 路径` 是**输入地址**，不是输出地址。
精读报告生成之后保存到哪里，由设置页“存储与导出”里的目录设置控制；点击“保存设置”后会写入 `.env`：

```env
# 下载或缓存的论文 PDF 保存到这里
PAPERFLOW_PDF_DIR=./data/exports

# 生成的精读 Markdown 报告保存到这里
PAPERFLOW_READING_REPORTS_DIR=./data/exports

# 月报和 Topic Index 也填同一个上级目录
PAPERFLOW_MONTHLY_REPORT_DIR=./data/exports
PAPERFLOW_TOPIC_INDEX_DIR=./data/exports

# 默认按角色名 / user_id 分目录，避免多个角色互相覆盖
PAPERFLOW_STORAGE_ROLE_SUBDIR=true

# 默认按输出类别分目录，形成 role1/pdf、role1/reading_reports 等结构
PAPERFLOW_STORAGE_CATEGORY_SUBDIR=true

# 默认让 PDF 和精读报告按月份进入 arXiv - May 2026 这样的子目录
PAPERFLOW_STORAGE_MONTHLY_SUBDIR=true
```

默认还会按 `data/roles.json` 里的角色名分目录。例如 `role1 -> user_role1`
时，`--user-id user_role1` 的 PDF、精读 Markdown、月报和 Topic Index 会写到
`role1/pdf/arXiv - May 2026/`、`role1/reading_reports/arXiv - May 2026/`、
`role1/monthly_reports/` 和 `role1/topic_index/` 下。月报和 Topic Index 的文件名
会继续带 `2026-05` 这样的月份。如果确定要扁平化旧结构，设置
`PAPERFLOW_STORAGE_ROLE_SUBDIR=false` 或 `PAPERFLOW_STORAGE_CATEGORY_SUBDIR=false`。

如果想写入 Obsidian，可以把四个路径都改成同一个 vault 上级目录，例如：

```env
PAPERFLOW_PDF_DIR=/Users/mario/Documents/Obsidian Vault/Daily Note/Daily Note 2026
PAPERFLOW_READING_REPORTS_DIR=/Users/mario/Documents/Obsidian Vault/Daily Note/Daily Note 2026
PAPERFLOW_MONTHLY_REPORT_DIR=/Users/mario/Documents/Obsidian Vault/Daily Note/Daily Note 2026
PAPERFLOW_TOPIC_INDEX_DIR=/Users/mario/Documents/Obsidian Vault/Daily Note/Daily Note 2026
PAPERFLOW_STORAGE_ROLE_SUBDIR=true
PAPERFLOW_STORAGE_CATEGORY_SUBDIR=true
PAPERFLOW_STORAGE_MONTHLY_SUBDIR=true
```

也可以直接改 `.env` 后重新启动 `paperflow gui`。

主流程：

1. 选择或创建用户画像。
2. 运行每日推送，或加载最近一次推送。
3. 勾选要精读的论文，并显式标记“不感兴趣”的论文。
4. 提交反馈，可选择同步生成本地 Markdown 精读报告。
   勾选“同时尝试写入飞书文档”后，GUI 会在本地报告生成后尝试创建飞书文档。
5. 检索或询问本地 PaperFlow Wiki。

论文流页眉的日期指向当前推荐批次，点击可查看统计。下方日期、天数和「论文来源」
用于下一次拉取。手机上可以从右上角的用户图标切换画像和语言。

用 J / K 移动焦点，1 / 2 / 3 分别标记精读、不感兴趣、稍后看，U 撤销上次标记，
H 切换「只看未处理」，按 ? 查看完整快捷键。未提交的选择暂存在当前标签页的
`sessionStorage`，按用户和批次隔离，刷新页面可恢复。提交成功会清除草稿。
系统启用「减少动态效果」后，工作台会跳过入场和标记动画。

侧栏「外观」提供「跟随系统」「浅色」「深色」。窄屏下点击右上角用户图标即可找到。
默认跟随系统，系统切换外观时页面即时更新。手动选择保存在当前浏览器本地，
同一站点的标签页会同步。若浏览器禁用本地存储，仍可在当前页面切换。

GUI 里的选择、标记“不感兴趣”和提交反馈，会和 CLI / 飞书反馈一样更新同一个
`user_id` 对应的用户画像和 drift 状态。完整反馈闭环见
[../../docs/feedback-loop.md](../../docs/feedback-loop.md)。

如果需要把本月论文简介和 Topic Index 写入 Obsidian，先在 `.env` 中配置
`PAPERFLOW_MONTHLY_REPORT_DIR` 和可选的 `PAPERFLOW_TOPIC_INDEX_DIR`，再运行：

```bash
paperflow wiki monthly --user-id user_role1
```

不传 `--month` 时会自动导出当前日历月份；只有补生成历史月份时才需要传
`--month 2026-05`。

其他面板：

- `精读论文`：从 arXiv ID/URL 或本地 PDF 路径生成精读报告。
- `必读规则`：添加或移除强约束作者、机构、关键词。
- `角色管理`：创建、切换、删除本地研究角色。
- `反馈历史`：筛选已保存的反馈、报告和画像漂移记录。
- `运行设置`：查看存储路径，并手动运行 LLM/Embedding 烟测。

GUI 不负责后台定时任务。飞书/Lark 的每日定时推送仍然位于 `deployments/feishu/`。

GUI 只提供一个调用入口：勾选“同时尝试写入飞书文档”后，精读报告会先生成
本地 Markdown，再尝试创建飞书文档；不勾选时只生成本地 Markdown。

飞书应用、`lark-cli`、云文档权限、文件夹 token 的配置独立维护，见
[../../docs/feishu-doc-export.md](../../docs/feishu-doc-export.md)。如果飞书文档写入失败，
本地 Markdown 仍会保留，GUI 会显示失败原因。

## 维护前端

日常修改集中在 `static/index.html`、`static/desktop.js`、`static/desktop.css`
及布局文件 `static/journal.css`。外观偏好由 `static/theme.js` 在首屏渲染前读取，
配色及外观控件样式在 `static/theme.css`。从仓库根目录进入 `ui/`，可重建 Shoelace、
Lucide、Motion 和拉丁字体资源并运行浏览器测试。

```bash
cd ui
npm ci
npm run build
npx playwright install chromium
npm test
```

已有 Chrome 时可跳过下载，用 `CHROME_BIN=/usr/bin/google-chrome npm test`。
修改 `ui/components.js` 或依赖后，将构建生成的 `static/assets/components.*`、
相关字体和许可说明一并纳入版本管理。中文标题和界面使用 Noto Serif SC 与
Noto Sans SC 的字形子集，其他字符回退到系统字体。字体授权见同目录 OFL 文件。
