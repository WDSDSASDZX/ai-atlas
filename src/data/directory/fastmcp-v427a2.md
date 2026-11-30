---
title: "FastMCP v4.2.7a2 试验通过 Webhook 投递事件"
description: "事件订阅可选择向接收端发送带签名的 HTTPS 请求，投递重试沿用同一个事件标识。"
category: "news"
projectId: "fastmcp"
version: "v4.2.7a2"
eventDate: "2026-11-30"
recordedAt: "2026-11-30"
link: "https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.7a2"
source: "GitHub 预发布"
tags: ["release", "mcp", "agent", "workflow", "open-source"]
draft: false
---

## 具体改动

- `fastmcp-events` 增加可选的 Webhook 投递。接收端先应答验证请求，MCP 服务端随后可主动向它发送带签名的事件，适合无法维持订阅长连接的客户端。
- 同一次投递在重试时沿用 `webhook-id`，接收端可据此去重。预发布版也修复了持有任务组的生命周期处理在关闭时崩溃的问题。

## 影响与验证

在受控的测试接收端确认验证请求与事件签名。让一条测试投递首次返回临时错误，核对重试是否使用相同的 `webhook-id`，以及接收端是否只处理一次事件。
