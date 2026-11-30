---
title: "Unsloth"
description: "开源模型微调工具，支持 LoRA、QLoRA 和多种模型导出格式。"
category: "project"
link: "https://github.com/unslothai/unsloth"
source: "Unsloth 官方仓库"
recordedAt: "2026-11-26"
tags: ["training", "fine-tuning", "local", "open-source"]
featured: false
draft: false
---

## 项目做什么

Unsloth 提供模型加载、参数高效微调和导出工具。LoRA 训练可保留适配器供后续使用，也可在支持的架构上合并权重或导出 GGUF。

## 适合的场景

适合在有限显存下用小型数据集评估微调效果，或将训练结果导入本地推理引擎。配置取决于模型架构、训练精度、序列长度和显卡后端。

## 评估时看什么

固定基础模型、数据集及聊天模板，分别记录训练步耗时、峰值显存和留出集表现。导出后用目标推理引擎重新加载，核对同一批样本的输入格式与生成结果。

## 官方资料

- [GitHub 仓库](https://github.com/unslothai/unsloth)
- [官方文档](https://unsloth.ai/docs)
