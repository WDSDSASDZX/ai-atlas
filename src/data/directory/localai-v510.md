---
title: "LocalAI v5.1.0 改进 llama.cpp 并发调度，加入实验性 Android 客户端"
description: "多槽位部署默认共享 KV 缓存，并分块处理长提示。Android 客户端可连接已有服务器。"
category: "news"
projectId: "localai"
version: "v5.1.0"
eventDate: "2026-11-29"
recordedAt: "2026-11-30"
link: "https://github.com/mudler/LocalAI/releases/tag/v5.1.0"
source: "GitHub Releases"
tags: ["release", "local", "inference", "serving", "open-source"]
draft: false
---

## 具体改动

- llama.cpp 后端使用多个并发槽位时，默认共享 KV 缓存空间。放不下提示及预留输出空间的请求会排队。长提示分块处理，让已开始生成的请求有机会继续输出。
- 实验性 Android 客户端可通过服务器地址或配对邀请连接现有 LocalAI 服务，推理仍由服务器执行。
- 已使用旧 P2P 共享令牌的环境需要迁移到逐节点配对，分布式前端和工作节点需要一起升级。旧模型配置写入接口 `POST /api/models/config/{id}` 现在返回 `410 Gone`。

## 影响与验证

固定模型、并发槽位数与输入，先让一个短对话开始流式输出，再发起长提示请求。分别记录长请求的首 token 时间和短请求的最长输出间隔。官方吞吐对照同时把槽位数由 4 提高到 16，复测时可另外做一轮固定槽位数的对照。
