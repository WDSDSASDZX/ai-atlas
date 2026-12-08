---
title: "RAGFlow v1.1.0 新增单进程部署与 PaddleOCR-VL-1.8"
description: "新版加入独立单进程运行方式，支持 PaddleOCR-VL-1.8 和 Unlimited-OCR-2，并更新界面。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-07"
projectId: "ragflow"
version: "v1.1.0"
link: "https://github.com/infiniflow/ragflow/releases/tag/v1.1.0"
source: "GitHub Releases"
topics: ["rag","deployment"]
tags: ["release","RAG","文档解析","单进程"]
related: ["2026-12-04-paddleocr-vl-18","rag-pipeline-evaluation"]
availability: "released"
draft: false
---

## 具体改动

- 可选独立单进程模式，减少部署所需资源。发布说明同时列出新版界面以及新接入的模型和网页搜索服务。
- 可选解析模型增加 PaddleOCR-VL-1.8 和 Unlimited-OCR-2。对于扫描文档，解析模型的选择会影响后续分块质量与检索结果。

## 影响与验证

用独立实例导入同一批扫描 PDF 和带表格的数字文档，记录解析耗时、可检索片段数和引用所在页码。评估单进程模式时补测并发导入期间的查询耗时和进程重启后的任务恢复。
