---
title: "Gemini Interactions API 预览会话内更新系统指令和工具"
description: "v1beta 可在多轮会话中追加 system_input 步骤，更新指令和函数工具并保留已有提示词缓存。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
eventDate: "2026-12-03"
link: "https://aistudio.google.com/docs/changelog#12-03-2026"
source: "Gemini API 发布记录"
topics: ["coding", "deployment"]
tags: ["Gemini", "Interactions API", "工具调用", "提示词缓存"]
availability: "preview"
openness: "hosted"
related: ["2026-12-02-gemini-4-live"]
draft: false
---

## 接口变化

Google 为 Interactions API 的 `v1beta` 增加 `system_input`。应用可在会话中更新系统指令，使用 `added_tools` 或 `removed_tools` 增删函数工具。按官方文档，这类更新可复用当前会话的提示词缓存。公开预览列出 Gemini 4 Carbon、Neon 和 Hydrogen。[会话内指令文档](https://aistudio.google.com/docs/mid-conversation-instructions)

## 如何验证

用同一段多轮上下文先完成一次工具调用，再切换允许使用的工具。分开检查模型是否采用新指令、是否选择当前可用的工具，以及重复轮次的缓存命中情况。工具执行端仍需按自己的授权规则校验每次调用。
