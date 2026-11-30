---
title: "FastMCP v4.2.6 拆分事件扩展，试验客户端 CodeMode"
description: "事件扩展迁至 fastmcp-events 并更换注册 API，客户端可试用跨 MCP 服务的 CodeMode。"
category: "news"
projectId: "fastmcp"
version: "v4.2.6"
eventDate: "2026-11-25"
recordedAt: "2026-11-25"
link: "https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.6"
source: "GitHub Releases"
tags: ["release", "mcp", "agent", "coding", "open-source"]
draft: false
---

## 具体改动

- 实验性的事件扩展从 `fastmcp.experimental.events` 迁至 `fastmcp_events`，通过 `fastmcp[events]` 安装。事件类型改用 Pydantic 模型，注册后可显式发出事件，也可通过 reader 获取事件。
- 实验性的 `CodeModeClient` 可包装已有的 `Client` 或 `ClientGroup`。即使服务器没有启用 CodeMode，客户端也能提供工具搜索、参数结构查询和执行入口。
- FastMCP 移除了自身的 Authlib 依赖。应用如果直接导入 `authlib`，需要在自己的依赖清单里声明。

## 影响与验证

用干净的虚拟环境安装锁定版本。将一个 v4.2.5 事件处理器迁到新 API，发出一条测试事件并检查订阅端收到的字段。若应用直接依赖 Authlib，同步验证登录流程。
