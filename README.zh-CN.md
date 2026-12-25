# 2026.12 国内外 49 款大模型 API 真实价格、缓存折扣与本地显存 (VRAM) 基准库

[**English**](./README.md) | [**简体中文**](./README.zh-CN.md) | [**在线 49 款性价比天梯榜**](https://aitoolcn.com/leaderboard?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | [**本地部署显存计算器**](https://aitoolcn.com/calculators/local-llm-vram?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | [**API 真实月账单计算器**](https://aitoolcn.com/calculators/api-cost?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)

本仓库开源整理了截至 **2026 年 12 月**主流 **49 款国内外闭源旗舰与开放权重模型**的核验数据（JSON + CSV，`CC-BY-4.0` 协议），完整覆盖 **Prompt 缓存读取折扣价、单次超 272K 上下文翻倍加价陷阱、国内免代理直连状态**，以及 `Qwen4-35B-A3B`、`Qwen4-Coder-32B`、`Qwen4-72B`、`DeepSeek V4.1`、`GLM-Z1-32B`、`Gemma 4`、`Llama 4` 的 **Q4 / Q8 / BF16 本地显存占用**。

## 在线交互式算账工具（免登录即开即用）

- **[大模型 API 真实月账单 & 80/20 混用省钱计算器](https://aitoolcn.com/calculators/api-cost?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)**：支持人民币/美元切换、缓存命中率调节与 `>272K` 超长附加费预警。
- **[开源大模型本地显存 (VRAM) & Mac/显卡匹配计算器](https://aitoolcn.com/calculators/local-llm-vram?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)**：一键测试 RTX 4060Ti / 4090 / 5090 或 Mac M4 统一内存在不同上下文长度下的真实显存需求与预估 `tok/s`。
- **[2026 年底国内外大模型性价比实时天梯榜](https://aitoolcn.com/leaderboard?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)**：支持按编程、中文、推理与最低单价重排，并提供 `<iframe>` 代码免费嵌入你的技术博客。
- **[主流海外 AI 工具免费与国内直连平替库](https://aitoolcn.com/alternatives?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)**：ChatGPT、Claude、Cursor、Claude Code、Midjourney 实测替代方案。

## 开源模型本地显存速查表（Q4_K_M / Q8 / BF16）

| 模型 | 架构 (总参/激活) | 开源协议 | 上下文 | Q4 权重显存 | Q8 权重显存 | BF16 原精 | 32K 上下文推荐最低硬件 |
|---|---|---|---:|---:|---:|---:|---|
| [**DeepSeek V4.1**](https://aitoolcn.com/models/deepseek-v4-1?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (685B/37B) | `MIT` | 1M | **385 GB** | 720 GB | 1380 GB | 多机多卡 H100/H800 集群 |
| [**DeepSeek V4.1 Flash**](https://aitoolcn.com/models/deepseek-v4-1-flash?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (552B/16B) | `MIT` | 1M | **310 GB** | 580 GB | 1120 GB | 多机多卡 H100/H800 集群 |
| [**Qwen4-72B**](https://aitoolcn.com/models/qwen4-72b?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (72B) | `Apache-2.0` | 1M | **43 GB** | 78 GB | 148 GB | 双卡 3090/4090 (48G) / 64G Mac |
| [**腾讯混元 Hy4.1 Flash**](https://aitoolcn.com/models/hy4-1-flash?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (220B/12B) | `Tencent Hy License 1.0 ($50M/100M MAU MaaS)` | 1M | **157 GB** | 299 GB | 441 GB | 多机多卡 H100/H800 集群 |
| [**Qwen4-35B-A3B**](https://aitoolcn.com/models/qwen4-35b-a3b?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (35B/3B) | `Apache-2.0` | 1M | **21 GB** | 37 GB | 72 GB | 单张 RTX 3090/4090 (24G) / 32G Mac |
| [**Gemma 4 31B**](https://aitoolcn.com/models/gemma-4-31b?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (31B) | `Apache-2.0` | 256K | **19 GB** | 34 GB | 64 GB | 单张 RTX 3090/4090 (24G) / 32G Mac |
| [**Qwen4-Coder-32B**](https://aitoolcn.com/models/qwen4-coder-32b?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (32B) | `Apache-2.0` | 256K | **19.5 GB** | 35 GB | 66 GB | 单张 RTX 3090/4090 (24G) / 32G Mac |
| [**Llama 4 Maverick**](https://aitoolcn.com/models/llama-4-maverick?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (400B/17B) | `Llama 4 Community` | 1M | **215 GB** | 410 GB | 810 GB | 多机多卡 H100/H800 集群 |
| [**GLM-Z1-32B**](https://aitoolcn.com/models/glm-z1-32b?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (32B) | `MIT` | 128K | **19.5 GB** | 35 GB | 66 GB | 单张 RTX 3090/4090 (24G) / 32G Mac |
| [**DeepSeek R1**](https://aitoolcn.com/models/deepseek-r1?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (671B/37B) | `MIT` | 128K | **378 GB** | 710 GB | 1350 GB | 多机多卡 H100/H800 集群 |
| [**Llama 4 Scout**](https://aitoolcn.com/models/llama-4-scout?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (109B/17B) | `Llama 4 Community` | 10M | **62 GB** | 116 GB | 222 GB | 单张 A100/H100 80G / 96G+ Mac |
| [**Kimi K2**](https://aitoolcn.com/models/kimi-k2?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (1000B/32B) | `Modified MIT` | 200K | **540 GB** | 1020 GB | 2000 GB | 多机多卡 H100/H800 集群 |
| [**Gemma 4 9B**](https://aitoolcn.com/models/gemma-4-9b?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (9B) | `Apache-2.0` | 128K | **6 GB** | 10.5 GB | 19 GB | 8G-12G 显卡 / 16G Mac |

## 深度实测横评索引

- [DeepSeek-V4.1-Flash-1214 深度实测：昇腾 950DT 联合训练、Computer Use 与 6 大真实案例](https://aitoolcn.com/compare/deepseek-v4-1-flash-1214-review-guide-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [多模型编码路由实测：Copilot Fusion Max、Sakana Code vs Claude Code + DeepSeek/Kimi 真实账单](https://aitoolcn.com/compare/copilot-fusion-max-vs-sakana-code-vs-deepseek-kimi-coding-router-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [单卡 RTX 4090 / 5090 本地跑大模型实测总表：Qwen4-35B、Coder-32B 速度与爆显存红线](https://aitoolcn.com/compare/rtx-4090-5090-24gb-32gb-local-llm-benchmark-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [Mac M4 / M4 Max (16GB–128GB) 本地跑大模型实测总表：MLX 速度、统一内存红线与回本账](https://aitoolcn.com/compare/mac-m4-max-64gb-128gb-local-llm-benchmark-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [国产大模型哪个好？DeepSeek V4.1、MiniMax M4、Qwen4、Kimi、豆包实测](https://aitoolcn.com/compare/chinese-ai-models-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [GPT-6.2 Astra vs Claude Fable 5.2 vs Gemini 4 Carbon 三大闭源旗舰计费陷阱拆解](https://aitoolcn.com/compare/gpt-6-2-astra-vs-claude-fable-5-2-vs-gemini-4-carbon-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [Qwen4-35B-A3B 本地部署 vs 云端低价 API 回本周期实算](https://aitoolcn.com/compare/qwen4-35b-a3b-local-vs-api-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
- [中文写作 AI 哪个好？去 AI 味实测对比](https://aitoolcn.com/compare/best-ai-models-for-chinese-writing-2026?utm_source=github_zh&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
