# China & Global LLM API Pricing, Prompt Cache & GPU VRAM Benchmarks (Dec 2026)

[**English**](./README.md) | [**简体中文**](./README.zh-CN.md) | [**Live Interactive Leaderboard**](https://aitoolcn.com/en/leaderboard?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | [**GPU & Mac VRAM Calculator**](https://aitoolcn.com/en/calculators/local-llm-vram?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | [**API Cost & 80/20 Router Calculator**](https://aitoolcn.com/en/calculators/api-cost?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)

An open, structured dataset (**JSON + CSV**, `CC-BY-4.0`) tracking **49 frontier and open-weight LLMs** across US, Chinese, and European labs—including **real prompt cache read prices**, **hidden long-context surcharges (>272K)**, and **exact local self-hosting VRAM footprints (Weights + KV Cache)** for `Qwen4-35B-A3B`, `Qwen4-72B`, `Qwen4-Coder-32B`, `DeepSeek V4.1`, `MiniMax M4`, `Kimi K3.1`, `GLM-5.4`, `Gemma 4`, `Llama 4`, `GPT-6.2`, `Claude 5.5`, and `Gemini 4`.

---

## Interactive Web Calculators (Zero Signup)

- **[Open-Weight LLM GPU & Apple Silicon VRAM Calculator](https://aitoolcn.com/en/calculators/local-llm-vram?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)** — Test RTX 4060 Ti / 4090 / 5090, Mac M4 16GB–128GB, or H100 clusters across `Q4_K_M`, `Q8/FP8`, and `BF16` with live KV cache scaling and estimated `tok/s`.
- **[LLM API Real Monthly Bill & 80/20 Hybrid Routing Calculator](https://aitoolcn.com/en/calculators/api-cost?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)** — Simulate daily calls, input/output tokens, prompt cache hit %, and OpenAI `>272K` 2× surcharges.
- **[Live 49-Model Capability vs. Price Value Leaderboard](https://aitoolcn.com/en/leaderboard?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)** — Sortable by Coding, Reasoning, Chinese Mastery, API Cost, and Value Index (embeddable via `<iframe>`).
- **[Public JSON API Endpoint](https://aitoolcn.com/api/public/models)** — Live static CORS-enabled JSON feed.

---

## Part 1: Open-Weight Self-Hosting VRAM Matrix (Q4 / Q8 / BF16)

> **Critical MoE Rule**: Mixture-of-Experts models (e.g., `Llama 4 Maverick` 400B/17B or `Qwen4-35B-A3B` 35B/3B) must load **all total parameters** into VRAM, while **active parameters** determine decode speed (`tok/s`). That is why `Qwen4-35B-A3B` (only ~21 GB Q4, 3B active) runs at 100+ tok/s on a single 24 GB GPU or 32 GB Mac!

| Model | Architecture | License | Context | Q4_K_M Weights | Q8 / FP8 Weights | BF16 / FP16 | Min Recommended Hardware (Q4 @ 32K ctx) |
|---|---|---|---:|---:|---:|---:|---|
| [**DeepSeek V4.1**](https://aitoolcn.com/en/models/deepseek-v4-1?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (685B / 37B active) | `MIT` | 1M | **385 GB** | 720 GB | 1380 GB | Multi-GPU H100/H800 Cluster |
| [**DeepSeek V4.1 Flash**](https://aitoolcn.com/en/models/deepseek-v4-1-flash?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (552B / 16B active) | `MIT` | 1M | **310 GB** | 580 GB | 1120 GB | Multi-GPU H100/H800 Cluster |
| [**Qwen4-72B**](https://aitoolcn.com/en/models/qwen4-72b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (72B) | `Apache-2.0` | 1M | **43 GB** | 78 GB | 148 GB | Dual 24GB GPU (48GB) / 64GB Mac |
| [**Tencent Hy4.1 Flash**](https://aitoolcn.com/en/models/hy4-1-flash?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (220B / 12B active) | `Tencent Hy License 1.0 ($50M/100M MAU MaaS)` | 1M | **157 GB** | 299 GB | 441 GB | Multi-GPU H100/H800 Cluster |
| [**Qwen4-35B-A3B**](https://aitoolcn.com/en/models/qwen4-35b-a3b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (35B / 3B active) | `Apache-2.0` | 1M | **21 GB** | 37 GB | 72 GB | Single RTX 3090/4090 (24GB) / 32GB Mac |
| [**Gemma 4 31B**](https://aitoolcn.com/en/models/gemma-4-31b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (31B) | `Apache-2.0` | 256K | **19 GB** | 34 GB | 64 GB | Single RTX 3090/4090 (24GB) / 32GB Mac |
| [**Qwen4-Coder-32B**](https://aitoolcn.com/en/models/qwen4-coder-32b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (32B) | `Apache-2.0` | 256K | **19.5 GB** | 35 GB | 66 GB | Single RTX 3090/4090 (24GB) / 32GB Mac |
| [**Llama 4 Maverick**](https://aitoolcn.com/en/models/llama-4-maverick?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (400B / 17B active) | `Llama 4 Community` | 1M | **215 GB** | 410 GB | 810 GB | Multi-GPU H100/H800 Cluster |
| [**GLM-Z1-32B**](https://aitoolcn.com/en/models/glm-z1-32b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (32B) | `MIT` | 128K | **19.5 GB** | 35 GB | 66 GB | Single RTX 3090/4090 (24GB) / 32GB Mac |
| [**DeepSeek R1**](https://aitoolcn.com/en/models/deepseek-r1?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (671B / 37B active) | `MIT` | 128K | **378 GB** | 710 GB | 1350 GB | Multi-GPU H100/H800 Cluster |
| [**Llama 4 Scout**](https://aitoolcn.com/en/models/llama-4-scout?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (109B / 17B active) | `Llama 4 Community` | 10M | **62 GB** | 116 GB | 222 GB | Single A100/H100 80GB / 96GB+ Mac |
| [**Kimi K2**](https://aitoolcn.com/en/models/kimi-k2?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MoE (1000B / 32B active) | `Modified MIT` | 200K | **540 GB** | 1020 GB | 2000 GB | Multi-GPU H100/H800 Cluster |
| [**Gemma 4 9B**](https://aitoolcn.com/en/models/gemma-4-9b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Dense (9B) | `Apache-2.0` | 128K | **6 GB** | 10.5 GB | 19 GB | 8GB–12GB GPU / 16GB Mac |

👉 *Calculate exact KV cache overhead up to 1M tokens on your GPU/Mac: **[Open VRAM Calculator →](https://aitoolcn.com/en/calculators/local-llm-vram?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)***

---

## Part 2: Complete 49-Model API Pricing & Benchmark Table (USD per 1M Tokens)

| Model | Vendor | Origin | Context | Input ($/1M) | Cached In ($/1M) | Output ($/1M) | Overall | Coding | Reasoning | Billing Notes |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| [**Claude Opus 5.6**](https://aitoolcn.com/en/models/claude-opus-5-6?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 1M | $4.00 | **$0.20** | $20.00 | **9.8** | 9.9 | 9.9 | Flat 1M rate (no surcharge) |
| [**GPT-6.3 Astra**](https://aitoolcn.com/en/models/gpt-6-3-astra?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | OpenAI | US | 1.05M | $8.00 | **$0.40** | $40.00 | **9.7** | 9.8 | 9.9 | > 272K input triggers 2× surcharge |
| [**Claude Fable 5.2**](https://aitoolcn.com/en/models/claude-fable-5-2?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 1M | $8.00 | **$0.40** | $40.00 | **9.7** | 9.9 | 9.8 | Flat 1M rate (no surcharge) |
| [**Claude Sonnet 5.6**](https://aitoolcn.com/en/models/claude-sonnet-5-6?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 1M | $2.00 | **$0.10** | $10.00 | **9.6** | 9.8 | 9.6 | Flat 1M rate (no surcharge) |
| [**Gemini 4 Carbon**](https://aitoolcn.com/en/models/gemini-4-carbon?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google DeepMind | US | 1M | $4.00 | **$0.20** | $20.00 | **9.6** | 9.6 | 9.7 | Flat 1M rate (no surcharge) |
| [**GPT-5.5**](https://aitoolcn.com/en/models/gpt-5-5?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | OpenAI | US | 400K | $5.00 | **$0.50** | $20.00 | **9.6** | 9.7 | 9.8 | Standard tier |
| [**GPT-6.2 Astra**](https://aitoolcn.com/en/models/gpt-6-2-astra?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | OpenAI | US | 1.05M | $8.00 | **$0.40** | $40.00 | **9.6** | 9.7 | 9.8 | > 272K input triggers 2× surcharge |
| [**Kimi K3.2 Flash**](https://aitoolcn.com/en/models/kimi-k3-2-flash?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Moonshot AI (Kimi) | CN | 1M | $0.30 | **$0.006** | $1.20 | **9.5** | 9.5 | 9.5 | Flat 1M rate (no surcharge) |
| [**DeepSeek V4.1**](https://aitoolcn.com/en/models/deepseek-v4-1?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | DeepSeek | CN | 1M | $0.55 | **$0.07** | $2.19 | **9.5** | 9.6 | 9.7 | MIT self-hostable |
| [**MiniMax M4**](https://aitoolcn.com/en/models/minimax-m4?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MiniMax | CN | 1M | $0.80 | **$0.05** | $3.10 | **9.5** | 9.6 | 9.6 | Flat 1M rate (no surcharge) |
| [**GLM-5.4**](https://aitoolcn.com/en/models/glm-5-4?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Z.ai (Zhipu) | CN | 1M | $1.20 | **$0.12** | $4.00 | **9.5** | 9.7 | 9.5 | Flat 1M rate (no surcharge) |
| [**Qwen4-Max**](https://aitoolcn.com/en/models/qwen4-max?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Alibaba / Qwen | CN | 1M | $1.50 | **$0.15** | $4.50 | **9.5** | 9.5 | 9.6 | Flat 1M rate (no surcharge) |
| [**Kimi K3.1 Pro**](https://aitoolcn.com/en/models/kimi-k3-1-pro?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Moonshot AI (Kimi) | CN | 1M | $2.00 | **$0.20** | $10.00 | **9.5** | 9.7 | 9.6 | Flat 1M rate (no surcharge) |
| [**Kimi K3.1 Thinking**](https://aitoolcn.com/en/models/kimi-k3-1-thinking?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Moonshot AI (Kimi) | CN | 1M | $2.50 | **$0.25** | $12.00 | **9.5** | 9.5 | 9.6 | Flat 1M rate (no surcharge) |
| [**Gemini 4 Neon**](https://aitoolcn.com/en/models/gemini-4-neon?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google DeepMind | US | 1M | $3.00 | **$0.15** | $15.00 | **9.5** | 9.6 | 9.5 | Flat 1M rate (no surcharge) |
| [**Claude Opus 5.5**](https://aitoolcn.com/en/models/claude-opus-5-5?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 1M | $4.00 | **$0.20** | $20.00 | **9.5** | 9.8 | 9.7 | Flat 1M rate (no surcharge) |
| [**GPT-5**](https://aitoolcn.com/en/models/gpt-5?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | OpenAI | US | 256K | $12.00 | **$1.20** | $36.00 | **9.5** | 9.6 | 9.8 | Standard tier |
| [**DeepSeek V4.1 Flash**](https://aitoolcn.com/en/models/deepseek-v4-1-flash?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | DeepSeek | CN | 1M | $0.30 | **$0.006** | $1.20 | **9.4** | 9.6 | 9.5 | MIT self-hostable |
| [**Doubao Seed 2.0 Pro**](https://aitoolcn.com/en/models/doubao-seed-2-0-pro?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | ByteDance / Volcengine | CN | 1M | $0.45 | **$0.05** | $1.60 | **9.4** | 9.2 | 9.4 | Flat 1M rate (no surcharge) |
| [**Claude Opus 4.8**](https://aitoolcn.com/en/models/claude-opus-4-8?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 1M | $5.00 | **$0.25** | $25.00 | **9.4** | 9.7 | 9.8 | Flat 1M rate (no surcharge) |
| [**Qwen4-72B**](https://aitoolcn.com/en/models/qwen4-72b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Alibaba / Qwen | CN | 1M | $0.40 | **$0.06** | $1.20 | **9.3** | 9.2 | 9.3 | Apache-2.0 self-hostable |
| [**Gemini Helium**](https://aitoolcn.com/en/models/gemini-helium?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google DeepMind | US | 1M | $1.50 | **$0.075** | $7.50 | **9.3** | 9.3 | 9.2 | Flat 1M rate (no surcharge) |
| [**Claude Sonnet 5.5**](https://aitoolcn.com/en/models/claude-sonnet-5-5?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 1M | $2.00 | **$0.10** | $10.00 | **9.3** | 9.6 | 9.3 | Flat 1M rate (no surcharge) |
| [**GPT-6.2 Sol**](https://aitoolcn.com/en/models/gpt-6-2-sol?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | OpenAI | US | 1.05M | $2.00 | **$0.10** | $10.00 | **9.3** | 9.4 | 9.3 | > 272K input triggers 2× surcharge |
| [**Qwen4-Plus**](https://aitoolcn.com/en/models/qwen4-plus?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Alibaba / Qwen | CN | 1M | $0.40 | **$0.05** | $1.20 | **9.2** | 9.1 | 9.2 | Flat 1M rate (no surcharge) |
| [**Grok 4.5**](https://aitoolcn.com/en/models/grok-4-5?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | xAI | US | 500K | $2.00 | **$0.20** | $6.00 | **9.2** | 9.4 | 9.3 | Standard tier |
| [**Tencent Hunyuan TurboS 2**](https://aitoolcn.com/en/models/hunyuan-turbos-2?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Tencent Hunyuan | CN | 512K | $0.50 | **$0.06** | $1.50 | **9.1** | 9.0 | 9.1 | Standard tier |
| [**Kimi K2.7 Code**](https://aitoolcn.com/en/models/kimi-k2-7-code?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Moonshot AI | CN | 256K | $1.20 | **$0.15** | $4.80 | **9.1** | 9.3 | 9.1 | Standard tier |
| [**Gemini 2.5 Pro**](https://aitoolcn.com/en/models/gemini-2-5-pro?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google | US | 1M | $10.00 | **$1.00** | $30.00 | **9.1** | 8.9 | 9.3 | Flat 1M rate (no surcharge) |
| [**Claude Opus 4.6**](https://aitoolcn.com/en/models/claude-opus-4-6?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Anthropic | US | 200K | $14.00 | **$1.40** | $42.00 | **9.1** | 9.1 | 9.6 | Standard tier |
| [**Tencent Hy4.1 Flash**](https://aitoolcn.com/en/models/hy4-1-flash?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Tencent Hunyuan | CN | 1M | $0.07 | **$0.003** | $0.28 | **9.0** | 9.0 | 8.8 | Tencent Hy License 1.0 ($50M/100M MAU MaaS) self-hostable |
| [**Qwen4-35B-A3B**](https://aitoolcn.com/en/models/qwen4-35b-a3b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Alibaba / Qwen | CN | 1M | $0.12 | **$0.03** | $0.36 | **9.0** | 8.8 | 8.9 | Apache-2.0 self-hostable |
| [**Gemma 4 31B**](https://aitoolcn.com/en/models/gemma-4-31b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google DeepMind | US | 256K | $0.15 | **$0.04** | $0.45 | **9.0** | 9.0 | 9.1 | Apache-2.0 self-hostable |
| [**GLM-5.2**](https://aitoolcn.com/en/models/glm-5-2?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Z.ai (Zhipu) | CN | 1M | $1.00 | **$0.10** | $3.50 | **9.0** | 9.6 | 9.4 | Flat 1M rate (no surcharge) |
| [**Gemini 4 Hydrogen**](https://aitoolcn.com/en/models/gemini-4-hydrogen?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google DeepMind | US | 1.05M | $1.50 | **$0.075** | $7.50 | **9.0** | 9.0 | 8.9 | Flat 1M rate (no surcharge) |
| [**MiniMax M3.1 Flash**](https://aitoolcn.com/en/models/minimax-m3-1-flash?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | MiniMax | CN | 1M | $0.15 | **$0.02** | $0.60 | **8.9** | 8.9 | 8.8 | Flat 1M rate (no surcharge) |
| [**Mistral Large 3**](https://aitoolcn.com/en/models/mistral-large-3?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Mistral AI | EU | 256K | $2.00 | **$0.20** | $6.00 | **8.9** | 9.1 | 9.1 | Standard tier |
| [**Muse Ember 1.1**](https://aitoolcn.com/en/models/muse-ember-1-1?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Meta | US | 1.05M | $0.07 | **$0.002** | $0.35 | **8.8** | 9.0 | 8.8 | Flat 1M rate (no surcharge) |
| [**Qwen4-Coder-32B**](https://aitoolcn.com/en/models/qwen4-coder-32b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Alibaba / Qwen | CN | 256K | $0.20 | **$0.04** | $0.60 | **8.7** | 9.5 | 9.0 | Apache-2.0 self-hostable |
| [**GLM-5.4-Air**](https://aitoolcn.com/en/models/glm-5-4-air?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Z.ai (Zhipu) | CN | 1M | $0.20 | **$0.03** | $0.60 | **8.7** | 9.0 | 8.9 | Flat 1M rate (no surcharge) |
| [**Llama 4 Maverick**](https://aitoolcn.com/en/models/llama-4-maverick?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Meta | US | 1M | $0.20 | **$0.05** | $0.60 | **8.7** | 8.7 | 8.8 | Llama 4 Community self-hostable |
| [**GLM-Z1-32B**](https://aitoolcn.com/en/models/glm-z1-32b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Z.ai (Zhipu) | CN | 128K | $0.14 | **$0.03** | $0.40 | **8.6** | 9.0 | 9.0 | MIT self-hostable |
| [**DeepSeek R1**](https://aitoolcn.com/en/models/deepseek-r1?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | DeepSeek | CN | 128K | $0.55 | **$0.14** | $2.19 | **8.6** | 8.8 | 9.1 | MIT self-hostable |
| [**Grok 3**](https://aitoolcn.com/en/models/grok-3?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | xAI | US | 128K | $8.00 | **$0.80** | $24.00 | **8.6** | 8.6 | 8.9 | Standard tier |
| [**Llama 4 Scout**](https://aitoolcn.com/en/models/llama-4-scout?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Meta | US | 10M | $0.10 | **$0.03** | $0.30 | **8.3** | 8.4 | 8.4 | Llama 4 Community self-hostable |
| [**Kimi K2**](https://aitoolcn.com/en/models/kimi-k2?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Moonshot AI | CN | 200K | $0.60 | **$0.15** | $2.50 | **8.3** | 8.2 | 8.8 | Modified MIT self-hostable |
| [**Gemma 4 9B**](https://aitoolcn.com/en/models/gemma-4-9b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Google DeepMind | US | 128K | $0.05 | **$0.01** | $0.15 | **8.1** | 8.1 | 8.2 | Apache-2.0 self-hostable |
| [**Codestral 26.05**](https://aitoolcn.com/en/models/codestral-2605?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | Mistral AI | EU | 256K | $0.30 | **$0.05** | $0.90 | **8.1** | 9.3 | 8.5 | Standard tier |
| [**Doubao 1.5 Lite**](https://aitoolcn.com/en/models/doubao-1-5-lite?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) | ByteDance / Volcengine | CN | 128K | $0.05 | **$0.01** | $0.15 | **7.9** | 7.9 | 8.1 | Standard tier |

---

## Key Late-2026 Engineering Takeaways

1. **Multi-Model Coding Router Unit Economics & DeepSeek-1214**:
   - [Copilot Fusion Max vs Sakana Code vs DeepSeek/Kimi 80/20 Coding Router Unit Economics](https://aitoolcn.com/en/compare/copilot-fusion-max-vs-sakana-code-vs-deepseek-kimi-coding-router-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026) — Terminal-Bench 4.1 cost-per-solved-task ($8.46 Fusion Max vs $5.51 Kimi K3.1 Pro, $23.71 marginal cost per extra solve).
   - [DeepSeek-V4.1-Flash-1214 Deep Dive (Ascend 950DT Co-Trained, 83.3 OSWorld V2.1, 13.1 SWE-sweep)](https://aitoolcn.com/en/compare/deepseek-v4-1-flash-1214-review-guide-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
2. **Hardware VRAM & OOM Benchmarks (RTX 4090/5090 vs Mac M4 Max)**:
   - [Single-GPU RTX 4090 (24GB) / RTX 5090 (32GB) Local LLM VRAM & tok/s Matrix](https://aitoolcn.com/en/compare/rtx-4090-5090-24gb-32gb-local-llm-benchmark-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
   - [Apple Silicon Mac M4 / M4 Max (16GB–128GB) MLX Speed & Unified Memory TCO](https://aitoolcn.com/en/compare/mac-m4-max-64gb-128gb-local-llm-benchmark-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
3. **The >272K Context Surcharge Trap**: While `GPT-6.2 Astra` and `Claude Fable 5.2` both list at `$8 input / $40 output`, OpenAI doubles input rates (`$16/1M`) and multiplies output by `1.5×` (`$60/1M`) whenever a single request exceeds `272,000` input tokens. Anthropic (`Claude Opus 5.5 / Fable 5.2`), Google (`Gemini 4`), `DeepSeek V4.1`, and `Qwen4` maintain flat pricing across the entire 1M window. ([Full Astra vs Fable 5.2 vs Carbon analysis](https://aitoolcn.com/compare/gpt-6-2-astra-vs-claude-fable-5-2-vs-gemini-4-carbon-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026))
4. **Chinese 1M Flagships Cut Agent Bills by 75%–93%**:
   - [DeepSeek V4.1 vs Qwen4-Max vs Kimi K3.1 Pro vs GLM-5.4 Benchmark](https://aitoolcn.com/en/compare/deepseek-v4-1-vs-qwen4-max-vs-kimi-k3-1-vs-glm-5-4-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
   - [MiniMax M4 (2.74T MoE, $0.05/1M cached) vs Chinese Flagships](https://aitoolcn.com/en/compare/minimax-m4-vs-deepseek-v4-1-vs-qwen4-max-vs-kimi-k3-1-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
   - [Qwen4-35B-A3B Local Deployment vs Cloud API Break-Even Math](https://aitoolcn.com/en/compare/qwen4-35b-a3b-local-vs-api-2026?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
5. **Popular Direct Head-to-Heads**:
   - [DeepSeek V4.1 vs GPT-6.2 Astra](https://aitoolcn.com/en/models/vs/deepseek-v4-1-vs-gpt-6-2-astra?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
   - [DeepSeek V4.1 vs Claude Opus 5.5](https://aitoolcn.com/en/models/vs/deepseek-v4-1-vs-claude-opus-5-5?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
   - [Qwen4-35B-A3B vs Gemma 4 31B](https://aitoolcn.com/en/models/vs/qwen4-35b-a3b-vs-gemma-4-31b?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)
   - [Qwen4-35B-A3B vs Llama 4 Maverick](https://aitoolcn.com/en/models/vs/qwen4-35b-a3b-vs-llama-4-maverick?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)

---

## Local CLI Usage

```bash
git clone https://github.com/Jack-Xiao/llm-pricing-vram-benchmarks.git
cd llm-pricing-vram-benchmarks
node scripts/calc-vram.mjs --vram 24 --context 32
```

## Data Files & License

- `data/models-2026-12.json` — Structured JSON specs, pricing, VRAM & scores
- `data/models-2026-12.csv` — Spreadsheet-ready CSV export
- Licensed under **CC-BY-4.0** — free for commercial, academic, and agentic use with attribution to **[AI Tool CN (aitoolcn.com)](https://aitoolcn.com/en/models?utm_source=github&utm_medium=oss_repo&utm_campaign=llm_benchmarks_2026)**.
