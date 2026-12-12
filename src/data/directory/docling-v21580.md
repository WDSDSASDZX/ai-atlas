---
title: "Docling v2.158.0 新增逐请求 ASR 选项，改进办公文档解析"
description: "新增语音识别预设并允许逐请求覆盖，改进 Numbers、PPTX 和 LaTeX 的内容保留。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-11"
projectId: "docling"
version: "v2.158.0"
link: "https://github.com/docling-project/docling/releases/tag/v2.158.0"
source: "GitHub Releases"
topics: ["rag","multimodal"]
tags: ["release","Docling","文档解析","ASR","PPTX"]
availability: "released"
related: ["docling-v21570","rag-pipeline-evaluation"]
draft: false
---

## 具体改动

- 语音识别增加预设注册表与逐请求配置。Numbers 文档可读取文本框和单元格批注。
- PPTX 解析保留文本片段级超链接与字符格式。LaTeX 表格改进跨行、跨列单元格解析。DOCX 保留被空白段落隔开的嵌套列表结构。

## 影响与验证

从实际文档中各抽一份含嵌套列表、批注或跨行单元格的文件，比较升级前后的结构化输出。给同一段音频指定两套 ASR 选项，验证请求设置与默认预设都能按预期工作。
