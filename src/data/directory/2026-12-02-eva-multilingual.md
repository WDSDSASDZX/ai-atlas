---
title: "EVA-Bench 扩展到九种语言的语音 Agent 评测"
description: "ServiceNow AI 将 213 个企业场景本地化，用相同业务任务比较语音系统的跨语言表现。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
eventDate: "2026-12-02"
link: "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual"
source: "ServiceNow AI 官方发布"
topics: ["research", "multimodal"]
tags: ["EVA-Bench", "语音", "多语言", "评测"]
availability: "released"
related: ["knowledge-model-evaluation", "knowledge-speech", "2026-12-02-gemini-4-live"]
draft: false
---

## 评测范围

EVA-Multilingual 将 213 个企业场景扩展到英语、法语、西班牙语、德语、印地语、意大利语、荷兰语、日语和韩语。各语言保留原有业务任务，替换来电姓名、号码和开场请求等语言相关内容。

团队评测了六套语音 Agent 系统。在这组试验中，六套系统的日语和韩语准确性均较英语显著下降。英语每个场景运行三次，其他语言每个场景运行一次，来电者由合成语音模拟。

## 如何借鉴

按目标语言分别记录任务完成、关键信息确认和轮次衔接。评测目前缺少普通话场景，中文应用可单独加入姓名、数字、中英混读和真实录音，并由母语使用者复核结果。
