---
title: "Hugging Face 将轮换 Hub、Spaces 和 Jobs 的 SSH 主机密钥"
description: "北京时间 12 月 9 日 17:00 切换主机密钥，使用 SSH 的开发机和 CI 需要核对官方指纹。"
category: "news"
recordedAt: "2026-12-08"
verifiedAt: "2026-12-08"
eventDate: "2026-12-08"
link: "https://huggingface.co/blog/ssh-post-quantum"
source: "Hugging Face 官方公告"
topics: ["governance","products"]
tags: ["Hugging Face","SSH","后量子密码","CI"]
availability: "announced"
related: ["hugging-face-blog"]
draft: false
---

## 哪些连接受影响

- 切换安排在 12 月 9 日 09:00 UTC，对应北京时间 17:00。涉及 Git SSH 的 `hf.co`、Spaces 的 `ssh.hf.space` 和 Jobs 的 `ssh.hf.jobs`。通过 HTTPS 和访问令牌的流程可继续使用原有连接配置。
- 新主机密钥集合加入混合后量子主机密钥。切换后服务器会拒绝 RSA 的 SHA-1 签名，支持 RSA SHA-2 签名的客户端仍可使用现有 RSA 密钥。

## 如何准备

检查开发机和 CI 里是否为这三个域名固定了主机密钥。按公告核对完整指纹，在切换前加入新密钥，切换完成后移除旧条目。保持严格主机密钥检查，并用只读的仓库访问任务验证 CI。
