---
title: "RAG 原论文：让生成模型查阅外部文档"
description: "Lewis 等，2020。理解参数记忆、外部索引和生成概率怎样组合。"
category: paper
recordedAt: "2026-12-12"
link: https://arxiv.org/abs/2005.11401
source: arXiv · 2005.11401
tags: [rag, research]
related: [src/data/directory/knowledge-retrieval.md, src/data/directory/paper-dpr.md, src/data/directory/ragflow.md]
---

## 带着问题读第 2 节

把问题编码成向量，从文档索引取回若干段落。对每段材料，生成器都能给出一个答案的概率。论文用检索分数为不同材料提供权重，把选择哪段材料当成一个隐变量。

RAG-Sequence 在整条输出序列的层面混合不同文档的结果，RAG-Token 则在每一步生成时混合。试着画出两份文档、两个输出词元的计算顺序，观察求和与连乘的位置。

## 复现前先区分

常见工程实现会把几段材料拼进同一个提示词。这样可以验证证据能否帮助回答，但没有复现论文里的概率混合和联合训练。写实验报告时应注明采用了哪种形式。
