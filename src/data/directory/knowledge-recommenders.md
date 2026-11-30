---
title: "推荐系统：从候选生成到重排"
description: "了解基于内容的推荐、协同过滤、冷启动和离线评估各自适合什么场景。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://developers.google.com/machine-learning/recommendation/overview"
source: "Google 推荐系统课程"
tags: ["推荐系统", "排序", "模型评估"]
---

## 把推荐拆成三个阶段

候选生成从大量物品中找出一个小集合，排序预测用户对每个候选的兴趣，重排可以加入多样性、时效与去重等要求。基于内容的方法依赖物品属性，协同过滤依赖用户与物品之间的历史交互。

新用户和新物品缺少交互记录，可先用热门榜或内容特征处理冷启动。离线指标例如 Recall@K 和 NDCG@K 能测历史相关性。真实使用还要观察覆盖率、用户反馈，以及曝光位置对点击数据的影响。

## 动手练习

在公开评分数据集上，每位用户最后一段时间的交互用作测试。用相同候选规则比较热门榜和简单协同过滤，分别报告活跃用户及历史行为很少的用户的 Recall@10。

- [推荐改版的随机实验设计](../knowledge-statistics-causality/)
