---
title: "Unsloth v0.1.926-beta 增加个人和项目记忆设置"
description: "聊天输入区可控制记忆，更新会话压缩、附件保留和 Inkling 2 的 MoE 专家卸载。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "unsloth"
version: "v0.1.926-beta"
eventDate: "2026-11-30"
link: "https://github.com/unslothai/unsloth/releases/tag/v0.1.926-beta"
source: "GitHub Releases"
topics: ["training", "deployment"]
tags: ["release", "local", "memory", "inference"]
availability: "preview"
draft: false
---

## 具体改动

- 聊天输入区新增记忆开关，并区分个人记忆和项目记忆。新会话可沿用部分模型和聊天偏好。
- 会话自动压缩时改善了附件保留，并保留最近一次调用工具后生成的回答。
- Inkling 2 的 MoE 专家卸载更新了缓存逻辑。发布说明还报告了部分图像和视频工作负载的加速，覆盖 FLUX、Qwen-Image、Wan 和 LTX。

## 影响与验证

用两份测试项目分别写入一条项目记忆，检查切换项目后的可见范围。测量推理性能时固定模型、量化、输入与 GPU 卸载配置，分别记录吞吐和峰值显存。
