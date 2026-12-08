---
title: "Transformers v5.27.0 支持 Cohere ASR v2"
description: "新增多语言语音识别和词级时间戳支持，同时修复 Qwen4、Molmo 3 的部分卸载路径。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-08"
projectId: "transformers"
version: "v5.27.0"
link: "https://github.com/huggingface/transformers/releases/tag/v5.27.0"
source: "GitHub Releases"
topics: ["models","multimodal","deployment"]
tags: ["release","ASR","Qwen4","Molmo","CPU offload"]
related: ["2026-12-04-qwen4-35b-a3b","2026-12-03-molmo-3","knowledge-speech"]
availability: "released"
draft: false
---

## 具体改动

- 新增 Cohere ASR v2 的 2.15B 版和 0.45B 版，支持 14 种语言转写、长音频分块、词级时间戳，以及逐字或清洁转写模式。
- 修复 Qwen4-Exp、Qwen4 MoE 和 Molmo 3 的部分 CPU 或磁盘卸载路径，并恢复 MXFP4 GPT-OSS 在 CPU、XPU 上使用的 MegaBlocks MoE 内核。
- Flash Attention 遇到会丢弃的叠加掩码时会报错。依赖自定义注意力掩码的调用应检查所选后端。

## 影响与验证

使用同一段带时间标注的长录音检查分块处是否漏词、时间戳是否递增。使用卸载的部署可复跑权重加载和一条多模态生成，确认峰值显存与输出。
