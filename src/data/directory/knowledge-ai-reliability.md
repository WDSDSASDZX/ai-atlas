---
title: "AI 系统上线：监控、回归测试与风险管理"
description: "为 AI 功能建立可重复的上线评估，跟踪数据变化、质量、延迟和运行成本。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://www.nist.gov/itl/ai-risk-management-framework"
source: "NIST AI 风险管理框架"
tags: ["MLOps", "模型评估", "可观测性", "负责任 AI"]
---

## 先建立可对照的版本和指标

记录模型、数据、提示词和配置版本。用固定的留出任务做发布前回归，在实际使用中按场景检查任务失败率、延迟和成本。输入分布变化可提示需要调查，质量变化还应通过标注样本或人工审查确认。

不同群体、语言和使用方式的错误代价可能不同。为关键切片保留测试样本，并记录数据来源、适用范围和输出复核方式。收集日志时优先记录版本和指标，限制保存用户原文的范围。

## 动手练习

给一个文档问答或工具调用原型写一小组固定任务，包含正常输入、证据缺失和输入格式错误。比较两版的任务成功率、拒答或澄清是否恰当、延迟和费用。逐条复核失败案例，再决定是否扩大使用范围。

- [Inspect AI 评测框架](https://inspect.aisi.org.uk/)
- [OpenTelemetry GenAI 规范](https://github.com/open-telemetry/semantic-conventions-genai)
