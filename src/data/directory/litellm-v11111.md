---
title: "LiteLLM v1.111.1 停止为认证失败请求写入零费用记录"
description: "认证前被拒绝的请求从费用日志和每日用量统计中排除，同一修复已回移至 v1.108.21 LTS。"
category: "news"
projectId: "litellm"
version: "v1.111.1"
eventDate: "2026-11-29"
recordedAt: "2026-11-30"
link: "https://github.com/BerriAI/litellm/releases/tag/v1.111.1"
source: "GitHub Releases"
tags: ["release", "gateway", "serving", "open-source"]
draft: false
---

## 具体改动

- 在凭据通过认证前就被拒绝的请求，停止写入费用日志和每日用量表。通过认证后因模型权限、预算或限流被拒绝的请求仍保留对应记录。
- 客户端仍收到原有错误响应，失败计数和日志回调仍可用于监控。使用费用日志统计认证失败次数的报表需要改用失败指标或网关日志。
- 1.108 长期支持分支也收到同一修复。[v1.108.21 LTS 发布说明](https://github.com/BerriAI/litellm/releases/tag/v1.108.21)

## 影响与验证

在测试网关分别发送一条缺少凭据的请求和一条已通过认证但受预算限制的请求，核对客户端错误、失败计数以及两类请求在费用日志中的表现。
