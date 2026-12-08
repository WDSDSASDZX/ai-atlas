---
title: "OpenCode v2.4.6 可通过 Gemini 读取音视频附件"
description: "Gemini 原生接口可读取支持的音视频文件，桌面版新增附件引用，并改进超限请求的恢复。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-08"
projectId: "opencode"
version: "v2.4.6"
link: "https://github.com/anomalyco/opencode/releases/tag/v2.4.6"
source: "GitHub Releases"
topics: ["coding","multimodal","products"]
tags: ["release","OpenCode","Gemini","附件"]
availability: "released"
draft: false
---

## 具体改动

- 通过 Gemini 原生 `generate-content` 和 `interactions` 路径使用 `read` 时，可读取支持格式的音频和视频。
- 提供方因附件过多或请求体过大而拒绝请求时，会先裁减较早的内联媒体，再按需压缩会话。
- Desktop 支持粘贴图片时插入文件引用，也可在输入框用 `@` 选择当前附件。

## 影响与验证

使用短音频、短视频和普通图片检查附件读取与引用是否正确。在一段多附件会话中确认旧附件裁减后仍能续跑，并检查最新附件是否仍可引用。
