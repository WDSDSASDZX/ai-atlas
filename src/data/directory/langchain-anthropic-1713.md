---
title: "LangChain Anthropic 1.7.13 支持传入自定义客户端"
description: "ChatAnthropic 支持分别传入同步或异步 HTTP 客户端，也可使用应用已创建的 Anthropic SDK 客户端。"
category: "news"
projectId: "langchain"
version: "anthropic 1.7.13"
eventDate: "2026-11-26"
recordedAt: "2026-11-26"
link: "https://github.com/langchain-ai/langchain/releases/tag/langchain-anthropic%3D%3D1.7.13"
source: "GitHub Releases"
tags: ["release", "agent", "coding", "workflow", "open-source"]
draft: false
---

## 具体改动

- `ChatAnthropic` 可接收自定义 HTTP 客户端，以复用应用的传输层配置。使用这个入口时，模型对象上的请求地址、重试和超时设置仍适用。
- 也可以直接传入完整的 Anthropic SDK 客户端，例如 Bedrock 或 Vertex 客户端。此时连接配置由传入的客户端负责。同步和异步客户端分别配置，生命周期由调用方管理。

## 影响与验证

曾通过子类替换内部客户端的项目可用公开接口迁移。在测试环境分别检查同步调用与异步流式调用的请求去向、超时设置和连接关闭行为。
