---
title: "Unsloth v0.1.925-beta 完善 Inkling 2 Mini 微调与导出"
description: "支持对 Inkling 2 Mini 使用 LoRA 或 QLoRA 微调，并导出 GGUF 或合并的 16 位权重。"
category: "news"
projectId: "unsloth"
version: "v0.1.925-beta"
eventDate: "2026-11-25"
recordedAt: "2026-11-26"
link: "https://github.com/unslothai/unsloth/releases/tag/v0.1.925-beta"
source: "GitHub Releases"
tags: ["release", "training", "fine-tuning", "multimodal", "open-source"]
draft: false
---

## 具体改动

- Inkling 2 Mini 可通过 LoRA 或 QLoRA 微调，视觉层也可参与训练。官方示例使用两张 T4，显存需求仍随训练设置变化。
- Inkling 2 可导出 GGUF 或合并的 16 位模型。官方发布说明仍将合并的 4 位模型列为未支持的导出格式。
- `unsloth eval` 修复了使用自有 JSONL、JSON 或 CSV 数据集评估聊天微调时，评分异常接近零的问题。

## 影响与验证

先用少量样本跑通加载和参数更新，确认聊天模板与监督字段匹配。导出后用目标推理引擎加载模型，对照同一组文本和图像样本，检查输出和显存占用。
