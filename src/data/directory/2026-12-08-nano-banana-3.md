---
title: "Google 发布 Nano Banana 3，支持按对象编辑和透明背景"
description: "可将平面图像拆成背景、物体和文字图层，支持多轮编辑和带透明通道的素材。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-08"
link: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/"
source: "Google 官方公告"
topics: ["models","multimodal","products"]
tags: ["Google","Nano Banana","图像编辑","透明背景"]
openness: "hosted"
availability: "released"
related: ["knowledge-generative-media","2026-11-04-openai-images-2-6"]
draft: false
---

## 具体改动

- 模型可把原图拆成可分别处理的背景、对象和文字，并补全拆出对象后露出的区域。编辑时可指定具体对象和十六进制色值。
- 支持直接生成透明背景。Google 公告列出 Gemini、Google Flow、AI Studio 与 Gemini API 等入口，API 和 Flow 还可请求带可编辑文字的 SVG 输出。

## 如何验证

用一张自有海报依次替换标题、调整其中一个对象的颜色并导出透明素材。比较未编辑区域、文字位置及透明边缘，随后将素材叠在深浅两种背景上检查边缘。
