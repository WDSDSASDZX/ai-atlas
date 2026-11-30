---
title: "Ollama v0.40.19-rc0 改进 Inkling 2 短对话推理"
description: "候选版为 Inkling 2 的短历史启用 Metal 分块注意力，减少草稿候选计算与卷积状态复制。"
category: "news"
projectId: "ollama"
version: "v0.40.19-rc0"
eventDate: "2026-11-27"
recordedAt: "2026-11-27"
link: "https://github.com/ollama/ollama/releases/tag/v0.40.19-rc0"
source: "GitHub 预发布"
tags: ["release", "local", "inference", "open-source"]
draft: false
---

## 具体改动

- Inkling 2 的 Metal 分块注意力扩展到少于 1,024 个键的历史，降低短对话的注意力计算开销。
- 自适应草稿解码减少低概率候选的计算，早期卷积快照改为共用较短的历史窗口。
- MLX runner 压缩了 Engram 历史缓冲区。候选版也更新了内置的 llama-server。

同一批改动已随正式版发布。[v0.40.19 发布说明](https://github.com/ollama/ollama/releases/tag/v0.40.19)

## 影响与验证

在同一台 Apple Silicon 设备上，对照 v0.40.18 和候选版。固定模型标签、采样设置与输出长度，分别测短对话和长对话的首 token 时间、生成吞吐及内存峰值，区分短历史优化带来的变化。
