---
title: "强化学习入门：观察、动作、奖励和策略"
description: "理解智能体如何从环境反馈学习，并用不同随机种子的仿真实验比较策略。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://gymnasium.farama.org/introduction/basic_usage/"
source: "Gymnasium 官方文档"
tags: ["强化学习", "决策", "仿真"]
---

## 强化学习怎样定义任务

智能体读取观察、选择动作，再收到新观察和奖励。策略决定如何选动作，训练目标通常是提高长期累计回报。探索让智能体尝试未知动作，利用则偏向已经表现较好的动作。

奖励把目标转成反馈，设计不当时策略可能找到高分但偏离实际任务的行为。评估时除了回报，也要记录任务成功率、失败类型以及不同随机种子的波动。

## 动手练习

在 Gymnasium 的 FrozenLake 环境中先评估随机策略，再训练一个表格 Q-learning 智能体。用未参与训练的随机种子比较成功率，观察改变地图滑动设定或训练步数后结果怎样变化。

- [机器人感知、控制与模仿学习](../knowledge-robotics/)
- [搜索、规划与知识表示](../knowledge-search-planning/)
