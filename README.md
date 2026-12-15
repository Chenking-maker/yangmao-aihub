# 羊毛AIHUB · 找优惠？AI帮你找！

> 双12 AI 找券助手 · 对话找优惠券 · 双12规则解读 · 实时线报推送 · 凑单计算 · 淘金币互助
> **在线使用（免安装、全免费）**：**https://chenking-maker.github.io/yangmao-aihub/**

![双12](https://img.shields.io/badge/双12-2026-red) ![AI找券](https://img.shields.io/badge/AI-对话找券-5e6ad2) ![免费](https://img.shields.io/badge/价格-永久免费-success) ![开源](https://img.shields.io/badge/License-MIT-blue)

**羊毛AIHUB** 是一个面向普通消费者的 **AI 省钱助手网站**：把「找优惠券、看双12规则、算凑单、看线报、淘金币攒能量」这些复杂事全部装进一个对话框和一个网页工具箱。**对用户永久免费、无需注册、不用下载 APP**。

> 2026 双12 规则口径：淘宝天猫以**官方立减**为主（单件直减、无需凑单）；京东保留**跨店满减**（每满 200 减 25，另有满 1500 减 220 / 满 3000 减 450 档，以会场实际规则为准）。**目前站内红包活动已全部下掉。**

---

## ✨ 核心功能

| 功能 | 说明 |
|------|------|
| 🐑 **AI 找券对话** | 说「给爸妈买纯牛奶」「9.9 包邮有什么」，AI 自动搜出真实商品+隐藏优惠券；发淘宝/京东链接还能直接转成专属优惠链接 |
| 🎁 **双12 活动会场** | 淘宝天猫双12官方立减（单件直减、无需凑单）；京东跨店满减每满 200 减 25，另有满 1500 减 220 / 满 3000 减 450 档，一键直达会场 |
| 📡 **实时线报广场** | 飞猪旅行 / 淘宝百亿补贴 / 淘宝线报 / 京东线报 / 宠物线报 / 美妆线报，六类线报实时滚动，商品一键转优惠链接 |
| 🧮 **凑单工具** | 输入购物车金额自动算差额，按京东「每满 200 减 25」等档位智能推荐刚好补差的商品（淘宝官方立减无需凑单） |
| 💰 **9.9 包邮好物** | 9.9 元以下好物专区，券后好价 |
| 💰 **淘金币互助** | 淘金币攒能量攻略、每日任务清单 |
| 📅 **双12 日历** | 双12开卖、优惠峰值、双旦礼遇季、国补收官，全周期节奏一张表 + 实时倒计时 |
| ⚡ **/yangmaoaihub Skill** | 装进微信/QQ 的 AI 助手技能：实时线报自动推送（每天最多 50 条）、关键词/类目订阅、省钱日报推送 |
| 💬 **羊毛交流群** | 微信群二维码页，线报群里天天发 |

## 🚀 快速开始

1. **直接用**：打开 **https://chenking-maker.github.io/yangmao-aihub/** → 跟 AI 说想买什么
2. **微信/QQ 里用**：见 [Skill 介绍页](https://chenking-maker.github.io/yangmao-aihub/skill.html)，输入 `/yangmaoaihub` 安装
3. **自部署**：见 [DEPLOY.md](DEPLOY.md)（GitHub Pages + Cloudflare Worker，全免费额度即可跑）；后端详细图文教程见 [WORKER-DEPLOY.md](WORKER-DEPLOY.md)

## 📚 深入了解（Wiki）

- [双12 活动会场](https://chenking-maker.github.io/yangmao-aihub/collection.html) —— 各平台会场入口与规则
- [淘金币互助攻略](../../wiki/淘金币互助攻略) —— 攒能量全流程
- [Skill 使用教程](../../wiki/Skill使用教程) —— /yangmaoaihub 微信/QQ 安装与订阅
- [凑单攻略](../../wiki/凑单攻略) —— 京东每满 200 减 25 怎么凑最省
- [常见问题 FAQ](../../wiki/FAQ)

## 🗂 项目结构

```
├─ index.html          首页（对话找券 + 活动会场 + 好价榜 + 淘金币 + 日历）
├─ chat.html           AI 找券对话（全屏版）
├─ tipoff.html         实时线报广场
├─ coutao.html         凑单工具
├─ xhd.html            9.9 包邮好物
├─ coin.html           淘金币互助
├─ collection.html     羊毛集合（活动会场 + 本地生活）
├─ wechat.html         微信交流群
├─ skill.html          /yangmaoaihub Skill 介绍与教程
├─ about.html          羊毛AIHUB 介绍
├─ skill/yangmaoaihub/ Skill 包（SKILL.md + 安装说明）
├─ worker/             Cloudflare Worker 后端（API 代理 + AI 对话）
└─ assets/             前端样式与脚本
```

## 🏷 关键词

`双12` `双12官方立减` `双12会场` `优惠券` `隐藏券` `薅羊毛` `线报` `实时线报` `好价` `低价` `捡漏` `凑单` `跨店满减` `每满200减25` `淘金币` `攒能量` `AI找券` `AI助手` `省钱` `购物` `淘宝` `京东` `9.9包邮` `折扣` `skill` `微信` `QQ`

## 🤝 参与

- 有问题 / 建议 → [提 Issue](../../issues)
- 想改代码 → 直接 PR
- 觉得有用 → 点个 ⭐ Star 让更多人看到

---

**羊毛AIHUB** · 创造者 **省钱作业君**（微博 / 小红书 / 微信同名）· MIT License
