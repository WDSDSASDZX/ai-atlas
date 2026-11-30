---
title: "LiteLLM v1.111.0 按上游返回的秒数记录语音转写费用"
description: "按时长计费的转写优先采用上游用量，Ollama 流式返回为每个工具调用分配独立索引。"
category: "news"
projectId: "litellm"
version: "v1.111.0"
eventDate: "2026-11-25"
recordedAt: "2026-11-25"
link: "https://github.com/BerriAI/litellm/releases/tag/v1.111.0"
source: "GitHub Releases"
tags: ["release", "gateway", "serving", "multimodal", "open-source"]
draft: false
---

## 具体改动

- 按秒计费的语音转写优先采用服务商响应里记录的秒数。响应缺少该用量时，网关仍会尝试从文件估算时长。
- 对 `whisper-1` 等返回计费秒数的模型，网关记录的用量可能因上游取整而高于音频实际时长。费用日志和预算消耗会随之变化。
- `ollama_chat` 为同一次流式响应中的多个工具调用分配独立索引，方便客户端分别拼接各调用的参数片段。

## 影响与验证

用一段带小数秒的短音频，分别核对上游返回的用量与网关费用日志。使用 Ollama 网关的项目可以让模型调用两个只读工具，检查收到的流式片段能否按索引还原为两次调用。
