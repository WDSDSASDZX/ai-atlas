---
title: "LangChain Core 1.8.5 统一同一消息的流式片段 ID"
description: "当模型服务只在首个片段返回消息 ID 时，v1 流式路径为后续缺少 ID 的片段沿用该值。"
category: "news"
projectId: "langchain"
version: "core 1.8.5"
eventDate: "2026-11-26"
recordedAt: "2026-11-26"
link: "https://github.com/langchain-ai/langchain/releases/tag/langchain-core%3D%3D1.8.5"
source: "GitHub Releases"
tags: ["release", "agent", "coding", "workflow", "open-source"]
draft: false
---

## 具体改动

- OpenAI Responses API 可能只在首个流式片段返回服务端消息 ID。之前后续片段可能获得 LangChain 生成的运行 ID，前端按 ID 分组时，同一条回复会显示成两条。
- `langchain-core` 的 v1 路径会将首片段的服务端 ID 用于后续缺少 ID 的片段，包括框架补发的结束片段。改动覆盖 `stream`、`astream` 和通过回调接收流的调用。

## 影响与验证

用一段只有首片段带消息 ID 的模拟流，收集客户端收到的片段与结束事件。检查它们是否能归到同一个消息 ID，以及界面是否只渲染一条回复。
