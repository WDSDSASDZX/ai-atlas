---
title: "OpenCode v2.4.4 支持按 ID 跳转会话和插件模拟响应"
description: "桌面端和终端可按会话 ID 定位记录，HTTP 插件可直接返回模型响应。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "opencode"
version: "v2.4.4"
eventDate: "2026-12-03"
link: "https://github.com/anomalyco/opencode/releases/tag/v2.4.4"
source: "GitHub Releases"
topics: ["coding", "products"]
tags: ["release", "coding", "插件", "会话"]
availability: "released"
draft: false
---

## 具体改动

- 桌面端和 TUI 的命令面板可通过会话 ID 跨服务器跳转。桌面端还可通过 `opencode://session/<id>` 链接打开会话。
- `session.http.request` 插件可设置 `event.response`，便于在本地测试中为模型请求提供固定响应。
- 模型默认采用 models.dev 推荐的 API，旧的 `recommended_api` 开关移除。

## 影响与验证

使用自定义提供方的项目可回归模型选择、流式输出和失败响应。插件开发者可在本地用固定响应测试解析，再切回真实提供方确认配置行为。
