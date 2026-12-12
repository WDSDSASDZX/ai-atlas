# AI Atlas · 个人 AI 信息库

基于 [Minted Directory Astro](https://github.com/masterkram/minted-directory-astro) 改造，使用 Astro、Tailwind CSS 和 [Pages CMS](https://pagescms.org/)。

首页展示学习入口、精选项目、近期版本解读和论文。所有路径相对于站点前缀 `/ai-atlas/`。

| 入口 | 功能 |
| --- | --- |
| `/library/` | Ctrl + K 全文搜索、分类与标签筛选、排序、推荐和分页。原首页筛选链接自动跳转 |
| `/learn/`、`/topics/rag/` | 知识地图与 RAG 专题，串联论文、项目、笔记和实验 |
| `/projects/`、`/compare/` | 每页 12 个项目，按方向浏览，最多同时比较三个项目，网址保存选择 |
| `/models/` | 模型系列档案与服务商规格表。按名称、API ID、输入模态、上下文或价格查找 |
| `/papers/`、`/labs/` | 论文导读、回归测试教程和可交互的召回实验 |
| `/tools/`、`/news/`、`/updates/` | 工具、研究资讯、[技术时间线](src/pages/timeline.astro)、人工解读的版本档案以及 GitHub 正式版快照 |

## 网站与后台

- 网站：https://wdsdsasdzx.github.io/ai-atlas/
- 内容后台：https://app.pagescms.org/
- 部署状态：https://github.com/WDSDSASDZX/ai-atlas/actions
- Pages 设置：https://github.com/WDSDSASDZX/ai-atlas/settings/pages

**首次设置**：进入仓库 Settings → Pages，将 Build and deployment → Source 改为 **GitHub Actions**。然后在 Actions 中运行 “Build and deploy AI Atlas”，或重新运行失败的部署作业。后续推送到 main 会自动构建并部署。

## 在网页上填写信息

1. 打开 Pages CMS，用 GitHub 登录。
2. 第一次使用需要安装 Pages CMS GitHub App，**只选择 ai-atlas 仓库**即可。
3. 选中本仓库的 main 分支，点击 **AI 信息 → 新增**。
4. 填好必填项：名称、简介、分类、收录日期。论文、实验和版本动态的额外要求见下表。
5. 新记录默认是草稿。准备发布时关闭“草稿”并保存。
6. 等 Actions 构建与部署完成后刷新网站。

CMS 直接写入仓库，网站内容不会只保存在浏览器本地。Pages CMS 授权需要仓库所有者本人完成。

**仓库公开，草稿仅从生成的网站隐藏，原文和历史仍可在 GitHub 查看。不要保存密钥和私人信息。** CMS 登录也不会让网站具有私密访问控制。

## 字段

| 字段 | 用途 |
| --- | --- |
| title / description | 名称与一句话简介，必填 |
| category | knowledge / model / tool / project / news / release / paper / lab / thought / note，必填 |
| recordedAt | 收录日期 YYYY-MM-DD，必填 |
| eventDate | 真实事件或发布日期，可选 |
| projectId / version | 版本动态的关联档案文件名（无扩展名）与版本名。公开的版本动态同时需要事件日期和原文链接 |
| related | 关联条目仓库路径或 ID 数组，如 `[knowledge-retrieval, qdrant]`，公开论文和实验至少填一条 |
| link / source | 官网、仓库或原文链接与来源名称。论文必须提供原文链接 |
| tags | 任意标签数组，如 agent、coding、本地部署 |
| pricing | 自己核实后的费用说明 |
| note | 会显示在卡片和详情页的简短评价 |
| image | 可选封面图 |
| featured | 推荐优先显示 |
| draft | 从生成网站隐藏 |
| 正文 | Markdown 长文笔记 |

项目档案记录用途和评估方法。版本动态的正文写明具体改动、使用影响和验证方法，并保留官方来源。GitHub 的项目标签与正式发布状态可能不同，记录时按来源标明。

## 在 GitHub 中直接编辑

复制 `examples/entry-template.md` 到 `src/data/directory/英文文件名.md`。此目录下每个 Markdown 文件就是一条信息。使用独立的 `/entry/文件名/` 详情路由，避免与首页和使用指南冲突。

文件名使用小写英文、数字和连字符。详情页通过 `related` 和正文中的 `[说明](../条目ID/)` 自动建立双向关联。自引用、关联草稿或引用不存在的条目会导致构建失败。编辑专题列表时同步检查 `src/pages/topics/rag.astro`。版本记录使用 `release`，其中 `projectId` 必须指向公开的项目、工具或模型档案，旧版带版本字段的资讯和模型仍兼容。

后台上传的图片位于 `public/media`；`.pages.yml` 已将输出前缀设为 `/ai-atlas/media`。

### 历程与自由笔记

后台支持可重复的历程节点、想法记录、自定义属性、优点、局限、待办、资料链接和自定义栏目。所有新字段可选，旧条目无需迁移。`thought`（想法）和 `note`（笔记）可用于独立文章。

`timeline` 节点包含 `date`、`title`、`description`、`link`，按日期从新到旧展示；`thoughts` 包含 `title`、可选 `date`、`kind`、`content`，按编辑顺序展示。`sections` 使用 `title`、`content`，`attributes` 使用 `name`、`value`；自由文字按纯文本保留换行，需要 Markdown 排版时使用正文。`tasks` 使用 `title`、`done`；`links` 使用 `title`、`url`、`description`。所有内容参与首页搜索。完整示例见 `examples/knowledge-template.md`。

结构参考：[Obsidian Properties](https://obsidian.md/help/properties)、[Logseq networked thinking](https://blog.logseq.com/how-to-get-started-with-networked-thinking-and-logseq/)、[AFFiNE](https://affine.pro/)。借鉴自定义属性、日期记录和内容块组织方式，未引入其源代码。

## 本地开发

要求 Node.js 22、pnpm 10.11.0。

```powershell
git clone https://github.com/WDSDSASDZX/ai-atlas.git
cd ai-atlas
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

本地地址通常为 http://localhost:4321/ai-atlas/ 。开发模式直接搜索公开 Markdown，便于即时预览。执行 `pnpm build` 运行同步脚本的离线测试、类型检查、静态构建、[Pagefind 中文索引](https://pagefind.app/docs/multilingual/) 和输出检查。使用 `pnpm preview` 验证生产搜索，分词和默认排序可能与开发模式不同。

## 自动更新数据

`pnpm build` 只使用本地内容和 `src/data/generated/` 下的 JSON 快照。手动运行 `pnpm sync` 刷新快照，无需改动手写内容。

- `models.json` 从 [models.dev](https://github.com/anomalyco/models.dev) 的 [公开接口](https://models.dev/api.json) 选取八个服务商的近期文本输出模型，每家最多五个。基础价格按美元每百万词元显示，忽略缓存、分层和特殊计费。服务商同名模型可分别计价。只刷新模型可用 `node scripts/sync.mjs --models-only`。
- `repos.json` 读取公开项目和工具的 GitHub 仓库根地址。保存 Star、Fork、主要语言、最近推送、归档状态和 GitHub 识别的许可证标识。变化量以上一次有效快照为基线。仓库公开不代表允许任意使用，请核对项目原始许可证。
- `releases.json` 在有 `GITHUB_TOKEN` 时通过 [GitHub Releases API](https://docs.github.com/en/rest/releases/releases) 查询每个仓库的最近正式版，与手写发布解读分开展示。令牌只通过环境传入。未认证的同步可能因限流只更新部分仓库。失败时保留旧记录，并在日志中提示。

主分支工作流在北京时间每天 06:27 计划刷新，手动触发也会同步。使用 Actions 自带的只读令牌，在构建通过后缓存快照，常规推送恢复缓存，缓存不可用时回退仓库随附快照。工作流不会提交数据到 Git 仓库。

## 部署与更新

`.github/workflows/deploy.yml` 负责构建和部署。提交到 main 或在 CMS 保存都会触发；PR 只构建，不部署。如果保存后没有触发构建，请在 Actions 手动运行部署，并检查仓库的 Actions 设置。

GitHub Pages 的站点地址配置在 `astro.config.mjs`，内部链接统一通过 `src/util/paths.ts`。更换仓库名称或自定义域名时，同时检查 `.pages.yml` 的媒体输出路径和 `scripts/check-output.mjs` 的 base。部署失败时保留上一版网站，查看 Actions 日志修复后再发布。

## 开源来源

原模板：Minted Directory Astro，作者 Mark Bruderer，MIT License，原始许可保留在 LICENSE。保留 Astro 内容加载、配置与模板结构，在此基础上调整中文界面、信息字段、卡片、搜索筛选、详情页与部署流程。Pages CMS 独立提供编辑后台，本项目不重写内容管理系统。
