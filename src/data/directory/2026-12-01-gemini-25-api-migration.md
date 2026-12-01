---
title: "Gemini 2.5 Pro 和 Flash 的 API 请求切换到替代模型"
description: "Google 自 12 月 1 日起将两个旧模型 ID 的请求分别转到 Gemini 3.8 Flash 和 3.5 Flash-Lite。"
category: "news"
recordedAt: "2026-12-01"
verifiedAt: "2026-12-01"
eventDate: "2026-12-01"
link: "https://aistudio.google.com/docs/deprecations#gemini-2.5-pro-models"
source: "Google AI Studio 停用说明"
topics: ["models", "deployment"]
tags: ["Gemini", "API", "迁移"]
draft: false
---

## 路由变化

| 原模型 ID | 12 月 1 日起的目标模型 |
| --- | --- |
| `gemini-2.5-pro` | `gemini-3.8-flash` |
| `gemini-2.5-flash` | `gemini-3.5-flash-lite` |

Google 文档列明，仍使用上述旧 ID 的 API 请求将自动切换到对应模型，并按替代模型的费率计费。按该公告，`gemini-2.5-flash-lite` 继续通过 API 提供。[Flash 系列停用说明](https://aistudio.google.com/docs/deprecations#gemini-2.5-flash-models)

## 迁移时核对什么

显式更新应用配置中的模型 ID，并检查两条迁移路径的参数差异。重点回归多轮函数调用中的 `thought_signature`、从 `thinking_budget` 迁到 `thinking_level`，以及应用是否仍发送已移除的采样参数或预填模型轮次。

用现有测试输入分别验证文本、工具调用和结构化输出。将请求错误率、输出 token 数与实际用量单独记录。[3.8 Flash 迁移指南](https://aistudio.google.com/docs/whats-new-gemini-3.8#migrate-to-gemini-3-8-flash) · [3.5 Flash-Lite 迁移指南](https://aistudio.google.com/docs/whats-new-gemini-3.6#migrate-to-gemini-3-5-flash-lite)
