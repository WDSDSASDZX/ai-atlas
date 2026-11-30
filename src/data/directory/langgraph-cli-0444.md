---
title: "LangGraph CLI 0.4.44 在部署列表 JSON 中返回服务地址"
description: "部署列表的 JSON 输出新增 url，更新部署时省略空密钥列表，自带云环境支持仅凭 API 密钥部署。"
category: "news"
projectId: "langgraph"
version: "CLI 0.4.44"
eventDate: "2026-11-26"
recordedAt: "2026-11-26"
link: "https://github.com/langchain-ai/langgraph/releases/tag/cli%3D%3D0.4.44"
source: "GitHub Releases"
tags: ["release", "agent", "workflow", "serving", "open-source"]
draft: false
---

## 具体改动

- `langgraph deploy list --json` 增加 `url` 字段，与表格里的 Agent Server 地址一致。服务没有地址时，字段值为 `null`。
- 更新已有部署时，如果没有要提交的密钥，CLI 会省略 `secrets` 字段。创建部署时仍会发送该字段。
- 向自带云环境（BYOC）的数据平面部署时，CLI 支持仅使用 API 密钥完成认证。这次发布对应 `langgraph-cli` 软件包。

## 影响与验证

用一组有地址和无地址的部署检查 CI 对 `url` 的解析。更新测试部署时省略本地 `.env`，随后确认在控制台设置的环境变量仍能被服务读取。
