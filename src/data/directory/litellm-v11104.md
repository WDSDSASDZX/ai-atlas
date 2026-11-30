---
title: "LiteLLM v1.110.4 更新独立 UI 镜像并缩小限制刷新范围"
description: "1.110 分支补丁更新独立 UI 镜像的 nginx 和 zlib，刷新终端用户限制时只读取受限用户。"
category: "news"
projectId: "litellm"
version: "v1.110.4"
eventDate: "2026-11-25"
recordedAt: "2026-11-25"
link: "https://github.com/BerriAI/litellm/releases/tag/v1.110.4"
source: "GitHub Releases"
tags: ["release", "gateway", "serving", "open-source"]
draft: false
---

## 具体改动

- 独立 UI 镜像将 nginx 更新到 1.31.10、zlib 更新到 1.4。
- 终端用户限制的刷新查询只读取有配置限制的用户，减少大表的读取量。发布说明也列出了带有这项查询改动的其他版本，包括 v1.111.0。

## 影响与验证

运行 1.110 分支的部署可按官方发布页核验镜像签名，随后在测试环境刷新用户限制，用一名受限用户和一名普通用户分别确认请求结果，同时观察数据库读取量。
