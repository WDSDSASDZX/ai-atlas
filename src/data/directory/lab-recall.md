---
title: "动手算一次 Recall@K"
description: "在浏览器里改变候选数量，对比召回率和准确率，观察遗漏证据的代价。"
category: lab
recordedAt: "2026-12-12"
tags: [rag, 模型评估]
related: [src/data/directory/knowledge-retrieval.md, src/data/directory/paper-rerank.md, src/data/directory/lab-rag.md]
---

## 练习目标

问题是「新员工如何申请借书证，额度是多少？」。标注的两条必要证据分别是办理流程与借阅上限。下方使用手写的模拟排名，拖动滑块，观察前 K 条中找回了多少必要证据。

Recall@K 等于找回的相关段落数除以所有相关段落数。Precision@K 等于找回的相关段落数除以 K。

试着找出刚好覆盖两条证据的最小 K，再把借阅上限移到第二名，观察相同 K 下的变化。实际应用还要验证回答是否正确使用这两条证据。
