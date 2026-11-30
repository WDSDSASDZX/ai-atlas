---
title: "计算机视觉：分类、检测、分割与 OCR"
description: "按输出形式选择视觉任务，并用适合该任务的指标发现问题。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html"
source: "PyTorch TorchVision 教程"
tags: ["计算机视觉", "目标检测", "分割", "OCR"]
---

## 先明确输出粒度

- **分类**给整张图分配类别，常按类别查看召回率和混淆情况。
- **检测**返回目标类别和位置框，可用 mAP 汇总检测表现。比较结果时要注明采用的 IoU 阈值或阈值范围。
- **分割**预测像素区域，常用 IoU 衡量预测区域和标注区域的重合。
- **光学字符识别（OCR）**从图片中读取文字。文档解析进一步提取阅读顺序、表格结构和版面边界。

训练和验证应按拍摄场景、视频或文档来源切分，避免相邻画面或同模板页面同时出现在两边。

## 动手练习

用一个小检测数据集，在清晰、遮挡和暗光三组样本上分别查看漏检。打开典型失败图，区分目标完全漏掉、类别错误和框偏移，再决定需要补哪种样本。

- [Nemotron 文档解析与合成训练数据](../2026-11-26-nemotron-parse-training-data/)
