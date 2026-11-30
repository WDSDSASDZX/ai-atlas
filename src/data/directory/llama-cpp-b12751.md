---
title: "llama.cpp b12751 预发布构建支持 BPE 的 Metaspace 前缀设置"
description: "BPE 分词器可读取 GGUF 的 Metaspace 前缀策略，并保留旧版 mmBERT 模型的默认行为。"
category: "news"
projectId: "llama-cpp"
version: "b12751"
eventDate: "2026-11-26"
recordedAt: "2026-11-26"
link: "https://github.com/ggml-org/llama.cpp/releases/tag/b12751"
source: "GitHub 预发布构建"
tags: ["release", "local", "inference", "open-source"]
draft: false
---

## 具体改动

- BPE 分词器支持 GGUF 中的 `tokenizer.ggml.metaspace.prepend_scheme = "always"`，将原本针对 mmBERT 的前缀处理应用到采用同一策略的其他词表。
- 旧版 mmBERT GGUF 缺少前缀策略字段时仍默认使用 `always`。新文件中的显式设置优先。

## 影响与验证

固定 GGUF 和输入文本，用含前导空格及连续空格的短样本，对照原始分词器和 llama.cpp 的 token 序列。保留一份没有该元数据的旧 mmBERT GGUF，确认升级后其分词行为一致。
