---
title: "NVIDIA 开放 Nemotron 3.5 Parse 的合成训练数据"
description: "公开图表、表格和多语言 OCR 数据，以及针对结构化文档抽取的微调示例和推理测量。"
category: "news"
eventDate: "2026-11-26"
recordedAt: "2026-11-27"
link: "https://huggingface.co/blog/nvidia/building-on-nemotron-35-parse-open-data-fine-tunin"
source: "NVIDIA · Hugging Face"
tags: ["ocr", "rag", "dataset", "inference"]
draft: false
---

## 发布内容

- 三套合成数据提供页面或图像、结构化标注与生成说明，分别覆盖图表数值与系列、表格结构和多语言文档抽取。
- NVIDIA 分享了从监督微调到可验证奖励优化的流程。抽取结果可按文本保真度、边框、表格结构和生成是否完整打分。
- 官方单张 H200 的 BF16 单遍测试中，DFlash2 相比关闭推测解码提高了吞吐，收益随并发度变化。

## 影响与验证

用自身文档的留出集检验迁移效果，分别统计阅读顺序、单元格归属和图表数值准确率。评估推测解码时，固定输入页面、并发度和请求参数，同时比较每秒处理页数、延迟及抽取结果。
