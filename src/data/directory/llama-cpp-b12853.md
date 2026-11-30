---
title: "llama.cpp b12853 让聊天模板参与 JSON Schema 约束生成"
description: "预发布构建将服务端启动时传入的 JSON Schema 交给聊天解析流程，生成约束时可考虑模板和推理格式。"
category: "news"
projectId: "llama-cpp"
version: "b12853"
eventDate: "2026-11-30"
recordedAt: "2026-11-30"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b12853"
source: "GitHub 预发布构建"
tags: ["release", "local", "inference", "serving", "open-source"]
draft: false
---

## 具体改动

- `llama-server` 启动时传入的 `--json-schema` 现在会进入聊天解析流程。约束语法可以结合模型实际使用的聊天模板和生成提示构建。
- 这项改动针对启动时提前构建语法导致的兼容问题，尤其是聊天模板带控制标记或包含推理段的场景。

## 影响与验证

固定模型、聊天模板和 Schema，对照旧构建与 b12853。分别用普通提示和会触发推理段的提示发起请求，将最终答案交给独立的 JSON Schema 校验器，检查类型和必填字段。
