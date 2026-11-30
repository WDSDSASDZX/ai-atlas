---
title: "Open WebUI v0.13.5 支持侧栏核对引用，减少长会话写入"
description: "知识库引用可在对话侧栏查看，长会话发送消息时只保存有变化的消息。"
category: "news"
projectId: "open-webui"
version: "v0.13.5"
eventDate: "2026-11-25"
recordedAt: "2026-11-25"
link: "https://github.com/open-webui/open-webui/releases/tag/v0.13.5"
source: "GitHub Releases"
tags: ["release", "rag", "local", "workflow"]
draft: false
---

## 具体改动

- 点击知识库引用可在对话侧栏查看原文摘录。引用中有页码信息时，可以跳到 PDF 对应页。同一个来源在已保存的会话内保留编号，便于后续追问。
- 长会话发送消息时改为保存发生变化的消息，减少数据库写入。实际响应时间取决于会话规模和数据库配置。
- ComfyUI 视频工作流可从对话触发。管理员可导入 API 格式的工作流，并指定提示词、画面尺寸、帧数和帧率等输入对应的节点。

## 影响与验证

用一份带页码的 PDF 发起两轮知识库问答，保存并重新打开会话，核对侧栏摘录、原文页码及引用编号。若部署使用 PostgreSQL，可复用一份长会话，在升级前后记录发送消息的耗时和写入量。
