---
title: "FastMCP v4.2.9 为回环 HTTP 服务加强来源检查"
description: "通过 run() 在回环地址启动的 HTTP 服务会检查 Host 和 Origin，反向代理升级时需核对允许的主机。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-12"
projectId: "fastmcp"
version: "v4.2.9"
link: "https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.9"
source: "GitHub Releases"
topics: ["deployment","products"]
tags: ["release","FastMCP","MCP","HTTP","反向代理"]
availability: "released"
related: ["fastmcp-v426","opencode-v250"]
draft: false
---

## 具体改动

- 通过 `run()` 绑定到 `127.0.0.1` 或 `localhost` 的服务，收到未允许的外部 Host 或 Origin 时返回 HTTP 421。经代理暴露服务时，可用 `FASTMCP_HTTP_ALLOWED_HOSTS` 或 `allowed_hosts` 声明预期主机。
- 挂载服务的任务会经过该服务的中间件。含发行方和主体的 ID-JAG 令牌会使用更新后的任务键，升级前的相关任务可能无法通过原令牌继续查询。

## 影响与验证

在预发环境用正常直连及代理入口各跑一次只读工具调用，确认实际对外主机已加入允许列表。升级前检查仍在运行且需要查询的 ID-JAG 任务。
