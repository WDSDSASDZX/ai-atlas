---
title: "自然语言处理与 Transformer：词元、嵌入与注意力"
description: "理解文本如何进入模型，并区分编码器、解码器和编码器—解码器的典型用途。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://huggingface.co/learn/llm-course/chapter1/1"
source: "Hugging Face LLM Course"
tags: ["自然语言处理", "Transformer", "嵌入"]
---

## 从文本到模型输出

分词器把文本拆成词元并转换成整数 ID。模型将这些 ID 映射为向量，并利用位置信息和注意力机制结合上下文。自回归解码器在生成时基于已有词元预测下一个词元，然后继续重复这一过程。

编码器常用于分类和抽取，也可作为文本嵌入模型的基础。解码器常用于文本生成。编码器—解码器常用于翻译等输入到输出的任务。选模型时先确定输入、输出和评估方法。

## 动手练习

用两种分词器处理同一组中英文短句，加入人名、空格和代码，记录词元数与切分差异。再选一个编码器模型做短文本分类，观察含否定和歧义的样本，记录容易误判的表达。

- [Transformers 项目档案与版本记录](../transformers/)
- [检索、重排与 RAG](../knowledge-retrieval/)
