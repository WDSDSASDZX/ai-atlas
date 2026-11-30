---
title: "Ollama v0.40.20-rc0 更新内置 llama-server 至 b12816"
description: "候选版将随 Ollama 分发的 llama-server 从 b12734 更新到 b12816。"
category: "news"
projectId: "ollama"
version: "v0.40.20-rc0"
eventDate: "2026-11-29"
recordedAt: "2026-11-30"
link: "https://github.com/ollama/ollama/releases/tag/v0.40.20-rc0"
source: "GitHub 预发布"
tags: ["release", "local", "inference", "open-source"]
draft: false
---

## 具体改动

- 官方发布页列出的变更是内置 llama-server 版本更新。仓库中的 `LLAMA_CPP_VERSION` 从 b12734 改为 b12816。[上游版本变更](https://github.com/ollama/ollama/commit/458ca87)

## 影响与验证

使用同一批 GGUF 文件对照正式版 v0.40.19 和候选版。先核对模型加载与首条回复，再运行长上下文和流式请求，记录输出、时延以及 GPU 卸载配置。
