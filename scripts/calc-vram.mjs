#!/usr/bin/env node
/**
 * Quick terminal VRAM & monthly API cost checker powered by data/models-2026-12.json
 * Full interactive web version: https://aitoolcn.com/en/calculators/local-llm-vram
 *
 * Usage:
 *   node scripts/calc-vram.mjs --vram 24 --context 32
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataset = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "data", "models-2026-12.json"), "utf8")
);

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? Number(args[idx + 1]) : fallback;
};

const vramGB = getArg("--vram", 24);
const contextK = getArg("--context", 32);

console.log(`\n=== Open-Weight LLM Fit for ${vramGB}GB VRAM @ ${contextK}K Context ===\n`);

for (const m of dataset.models.filter((x) => x.is_open_weight && x.vram_gb?.q4_k_m)) {
  const weights = m.vram_gb.q4_k_m;
  const kv = ((contextK / 100) * (m.vram_gb.kv_per_100k_gb || 2.5));
  const total = Number((weights + kv + 1.4).toFixed(1));
  const status =
    contextK > m.context_window_k
      ? "EXCEEDS MAX CTX"
      : total <= vramGB * 0.86
        ? "RUNS SMOOTHLY"
        : total <= vramGB
          ? "TIGHT FIT"
          : "OOM";
  console.log(
    `${status.padEnd(16)} | ${m.name.padEnd(22)} | Req: ${String(total + " GB").padEnd(9)} | ${m.license}`
  );
}

console.log("\nInteractive Web Calculators (with Q8/BF16, Apple Silicon tok/s & 80/20 API routing):");
console.log("  -> VRAM Sizing: https://aitoolcn.com/en/calculators/local-llm-vram");
console.log("  -> API Cost:    https://aitoolcn.com/en/calculators/api-cost\n");
