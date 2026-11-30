---
title: "时间序列：预测、滚动回测与异常检测"
description: "理解趋势与季节性，用只依赖历史数据的回测方式评估预测和告警。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://otexts.com/fpp3/toolbox.html"
source: "Forecasting: Principles and Practice"
tags: ["时间序列", "预测", "异常检测", "模型评估"]
---

## 预测和告警要回答不同问题

预测关心未来的数值与不确定性。先用最近一个观测或上周同一时点的值做基线，再比较指数平滑、ARIMA 或带滞后特征的回归模型。回测应在多个历史时点只用当时已有的数据训练，并按实际业务所需的预测跨度计算误差。

异常检测关心当前观测是否偏离常态。可对预测残差或滑动窗口偏差设阈值，再看误报数、已知异常的检出率和告警延迟。节假日和缺测都可能造成假警报。

## 动手练习

选一条有周周期的公开序列，滚动预测未来 7 天，比较季节性基线与一个训练模型的平均绝对误差。再在测试序列中加入几段人工异常，比较两种阈值各自的漏报和误报。

- [scikit-learn 异常检测指南](https://scikit-learn.org/stable/modules/outlier_detection.html)
