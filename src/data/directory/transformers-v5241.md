---
title: "Transformers v5.24.1 修复 vLLM 集成与分布式加载"
description: "补回部分远程模型代码依赖的接口，修复 PyTorch 2.9 下跨步张量的检查点读取。"
category: "news"
projectId: "transformers"
version: "v5.24.1"
eventDate: "2026-11-25"
recordedAt: "2026-11-25"
link: "https://github.com/huggingface/transformers/releases/tag/v5.24.1"
source: "GitHub Releases"
tags: ["release", "inference", "serving", "multimodal", "open-source"]
draft: false
---

## 具体改动

- 修复缓存改名后的向后兼容问题，恢复部分远程模型代码依赖的 `modeling_attn_mask_utils`，并把 `past_key_values` 重新列入 `MBartDecoderLayer.forward` 的参数签名。
- 分布式路径允许通过 `tp_plan={}` 单独启用专家并行，也修复了 PyTorch 2.9 下读取跨步张量检查点的问题。
- 模型修复覆盖 Llama 4 缺少图像输出时的前向崩溃，以及 Dory 的静态缓存。

## 影响与验证

固定模型 revision、vLLM 和 PyTorch 版本，只切换 Transformers。先验证启动与权重加载，再发送一条请求，检查首次生成和继续解码。使用专家并行的部署可额外复测多进程加载。
