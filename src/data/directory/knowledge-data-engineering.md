---
title: "AI 数据工程与治理"
description: "把采集、标注、去重、质量验证和版本管理串成可复现的数据流程。"
category: "knowledge"
recordedAt: "2026-11-27"
link: "https://arxiv.org/abs/1803.09010"
source: "Datasheets for Datasets"
tags: ["数据工程", "数据质量", "数据治理", "标注", "MLOps"]
---

## 把质量检查放进数据流程

1. **采集与登记**。记录数据来源、采集时间、覆盖范围、使用授权和已知缺口。训练、内部评估、公开再分发可能有不同的使用条件。
2. **清洗与去重**。检查字段类型、缺失值和范围。用规范化文本的哈希找完全重复，再用相似度筛出近重复候选供复核。把来自同一原始样本的记录归到同一组，再切分训练集和测试集。
3. **标注与抽检**。写清标签定义和边界案例。抽取部分样本由两人独立标注，复核分歧，并把裁决依据补进标注指南。
4. **发布与追溯**。记录原始数据版本、处理脚本版本、标注规范、切分清单和最终产物的校验值。用数据集说明书记录来源、用途、限制与维护方式。

## 动手练习

选一个允许用于练习的公开文本数据集，记录来源和使用条件。统计样本数量、缺失率、重复比例和类别分布。选择一种明确的去重规则，生成新版本，再对比前后各类别的保留比例及训练集与测试集的重复项。最后写一份简短数据集说明书，使另一位读者能复现相同的切分。

## 延伸阅读

- [TensorFlow Data Validation 入门](https://www.tensorflow.org/tfx/data_validation/get_started)
- [DVC 的数据和模型版本管理](https://doc.dvc.org/example-scenarios/versioning-data-and-models)
- [数据切分与模型评估](../knowledge-model-evaluation/)
- [AI 系统监控与风险管理](../knowledge-ai-reliability/)
