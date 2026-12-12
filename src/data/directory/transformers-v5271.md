---
title: "Transformers v5.27.1 修复 Inkling 2 量化和 Trainer 的梯度累积"
description: "补丁修复 Inkling 2 的量化路径、部分架构的位置掩码，以及可迭代数据集跨 epoch 的梯度累积。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-11"
projectId: "transformers"
version: "v5.27.1"
link: "https://github.com/huggingface/transformers/releases/tag/v5.27.1"
source: "GitHub Releases"
topics: ["deployment","training"]
tags: ["release","Transformers","量化","梯度累积"]
availability: "released"
related: ["transformers-v5270","knowledge-llm-training"]
draft: false
---

## 具体改动

- Inkling 2 Loop 的消息门控投影不再参与量化，Inkling 2 的相对偏置和动态卷积也有调整。
- gpt-oss、AFMoE 等架构在构建注意力掩码时传入位置 ID。Trainer 修正使用 `IterableDataset` 加梯度累积时梯度跨 epoch 残留的问题。

## 影响与验证

对量化模型用同一批输入验证加载和生成。训练侧选一个样本数无法整除累积步数的小数据集，跑两个 epoch，检查 epoch 边界的优化器步数和参数更新。
