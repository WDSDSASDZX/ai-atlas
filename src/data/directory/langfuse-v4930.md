---
title: "Langfuse v4.93.0 为仪表盘加入多查询和公式"
description: "同一组件可使用多条查询和公式，元数据过滤可按数值匹配，AI Gateway 支持按组设置预算。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "langfuse"
version: "v4.93.0"
eventDate: "2026-12-04"
link: "https://github.com/langfuse/langfuse/releases/tag/v4.93.0"
source: "GitHub Releases"
topics: ["research", "deployment", "governance"]
tags: ["release", "可观测性", "仪表盘", "评测"]
availability: "released"
draft: false
---

## 具体改动

- 仪表盘组件可包含多条查询，并使用公式处理查询结果。发布版本还增加了预设仪表盘。
- 查询视图支持数值型元数据过滤。AI Gateway 增加按组配置预算和防护规则的能力。
- 会话页面的追踪记录列表改从 `events_core` 读取。

## 影响与验证

自托管升级后，可用固定时间范围新建一个比率组件，并对照原始聚合检查分子、分母和空值。用数字和字符串两种元数据校验过滤结果，再核对同一会话的追踪数量。
