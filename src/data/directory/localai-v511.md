---
title: "LocalAI v5.1.1 加入 ROCm 10.1 微调后端构建"
description: "TRL 微调后端新增 ROCm 10.1 构建，发布标签开始提供实验性 Android APK。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "localai"
version: "v5.1.1"
eventDate: "2026-11-30"
link: "https://github.com/mudler/LocalAI/releases/tag/v5.1.1"
source: "GitHub Releases"
topics: ["deployment", "training"]
tags: ["release", "local", "rocm", "android"]
availability: "released"
draft: false
---

## 具体改动

- TRL 微调后端新增面向 ROCm 10.1 的构建。LocalAI 的实验性 Android 客户端在发布标签上提供 APK。
- 服务端加入 `LOCALAI_DEFAULT_LANGUAGE` 环境变量和 `--default-language` 参数。Web UI 修复了全部聊天列表的搜索与滚动。
- 本次还更新了内置 llama.cpp、audio.cpp 和 stable-diffusion.cpp 依赖。

## 影响与验证

在目标 ROCm 环境加载一个小模型并完成少量训练步，核对设备识别和显存。测试 Android 时，可连接现有服务器并核对一次登录与流式回复。
