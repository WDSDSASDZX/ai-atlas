---
title: "llama.cpp b12864 修正 Qwen3-ASR 的转写提示位置"
description: "预发布构建将转写上下文移入系统消息，用户消息仅携带音频。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "llama-cpp"
version: "b12864"
eventDate: "2026-11-30"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b12864"
source: "GitHub 预发布构建"
topics: ["deployment", "multimodal"]
tags: ["release", "local", "asr", "Qwen"]
availability: "preview"
draft: false
---

## 具体改动

- Qwen3-ASR 的转写提示改放在系统消息中，用户消息保留音频输入。发布说明同时列出了消息布局和语言处理的回归覆盖。

## 影响与验证

选一段含专名的音频，分别附加转写上下文、指定语言和使用默认语言设置。用相同模型与音频对照构建版本，核对专名、语言选择和输出格式。
