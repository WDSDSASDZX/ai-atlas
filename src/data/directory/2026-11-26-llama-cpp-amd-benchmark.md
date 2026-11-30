---
title: "llama.cpp 开放 AMD 推理基准看板"
description: "ggml-org 公开 Radeon 8060S 和 Radeon AI Pro R9700S 的推理结果，可按构建、模型、量化和上下文深度比较。"
category: "news"
eventDate: "2026-11-26"
recordedAt: "2026-11-27"
link: "https://huggingface.co/blog/ggml-org/llamacpp-amd-bench"
source: "ggml-org · Hugging Face"
tags: ["benchmark", "local", "inference", "open-source"]
draft: false
---

## 发布内容

- 看板把提示处理和生成吞吐分开显示。PP512 处理 512 个输入 token，TG128 生成 128 个 token，两项都从空上下文开始。
- 可以查看同一模型和量化在不同构建中的表现，也可以在上下文深度视图比较已有上下文对生成吞吐的影响。测试工作流和原始结果公开。

## 如何对照

在看板选择同一硬件、模型和构建后，再切换量化档位。要和本机数据比较，先从原始结果核对 Flash Attention 等运行参数，并把空上下文和已有上下文的结果分开。
