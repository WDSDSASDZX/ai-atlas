---
title: "PaddleOCR-VL-1.8 更新版面模型与多语言文档识别"
description: "使用 PP-DocLayoutV4 处理拍照页面、透视变形和阅读顺序，更新 0.9B 区域识别模型权重。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-04"
link: "https://huggingface.co/blog/PaddlePaddle/paddleocr-vl-18-higher-accuracy-faster-inference-b"
source: "PaddlePaddle 发布说明"
topics: ["rag","multimodal","models"]
tags: ["OCR","文档解析","表格","阅读顺序"]
openness: "weights"
related: ["docling","ragflow-110","knowledge-computer-vision"]
availability: "released"
draft: false
---

## 具体改动

- 管线先定位版面元素并确定阅读顺序，再用 0.9B 视觉语言模型逐区域识别。新版版面模型支持四边形定位和页面纠偏，纠偏默认关闭。
- 识别模型沿用 1.5、1.6 的网络结构，更新数据和权重，重点覆盖少见文字和复杂表格、公式。模型卡标注 Apache 2.0。[权重与用法](https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8)

## 如何验证

选取干净 PDF、手机斜拍页和带合并单元格的表格，逐页对比 1.6 与 1.8 的漏行、错序和表格结构。对斜拍页单独比较开启和关闭纠偏的结果，并记录每页耗时。
