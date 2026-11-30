---
title: "llama.cpp b12811 预发布支持分享对话轨迹"
description: "Llama Chat 可以将整段对话或某条消息之前的分支导出为 JSONL，并写入 Hugging Face 数据集。"
category: "news"
projectId: "llama-cpp"
version: "b12811"
eventDate: "2026-11-27"
recordedAt: "2026-11-27"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b12811"
source: "GitHub 预发布构建"
tags: ["release", "local", "agent", "open-source"]
draft: false
---

## 具体改动

- 对话菜单和单条消息都提供分享入口，分别对应整段对话和截至该消息的分支。轨迹可在 Hugging Face 的轨迹查看器中打开。
- 分享时可登录 Hugging Face，也可提供访问令牌。通过分享界面新建的数据集默认公开，可在创建时选择私有。

## 影响与验证

用合成对话创建两个分支，从其中一条消息分享至私有测试数据集。在轨迹查看器里核对消息顺序、工具调用和分支边界，并在数据集页面确认可见性。
