---
title: "ComfyUI v0.48.0 加入 NVIDIA 和 AMD 的 Spark Attention"
description: "通过 Model Sparse Attention 节点使用 Spark Attention，并加入 Ideogram 4.6 与 Direct3D-V3。"
category: "news"
recordedAt: "2026-12-12"
verifiedAt: "2026-12-12"
eventDate: "2026-12-10"
projectId: "comfyui"
version: "v0.48.0"
link: "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.48.0"
source: "GitHub Releases"
topics: ["multimodal","deployment"]
tags: ["release","ComfyUI","稀疏注意力","图像生成"]
availability: "released"
related: ["comfyui-v0470","knowledge-generative-media"]
draft: false
---

## 具体改动

- NVIDIA 和 AMD 后端都可通过 `Model Sparse Attention` 节点接入 Spark Attention。
- 发布说明列出 Ideogram 4.6、Direct3D-V3 和 Fast PAN2，并更新了前端节点图交互。

## 影响与验证

在目标 GPU 上固定模型、输入、采样参数与种子，记录加入稀疏注意力节点前后的显存峰值和完成时间。用一张已有节点图检查载入、连线及生成结果。
