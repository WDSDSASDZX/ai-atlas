---
title: "Gemini 4 Live 发布实时语音与同声翻译模型"
description: "Gemini 4 Live 在同一端点提供低延迟对话和分级推理，Live Translate 覆盖 70 多种语言。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
eventDate: "2026-12-02"
link: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
source: "Google 官方博客"
topics: ["models", "multimodal"]
tags: ["Gemini", "语音", "同声翻译", "Live API"]
availability: "preview"
openness: "hosted"
access: "在 Google AI Studio 和 Gemini Live API 逐步开放，Live 的开发者入口按公告为预览。"
related: ["knowledge-speech", "2026-12-02-eva-multilingual"]
draft: false
---

## 两个端点承担什么任务

- `gemini-4-live` 用于实时对话。快速对话和多步推理共用一个端点，客户端可用 `thinking_level` 调整推理深度。Google 报告首段音频延迟为 0.39 秒，耗时不到上一代的三分之一。
- `gemini-4-live-translate` 用于实时语音翻译，覆盖 70 多种语言。Google 报告起译延迟低于两秒，并改进了外放时的回声处理。[Gemini API 发布记录](https://aistudio.google.com/docs/changelog#12-02-2026)

## 接入时核对什么

用同一组带停顿、打断和工具调用的录音回归对话端点，分别记录首音延迟和任务完成时间。翻译单独测试术语、专名和数字，并检查扬声器外放时是否把播放内容识别为新的输入。[Live 翻译指南](https://aistudio.google.com/docs/live-api/live-translate)
