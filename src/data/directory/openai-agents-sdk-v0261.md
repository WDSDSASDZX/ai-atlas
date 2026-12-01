---
title: "OpenAI Agents SDK v0.26.1 修复会话续接和语音流式分句"
description: "修复占位响应 ID、SQLite 会话复制和中日文语音分句，调整部分结构化输出。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "openai-agents-sdk"
version: "v0.26.1"
eventDate: "2026-12-01"
link: "https://github.com/openai/openai-agents-python/releases/tag/v0.26.1"
source: "GitHub Releases"
topics: ["coding", "multimodal"]
tags: ["release", "agent", "python", "streaming"]
availability: "released"
draft: false
---

## 具体改动

- 会话续接和历史压缩跳过占位响应 ID。高级 SQLite 会话在复制分支时在同一事务内核对内容。
- 严格输出模式可将列表或标量类型的 Pydantic `RootModel` 包装为对象。Chat Completions 的流式请求保留指定的函数选项。
- 语音管线改进中文、日文和带引号句子的分句，让已完成的句子可以在整轮结束前交给语音合成。

## 影响与验证

用一段中日文混排文本验证首句开始播放的时点。使用会话分支或 `RootModel` 的项目可分别核对历史续接和自定义提供方返回的数据形状。
