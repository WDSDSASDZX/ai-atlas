---
title: "OpenAI Agents SDK（Python）"
description: "用于构建 Python Agent 工作流的开源框架，提供工具调用、任务交接、会话和追踪。"
category: "project"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
link: "https://github.com/openai/openai-agents-python"
source: "OpenAI 官方仓库"
topics: ["coding", "governance"]
tags: ["agent", "workflow", "python", "open-source"]
openness: "source"
related: [src/data/directory/langgraph.md]
draft: false
---

## 项目做什么

Agents SDK 提供 Python 工作流的执行入口，支持工具调用、Agent 之间的任务交接、结构化输出和运行追踪。应用可以用会话存储保留交互历史。

## 评估时看什么

用固定输入跑一个包含只读工具和结构化输出的流程，分别检查成功、工具错误和会话恢复。记录 SDK 版本、模型接口与使用的会话实现，便于重跑。

## 官方资料

- [Python SDK 仓库](https://github.com/openai/openai-agents-python)
- [版本归档](https://github.com/openai/openai-agents-python/releases)

## 动手验证

记录一次客服请求从分流到执行的完整调用轨迹。
