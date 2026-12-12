---
title: "用 BERT 重排候选段落"
description: "Nogueira 与 Cho，2019。把问题和候选段落放在一起评分，理解重排的收益边界。"
category: paper
recordedAt: "2026-12-12"
link: https://arxiv.org/abs/1901.04085
source: arXiv · 1901.04085
tags: [rag, 重排]
related: [src/data/directory/knowledge-retrieval.md, src/data/directory/sentence-transformers.md, src/data/directory/paper-dpr.md]
---

## 两阶段检索

先用检索器筛出候选，再将每个问题与一个段落拼成输入，由 BERT 判断段落相关性。这样能在编码时看到双方的词元，代价是每个候选都需要一次配对评分。

## 如何定位瓶颈

先看正确证据是否出现在候选中。如果缺失，改进召回。如果已召回却排名靠后，再考虑重排。将候选数从 10 提到 50 时，同时记录首个相关结果的倒数排名和请求耗时。
