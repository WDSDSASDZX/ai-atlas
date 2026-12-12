---
title: "Cohere 开放 Transcribe 2 与 Nano 语音识别权重"
description: "两款语音识别模型支持 14 种语言和词级时间戳，Nano 面向资源受限或高吞吐场景。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-07"
link: "https://cohere.com/blog/transcribe-2"
source: "Cohere 官方公告"
topics: ["models","multimodal","deployment"]
tags: ["Cohere","ASR","语音识别","词级时间戳"]
openness: "weights"
availability: "released"
related: ["knowledge-speech","whisper-cpp"]
draft: false
---

## 具体改动

- Transcribe 2 和 Transcribe 2 Nano 都能返回词的起止时间。完整版为 2B 参数，Nano 的规模约为初代 Cohere Transcribe 的四分之一。
- Cohere 的七套公开英语数据评测中，完整版词错误率为 4.39%，比初代低 1.87 个百分点。[Transcribe 2 模型卡](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)

## 如何验证

用目标场景的短录音和长录音对比两档模型。分别统计各语种的错误率、词级时间戳偏差和处理速度，并单独保留口音、背景噪声及语言切换样本。
