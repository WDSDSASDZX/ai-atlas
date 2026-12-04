---
title: "Docling v2.156.0 将 Granite Docling V2 设为默认 VLM"
description: "VLM 默认预设切换到 Granite Docling V2 500M，MLX 解码可利用该模型的多 token 预测头。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "docling"
version: "v2.156.0"
eventDate: "2026-12-02"
link: "https://github.com/docling-project/docling/releases/tag/v2.156.0"
source: "GitHub Releases"
topics: ["rag", "multimodal", "deployment"]
tags: ["release", "文档解析", "Granite Docling", "MLX"]
availability: "released"
draft: false
---

## 具体改动

- VLM 转换管线的默认模型预设改为 Granite Docling V2 500M。使用 MLX 解码该模型时，管线可利用模型的多 token 预测头。
- MinerU 后端在导出前统一公式分隔符。版本同时适配了 docling-core 序列化方面的变化。

## 影响与验证

依赖 VLM 默认预设的流水线可固定模型配置，以便比较版本。用包含公式、跨页表格和混合版面的同一批 PDF，对照 Markdown 或结构化输出，并在目标 Apple Silicon 机器上分别计量冷启动与批量处理耗时。
