---
title: "Ollama v0.40.21 支持 Qwen4-35B-A3B"
description: "发布说明新增 Qwen4-35B-A3B，将内置 llama.cpp 更新到 b12973，并补充模型许可证接口文档。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "ollama"
version: "v0.40.21"
eventDate: "2026-12-04"
link: "https://github.com/ollama/ollama/releases/tag/v0.40.21"
source: "GitHub Releases"
topics: ["models", "deployment"]
tags: ["release", "Qwen4", "本地部署", "llama.cpp"]
availability: "released"
related: ["transformers-v5260"]
draft: false
---

## 具体改动

- 本版发布说明列出 Qwen4-35B-A3B 可用，内置 llama.cpp 更新到 b12973。
- Windows ARM 的 CUDA 构建预设加入 `sm120`，模型查询接口文档补充 `licenses` 字段。

## 影响与验证

在目标机器上记录选用的模型变体、量化和上下文长度。先跑普通对话，再按实际需要跑工具调用，观察加载是否成功、首 token 延迟和内存或显存峰值。已有模型也可复跑一组固定输入，检查后端升级影响。
