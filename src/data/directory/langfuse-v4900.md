---
title: "Langfuse v4.90.0 将计费用量接入仪表盘和监控"
description: "仪表盘、Metrics API v2、MCP 和监控可读取用量账本中的计费单位。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "langfuse"
version: "v4.90.0"
eventDate: "2026-12-01"
link: "https://github.com/langfuse/langfuse/releases/tag/v4.90.0"
source: "GitHub Releases"
topics: ["governance", "deployment"]
tags: ["release", "可观测性", "billing", "mcp"]
availability: "released"
draft: false
---

## 具体改动

- 新增 `billable-units` 视图，从用量账本读取计费单位。仪表盘可展示用量及其拆分，监控可据此设置阈值，Metrics API v2 和 MCP 也能查询。
- 主题筛选保存稳定的主题 ID，并在界面显示当前名称。AI Gateway 的 Bedrock 连接和 Guardrails 新增 AWS IAM 角色认证支持。
- ClickHouse 迁移在前后依赖的语句之间等待副本同步。采用旧写入模式的部署应先核对用量账本支持情况。[用量视图实现说明](https://github.com/langfuse/langfuse/pull/20739)

## 影响与验证

在同一项目和时间窗口对照仪表盘、Metrics API 和监控数据。重命名一个测试主题后，检查已有主题筛选是否仍指向同一个主题。
