---
title: "llama.cpp v1.1.0 正式发布，加入 Inkling 2 支持"
description: "正式版扩展文本、视觉和音频模型支持，更新 C API 的批处理接口，并为量化加入体积和平均位宽目标。"
category: "news"
projectId: "llama-cpp"
version: "v1.1.0"
eventDate: "2026-11-26"
recordedAt: "2026-11-27"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/v1.1.0"
source: "GitHub Releases"
tags: ["release", "local", "inference", "open-source"]
draft: false
---

## 具体改动

- 加入 Inkling 2 系列、Domyn Edge 4B、Zaya1 8B 和 Hy4 flash 等模型支持，也覆盖 Kokoro 等语音合成模型。DFlash、DFlash2、DSpark 和 LiLiCorr 在推测解码中使用各自的草稿方法。
- C API 将旧的 `llama_batch` 接口标为弃用，并引入 `llama_batch_ext` 和 `llama_process`。服务端支持通过 OpenAI 兼容的 `tool_choice` 指定工具。
- 量化工具支持用 `--target-bpw` 或 `--target-size` 设置平均位宽或大小预算，由工具按张量选择量化方式。

## 影响与验证

直接调用 C API 的项目可以用新版头文件重新编译，检查批处理调用的弃用提示。通过 HTTP 接入的项目可用同一模型和一组已知工具回归流式工具调用，核对工具名和参数。评估量化时，固定原始 GGUF 与测试集，同时记录输出体积、吞吐和任务表现。
