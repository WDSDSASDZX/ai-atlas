---
title: "llama.cpp b12887 为 SYCL 后端加入 GDN Replay"
description: "预发布构建在 SYCL 内核中重放待处理 token，并优化读取部分设备状态的路径。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "llama-cpp"
version: "b12887"
eventDate: "2026-12-01"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b12887"
source: "GitHub 预发布构建"
topics: ["deployment", "industry"]
tags: ["release", "local", "sycl", "inference"]
availability: "preview"
draft: false
---

## 具体改动

- SYCL 后端把待处理的 Gated Delta Net（GDN）token 放进内核重放，并把状态与待处理输入的复制合并到该路径。
- 部分设备到主机的张量读取改用固定页内存暂存。发布说明提到了 GDN 检查点中循环状态的读取场景。

## 影响与验证

在同一 SYCL 设备上使用支持 GDN 的相同模型，比较连续生成与恢复状态后的输出。独立记录状态读取耗时和生成吞吐，避免把后端局部优化等同于端到端加速。
