---
title: "OpenCode v2.4.2 调整自动化失败处理并修正计划模式"
description: "单次自动化失败后保留下次调度，命令超时会被终止。计划模式修复会话压缩后的重复提醒。"
category: "news"
projectId: "opencode"
version: "v2.4.2"
eventDate: "2026-11-26"
recordedAt: "2026-11-26"
link: "https://github.com/anomalyco/opencode/releases/tag/v2.4.2"
source: "GitHub Releases"
tags: ["release", "agent", "coding", "workflow", "open-source"]
draft: false
---

## 具体改动

- 定时自动化会记录单次失败，并按原计划执行下一次任务。创建任务的会话或目录消失、配置失效时，调度仍会暂停。自动化中的命令一旦超时，OpenCode 会终止命令并记录调用失败。
- 计划模式规则移入系统提示，修复会话压缩后反复加入提醒、导致任务进入循环的问题。升级后，已处于计划模式的会话会再收到一次规则。
- 终端界面修复从其他目录打开会话时 `/models` 只显示免费模型的问题，也改善了大型模型目录中选择器的响应速度。

## 影响与验证

在临时项目中安排一条会失败的无副作用任务，确认下一轮仍按时启动。再从另一目录打开已有会话，检查 `/models` 是否显示已配置的模型。
