---
title: "Transformers v5.26.0 加入 Qwen4 和 Molmo 3 支持"
description: "新版本支持 Qwen4 的稠密与 MoE 实现及 Molmo 3，并调整旋转位置编码和索引器。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "transformers"
version: "v5.26.0"
eventDate: "2026-12-04"
link: "https://github.com/huggingface/transformers/releases/tag/v5.26.0"
source: "GitHub Releases"
topics: ["models", "deployment", "multimodal"]
tags: ["release", "Qwen4", "Molmo", "inference"]
availability: "released"
related: ["2026-12-03-molmo-3"]
draft: false
---

## 具体改动

- 新增 Qwen4 和 Qwen4 MoE 的文本生成与多模态实现，以及面向分割和空间定位的 Molmo 3。
- 版本说明还列出 WeatherNext 2 和 Liquid Codec 的实现。后者是 LFM3-Audio 使用的音频编解码器。
- 发布记录将部分 `RotaryEmbedding` 父类调整和 Indexer 重构列为破坏性改动。

## 影响与验证

维护自定义模型实现时，先核对相关类和导入路径，再回归权重加载与导出。测新模型时各保留一组纯文本和图像输入，确认处理器类型、输出形状和所用的注意力后端。
