---
title: "语音 AI：识别、合成与流式交互"
description: "理解 ASR、TTS 和语音活动检测在一条语音链路中分别解决什么问题。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://huggingface.co/learn/audio-course/chapter1/introduction"
source: "Hugging Face Audio Course"
tags: ["语音", "ASR", "TTS", "多模态"]
---

## 一条语音链路的组成

语音活动检测（VAD）判断何时有语音，自动语音识别（ASR）把声音转写成文本，语音合成（TTS）把文本变成声音。流式系统还要决定什么时候显示临时转写、什么时候确认用户说完，以及怎么处理打断。

转写可按语种配合使用词错误率（WER）和字错误率（CER）。评估合成时可请听众检查可懂度、读音和停顿。实时场景要单独测首个有效输出延迟、最终转写延迟和断句错误。

## 动手练习

录几段自己有权使用的短音频，为同一句话制作安静版和有背景噪声版。固定转写设置，比较错误率和首段延迟，记录数字、人名、停顿等容易出错的位置。

- [whisper.cpp 项目档案与版本记录](../whisper-cpp/)
