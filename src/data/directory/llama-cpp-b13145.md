---
title: "llama.cpp b13145 优化 DeepSeek V4.1 的提示处理"
description: "预发布构建改进提示词处理和滑动窗口掩码，并加入 DSpark 支持。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-10"
projectId: "llama-cpp"
version: "b13145"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b13145"
source: "GitHub 预发布构建"
topics: ["deployment","models"]
tags: ["release","llama.cpp","DeepSeek","推测解码","预发布"]
availability: "preview"
related: ["deepseek-v41-flash-1017","inference-engine-benchmark"]
draft: false
---

## 具体改动

- 优化 DeepSeek V4.1 的提示处理，修正输入拆成多个微批次时的滑动窗口注意力掩码与回退范围。
- 加入 DSpark 支持，并修复 DSpark 路径使用陈旧 KV 状态的问题。GitHub 将该自动构建标记为预发布。

## 影响与验证

固定权重、硬件和采样设置，逐档增加输入长度，对比首 token 延迟。检查改变微批次划分前后的结果，并单独记录启用 DSpark 的吞吐。
