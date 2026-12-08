---
title: "Docling v2.157.0 改进表单字段与表格格式解析"
description: "新增基于分类器的表单字段标识和 Wikitext XML 后端，保留多级图表类别并支持 XLSX 累计时长格式。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-08"
projectId: "docling"
version: "v2.157.0"
link: "https://github.com/docling-project/docling/releases/tag/v2.157.0"
source: "GitHub Releases"
topics: ["rag","products"]
tags: ["release","文档解析","PDF","Office"]
related: ["knowledge-data-engineering","2026-12-04-paddleocr-vl-18"]
availability: "released"
draft: false
---

## 具体改动

- 表单字段新增基于训练过的分类器的标识逻辑，XML 格式新增 Wikitext 后端。
- Office 文档中的多级图表类别得以保留，XLSX 累计时长格式按时长渲染，并修复部分 Word 模板和宏文档在提取前加载失败的问题。
- 多线程 PDF 管线限制同时处理的页数。

## 影响与验证

用带表单字段的 PDF、包含超过 24 小时累计时长的工作簿，以及含多级类目的图表检查结构化输出。对较长的 PDF 导入任务同时记录峰值内存和每页耗时。
