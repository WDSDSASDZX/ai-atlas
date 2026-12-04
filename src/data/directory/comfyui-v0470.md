---
title: "ComfyUI v0.47.0 扩展视频节点并修复 Apple MPS 问题"
description: "新增 Kling 4.0 的 4K 和 HDR 输出选项，修复 Apple MPS 上的 Wan 2.2 VAE 与 Video Deflicker。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "comfyui"
version: "v0.47.0"
eventDate: "2026-12-02"
link: "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.47.0"
source: "GitHub Releases"
topics: ["multimodal", "products"]
tags: ["release", "视频生成", "Apple MPS", "workflow"]
availability: "released"
draft: false
---

## 具体改动

- Kling 4.0 合作伙伴节点新增 4K 分辨率和 HDR 输出。Ideogram 文生图、编辑及精确编辑节点加入 4.6 模型。
- 修复 Apple MPS 上 Wan 2.2 VAE 切片崩溃和 Video Deflicker 的变形问题。渲染 UltraTex 序列时减少 Flux 激活占用的内存。
- `File3DToSplat` 支持 SPZ v4。

## 影响与验证

Apple Silicon 用户可用同一份已保存工作流核对视频帧数、分辨率和是否稳定完成。合作伙伴节点的输出选项可用单独工作流确认，用旧工作流验证节点升级后的参数兼容性。
