---
title: "检索、重排与 RAG：找到证据再生成"
description: "区分关键词召回、向量检索与 CrossEncoder 重排，并分别评估检索和回答。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html"
source: "Sentence Transformers 官方指南"
tags: ["rag", "vector-search", "重排", "模型评估"]
---

## 把检索和回答拆开

关键词检索适合抓住专有名词、编号等字面线索，向量检索能找语义接近的段落。先用一种或多种方法召回候选，再用 CrossEncoder 同时读取查询和候选段落，重新评估相关性。重排候选越多，计算开销通常越大。

RAG 将选出的材料交给生成模型。检索阶段可以评估证据是否出现在前 K 条，回答阶段则检查结论是否正确、引用能否支撑具体说法，以及材料不足时模型能否说明不确定性。

## 动手练习

为一组小文档写包含准确术语、改写和无答案的查询，人工标记相关段落。对比关键词、向量和向量加重排三组的 Recall@K 与查询延迟，再用相同的生成模型比较有据回答率。

- [Qdrant 项目档案与版本记录](../qdrant/)
- [RAGFlow 项目档案与版本记录](../ragflow/)
