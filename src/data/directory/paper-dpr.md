---
title: "DPR：用双编码器做稠密段落检索"
description: "Karpukhin 等，2020。从正负样本和内积打分理解语义召回。"
category: paper
recordedAt: "2026-12-12"
link: https://arxiv.org/abs/2004.04906
source: arXiv · 2004.04906
tags: [rag, vector-search]
related: [src/data/directory/knowledge-retrieval.md, src/data/directory/faiss.md, src/data/directory/qdrant.md]
---

## 为什么能预先建立索引

问题与段落由两个编码器分别表示，相关性通过两个向量的内积计算。因此文档向量可以提前算好，查询时只需编码问题并检索近邻。更换段落编码器后，应重建相应索引。

## 读训练样本构造部分

在一批问答中，其他问题的正段落也可以充当当前问题的负样本。阅读时特别留意困难负例的来源。自己整理训练集时检查同义问题，避免把同样正确的证据误作负例。

用包含专有名词和同义改写的两组查询分别评估，再决定是否加入关键词召回。
