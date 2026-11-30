---
title: "Ollama v0.40.19 正式发布 Inkling 2 短历史优化"
description: "正式版交付候选版的 Metal 短历史注意力和草稿解码优化，并更新内置 llama-server。"
category: "news"
projectId: "ollama"
version: "v0.40.19"
eventDate: "2026-11-27"
recordedAt: "2026-11-30"
link: "https://github.com/ollama/ollama/releases/tag/v0.40.19"
source: "GitHub Releases"
tags: ["release", "local", "inference", "open-source"]
draft: false
---

## 具体改动

- 正式发布页列出了候选版的三项改动。Inkling 2 减少短历史注意力、草稿候选计算和卷积快照复制的开销，MLX runner 缩小 Engram 历史缓冲区，内置 llama-server 更新至 b12734。
- 发布页附有正式版安装产物，可按 macOS、Windows 或 Linux 及相应硬件选用。

## 影响与验证

在 Apple Silicon 上用相同模型标签和提示，对照 v0.40.18 与 v0.40.19。将短历史与长历史分开测量，记录首 token 时间、生成速度和峰值内存。
