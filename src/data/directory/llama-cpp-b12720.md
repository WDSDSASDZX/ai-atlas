---
title: "llama.cpp b12720 预发布构建加入 Inkling 2 DSpark"
description: "加入 Inkling 2 的 DSpark 草稿模型转换和推理解码支持，覆盖非零采样温度。"
category: "news"
projectId: "llama-cpp"
version: "b12720"
eventDate: "2026-11-25"
recordedAt: "2026-11-25"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b12720"
source: "GitHub 预发布构建"
tags: ["release", "local", "inference", "open-source"]
draft: false
---

## 具体改动

- 增加 Inkling 2 的 DSpark 草稿模型转换和运行时支持。草稿模型提出一批候选 token，再由主模型验证。
- 处理非零温度下的草稿采样，调整草稿状态维度与随机数抽取顺序，并将草稿 token 上限统一到 `n_max`。
- 官方将 b12720 标记为预发布构建。合并讨论中有旧草稿 GGUF 因张量形状不匹配而无法加载的反馈，试用时需核对草稿文件是否适配上游实现。

## 影响与验证

先核对主模型和草稿模型能否同时加载。固定硬件、量化档、提示和采样参数，分别关闭和启用 DSpark，记录生成速度、峰值内存和草稿采纳率。
