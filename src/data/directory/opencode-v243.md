---
title: "OpenCode v2.4.3 在桌面端开放自动化管理"
description: "桌面端可查看和管理定时或事件触发的任务，终端界面加入实验性的会话内搜索。"
category: "news"
projectId: "opencode"
version: "v2.4.3"
eventDate: "2026-11-30"
recordedAt: "2026-11-30"
link: "https://github.com/anomalyco/opencode/releases/tag/v2.4.3"
source: "GitHub Releases"
tags: ["release", "agent", "coding", "workflow", "open-source"]
draft: false
---

## 具体改动

- 桌面端可从侧栏或首页打开自动化列表，查看任务的触发方式、目录、创建者和目标会话，并暂停、恢复或删除任务。
- 终端界面可通过实验设置 `experimental["session-find"]` 启用 `/find`，逐字搜索已加载的会话消息。
- 修复 `opencode run` 和 `opencode mini` 的工作目录识别，改为从进程获取当前目录。没有首个提交的 Git 仓库也修复了项目 ID 的识别问题。

## 影响与验证

在临时项目里用一条只输出文本的定时任务验证暂停和恢复，再确认任务唤起的是预期会话。常用终端界面的读者可启用搜索，在长对话中按一段已加载的文本定位消息。
