---
title: "腾讯微信视觉团队发布 WeMM-Embedding-Omni"
description: "五档开放权重把文本、图像、文档、音频和视频映射到同一个向量空间。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-08"
link: "https://github.com/Tencent/WeMM-Embedding"
source: "腾讯官方项目仓库"
topics: ["models","multimodal","rag"]
tags: ["腾讯","Embedding","跨模态检索","音视频"]
openness: "weights"
availability: "released"
related: ["knowledge-retrieval","rag-pipeline-evaluation"]
draft: false
---

## 模型与部署

- 官方列出 0.9B、3B、5B、9B 和 35B-A3B 五个档位。模型可同时编码视频帧和原始音轨，也接受多种模态交错输入。
- 0.9B 的完整向量为 1024 维，9B 为 4096 维。向量维数和权重大小分别影响索引和编码开销。权重采用 Apache 2.0 许可。[官方模型卡](https://huggingface.co/tencent/WeMM-Embedding-Omni-35B-A3B)

## 如何验证

用同一批图文、音频和视频样本测试跨模态检索。对依赖音轨的查询分别评估原片和静音版本，记录 Recall@K、编码吞吐和索引体积。
