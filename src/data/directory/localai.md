---
title: "LocalAI"
description: "开源自托管推理服务，可通过统一 API 接入文本、视觉、语音和图像生成后端。"
category: "project"
link: "https://github.com/mudler/LocalAI"
source: "LocalAI 官方仓库"
recordedAt: "2026-11-30"
tags: ["local", "inference", "serving", "multimodal", "open-source"]
featured: false
draft: false
---

## 项目做什么

LocalAI 为多种推理后端提供统一的服务入口。团队可以通过 API 或 Web UI 使用已配置的模型。模型格式、推理功能和硬件要求由所选后端决定。

## 适合的场景

适合在自有设备上给现有应用提供推理 API，或用同一入口测试聊天、嵌入和语音等不同工作负载。可以先接入一个后端，核对客户端依赖的接口和流式响应格式。

## 评估时看什么

固定后端、模型和并发数，测量首 token 时间、生成速度及峰值内存。混合短聊天和长输入测试，关注排队时间以及生成过程中的停顿。

## 官方资料

- [GitHub 仓库](https://github.com/mudler/LocalAI)
- [官方文档](https://localai.io/)
