---
title: "SGLang v1.0.0 更换路由并收紧旧配置校验"
description: "sgl-router 替代旧网关，管理路由需要专用密钥，部分 0.5 系列弃用参数会导致启动失败。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-05"
projectId: "sglang"
version: "v1.0.0"
link: "https://github.com/sgl-project/sglang/releases/tag/v1.0.0"
source: "GitHub Releases"
topics: ["deployment","industry"]
tags: ["release","推理服务","路由","升级"]
related: ["vllm-v0350","inference-engine-benchmark"]
availability: "released"
draft: false
---

## 具体改动

- `sgl-router` 0.1.0 替代旧的 `sgl-model-gateway`。新的 Rust 前端已覆盖大部分 HTTP 接口，仍为默认关闭的实验功能。
- 0.5 系列弃用的部分参数和环境变量在 1.0 被移除。管理接口使用独立的管理员密钥，服务请求仍可使用原有的服务 API 密钥配置。
- 新增 Kimi-K3.1-Pro 等模型支持，并开始支持寒武纪 MLU。

## 影响与验证

从 0.5 升级时，先用预发布环境的配置跑通启动、代理路由和流式聊天。将管理凭据与业务凭据分开，再验证 LoRA 加载等管理操作和普通请求的权限。
