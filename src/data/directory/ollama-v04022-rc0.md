---
title: "Ollama v0.40.22-rc0 调整 Qwen4 推理档位并支持缓存保留"
description: "候选版仅暴露 Qwen4 支持的推理档位，MLX 可保留非活跃会话缓存，并优化 Metal 上的 Inkling 2 Mini。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-06"
projectId: "ollama"
version: "v0.40.22-rc0"
link: "https://github.com/ollama/ollama/releases/tag/v0.40.22-rc0"
source: "GitHub 预发布"
topics: ["deployment","models"]
tags: ["release","Ollama","候选版","MLX","Metal"]
availability: "preview"
related: ["2026-12-04-qwen4-35b-a3b"]
draft: false
---

## 具体改动

- Qwen4 只对外声明模型实际支持的推理档位，Metal 后端加快 Inkling 2 Mini。
- MLX runner 可保留非活跃会话缓存。EmbeddingGemma 2 的图片输入使用参考实现的 280-token 预算。

## 影响与验证

用候选版与 v0.40.21 对照测试。先读取客户端看到的 Qwen4 档位，再在 Apple Silicon 上切换会话，比较恢复会话时的首 token 延迟和峰值内存。
