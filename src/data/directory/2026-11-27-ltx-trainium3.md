---
title: "Hugging Face 公布 LTX-2.5 在 Trainium3 上的视频生成实测"
description: "工程案例展示如何结合张量并行、序列并行与主机优化，在 32 个 NeuronCore 上运行带声音的视频生成。"
category: "news"
eventDate: "2026-11-27"
recordedAt: "2026-11-27"
link: "https://huggingface.co/blog/video-trainium3"
source: "Hugging Face"
tags: ["video", "diffusers", "inference", "benchmark"]
draft: false
---

## 实测内容

- 作者将模型权重分到 4 个张量并行分片，并把视频序列拆成 8 段，合计使用 32 个 NeuronCore。主机侧减少了重复的提示编码，视频解码则按帧分配给设备。
- 在模型已经加载的条件下，优化后的配置用 22–23 秒生成一段 2,048 × 1,024、长 10 秒的带声音视频。文章公开了镜头编排代码，包含通过相邻镜头的关键帧维持画面连续性的示例。

## 如何对照

复测时固定分辨率、片长、推理步数和是否生成音频。分别记录冷启动耗时、预热后的端到端时间及设备计算时间，并注明使用的 NeuronCore 数量。
