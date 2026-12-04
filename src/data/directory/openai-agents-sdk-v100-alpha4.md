---
title: "OpenAI Agents SDK 1.0 Alpha 4 调整指令优先级和运行入口"
description: "显式传入的自定义指令默认替换 Codex 基础提示词，最终输出返回前增加 JSON Schema 校验。"
category: "news"
recordedAt: "2026-12-04"
verifiedAt: "2026-12-04"
projectId: "openai-agents-sdk"
version: "v1.0.0-alpha.4"
eventDate: "2026-12-04"
link: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4"
source: "GitHub Releases"
topics: ["coding", "governance"]
tags: ["prerelease", "agent", "Python", "迁移"]
availability: "preview"
draft: false
---

## 预览版变化

- 显式传入自定义指令时，默认替换 Codex 基础提示词。省略自定义指令则使用原有默认提示词。需要保留 Alpha 3 的追加行为可指定 `instructions_mode="codex"`。
- 最终答案返回前按 JSON Schema 校验。Codex 运行入口改为 `agent.run()`，实时任务入口改为 `agent.start()`。

## 影响与验证

官方建议在独立虚拟环境测试 Alpha，因为它与 0.x 使用同一个包名。升级试验可覆盖默认指令、自定义指令和不符合 Schema 的输出。共享同一个 SQLite 会话库的工作进程需要一起升级。
