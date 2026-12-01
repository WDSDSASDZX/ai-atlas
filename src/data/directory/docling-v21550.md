---
title: "Docling v2.155.0 加入 Granite Docling v2 文档解析预设"
description: "新增 500M、2B 预设和实验性区域裁切解析，可指定提取的 DocLang 元素。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
projectId: "docling"
version: "v2.155.0"
eventDate: "2026-11-30"
link: "https://github.com/docling-project/docling/releases/tag/v2.155.0"
source: "GitHub Releases"
topics: ["rag", "multimodal"]
tags: ["release", "文档解析", "ocr", "MLX"]
availability: "released"
draft: false
---

## 具体改动

- 新增 Granite Docling v2 的 500M 和 2B 视觉语言模型预设，可直接输出 DocLang。Apple Silicon 使用 MLX 路径时需要 `mlx-vlm` 0.8.1 或更新版本。
- 可用 `--doclang-tasks` 选择要输出的元素。需要坐标时，任务列表要包含 `layout`。实验性的区域裁切流程先检测版面，再逐区域识别。
- PPTX 解析可读取引用单元格的图表标题。表格处理在缺少词级单元时保留原生行级单元。[预设和运行后端说明](https://github.com/docling-project/docling/pull/5612)

## 影响与验证

用同一份带跨栏表格的 PDF 在两个预设上跑解析，核对读取顺序、表格内容和坐标。记录使用的模型版本、后端与处理耗时。
