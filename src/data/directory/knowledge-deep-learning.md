---
title: "深度学习入门：用 PyTorch 理解一次训练"
description: "掌握张量、前向计算、损失、自动求导和优化器组成的训练循环。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://docs.pytorch.org/tutorials/beginner/basics/intro.html"
source: "PyTorch 官方教程"
tags: ["深度学习", "训练", "PyTorch"]
---

## 一批数据怎样变成一次参数更新

数据加载器把样本组成批次。模型在前向计算中产生预测，损失函数量化预测和标签的偏差。反向传播计算损失对参数的梯度，优化器根据梯度和学习率更新参数。

PyTorch 用自动求导记录计算过程。常规训练循环中，每个批次先清除上一次的梯度，再执行前向计算、反传和更新。验证时切换到评估模式并关闭梯度记录，使 Dropout 等层采用评估行为。

## 动手练习

用官方教程的 Fashion-MNIST 数据训练一个小网络。先让模型拟合一个很小的批次，检查数据形状、标签和损失函数是否匹配。再恢复完整训练集，画出训练与验证损失，比较不同学习率对收敛的影响。

- [数据切分与模型评估](../knowledge-model-evaluation/)
- [大模型训练与微调](../knowledge-llm-training/)
