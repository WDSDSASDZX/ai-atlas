---
title: "OpenCode v2.5.0 跨目录复用远程 MCP 连接"
description: "满足协议与配置条件的目录共享远程 MCP 连接，桌面首页可按标题搜索服务器上的会话。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-09"
projectId: "opencode"
version: "v2.5.0"
link: "https://github.com/anomalyco/opencode/releases/tag/v2.5.0"
source: "GitHub Releases"
topics: ["coding","products"]
tags: ["release","OpenCode","MCP","桌面端"]
availability: "released"
related: ["opencode-v246","fastmcp-v429"]
draft: false
---

## 具体改动

- 同配置且使用兼容协议的远程 MCP 服务器可在多个目录间共用连接。单独的服务器可用 `pool: false` 保持独立连接。
- 桌面首页按标题搜索的范围扩展到服务器上的会话。插件策略检查实际安装来源，来自 Git 或 URL 的插件需要匹配具体来源。
- 随后的 v2.5.1 优化桌面多标签页的渲染，并在其他客户端改动会话模型或 Agent 后同步选择器。[v2.5.1 发布说明](https://github.com/anomalyco/opencode/releases/tag/v2.5.1)

## 影响与验证

用两个项目连接同一远程 MCP 服务，确认连接数量和各自的工具可用性。再用一条旧会话验证标题搜索，并在第二个客户端变更会话模型确认同步。
