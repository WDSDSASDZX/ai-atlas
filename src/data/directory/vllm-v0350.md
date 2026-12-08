---
title: "vLLM v0.35.0 更新运行镜像并扩展模型支持"
description: "发布镜像默认升级到 Python 3.14，CUDA 和 ROCm 基线同步更新，并扩展 Kimi K3.1 Pro 等模型支持。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-08"
projectId: "vllm"
version: "v0.35.0"
link: "https://github.com/vllm-project/vllm/releases/tag/v0.35.0"
source: "GitHub Releases"
topics: ["deployment","industry"]
tags: ["release","vLLM","CUDA","ROCm","容器"]
related: ["sglang-v100","inference-engine-benchmark"]
availability: "released"
draft: false
---

## 具体改动

- 发布用 Docker 镜像默认切换到 Python 3.14。默认 CUDA 构建升级到 CUDA 13.2.1，ROCm 镜像与 wheel 升级到 ROCm 10.1。
- 扩展 Kimi K3.1 Pro、Tencent HY4 和 Inkling 2 系列支持，具体支持的硬件、并行模式与推测解码组合以发布说明为准。
- Python 和 Rust 前端新增 `/health_generate` 就绪检查接口。

## 影响与验证

先在计划升级的节点上核对驱动和自装 Python 扩展，然后用同一镜像配置跑通启动、就绪检查与一条流式请求。沿用原有权重和并发分布，比较升级前后的首 token 延迟、吞吐和显存。
