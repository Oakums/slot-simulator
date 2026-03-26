import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { SlotSetting } from './src/a_type_ver1/core/config';
import { runSimulation } from './src/a_type_ver1/features/simulation/runSimulation';

type CliOptions = {
  runs: number;
  setting: SlotSetting;
  outputPrefix: string;
};

type TrialResult = {
  run: number;
  setting: SlotSetting;
  totalGames: number;
  coinIn: number;
  coinOut: number;
  netCoin: number;
  payoutPct: number;
};

type SummaryStats = {
  runs: number;
  min: number;
  max: number;
  mean: number;
  median: number;
  stddev: number;
};

function parsePositiveInt(value: string | undefined, name: string, defaultValue: number): number {
  if (value === undefined) {
    return defaultValue;
  }

  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Invalid ${name}: "${value}". Use a positive integer.`);
  }

  return parsed;
}

function parseSetting(value: string | undefined): SlotSetting {
  if (value === undefined) {
    return 1;
  }

  const parsed = Number.parseInt(value, 10);
  if (parsed >= 1 && parsed <= 6) {
    return parsed as SlotSetting;
  }

  throw new Error(`Invalid setting: "${value}". Use 1 to 6.`);
}

function parseCliArgs(argv: string[]): CliOptions {
  let runsArg: string | undefined;
  let settingArg: string | undefined;
  let outputPrefix = 'a_type_diff_coin';

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];

    if (arg === '--runs' && next !== undefined) {
      runsArg = next;
      i += 1;
    } else if (arg === '--setting' && next !== undefined) {
      settingArg = next;
      i += 1;
    } else if (arg === '--out' && next !== undefined) {
      outputPrefix = next;
      i += 1;
    }
  }

  return {
    runs: parsePositiveInt(runsArg, 'runs', 30),
    setting: parseSetting(settingArg),
    outputPrefix,
  };
}

function calculateSummary(results: TrialResult[]): SummaryStats {
  const values = results.map((r) => r.netCoin).sort((a, b) => a - b);
  const runs = values.length;

  if (runs === 0) {
    return {
      runs: 0,
      min: 0,
      max: 0,
      mean: 0,
      median: 0,
      stddev: 0,
    };
  }

  const min = values[0] ?? 0;
  const max = values[runs - 1] ?? 0;
  const mean = values.reduce((sum, x) => sum + x, 0) / runs;
  let median = 0;
  if (runs % 2 === 1) {
    median = values[Math.floor(runs / 2)] ?? 0;
  } else {
    median = ((values[runs / 2 - 1] ?? 0) + (values[runs / 2] ?? 0)) / 2;
  }

  const variance = values.reduce((sum, x) => sum + (x - mean) ** 2, 0) / runs;

  return {
    runs,
    min,
    max,
    mean,
    median,
    stddev: Math.sqrt(variance),
  };
}

function toCsv(results: TrialResult[]): string {
  const header = 'run,setting,totalGames,coinIn,coinOut,netCoin,payoutPct';
  const rows = results.map((r) =>
    [r.run, r.setting, r.totalGames, r.coinIn, r.coinOut, r.netCoin, r.payoutPct.toFixed(4)].join(','),
  );
  return [header, ...rows].join('\n');
}

function createHistogramSvg(results: TrialResult[], summary: SummaryStats, title: string): string {
  const values = results.map((r) => r.netCoin);
  const positiveCount = values.filter((v) => v > 0).length;
  const positiveRatePct = values.length === 0 ? 0 : (positiveCount / values.length) * 100;
  const width = 960;
  const height = 540;
  const margin = { top: 60, right: 30, bottom: 70, left: 70 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  // 収支比較を0基準で見やすくするため、レンジは常に0中心の対称軸にする。
  const maxAbs = Math.max(Math.abs(rawMin), Math.abs(rawMax), 1);
  const min = -maxAbs;
  const max = maxAbs;
  const span = Math.max(1, max - min);
  const binCount = Math.min(16, Math.max(6, Math.round(Math.sqrt(values.length))));
  const binSize = span / binCount;

  const bins = Array.from({ length: binCount }, (_, i) => {
    const start = min + binSize * i;
    const end = i === binCount - 1 ? max + 1e-9 : start + binSize;
    return { start, end, count: 0 };
  });

  for (const value of values) {
    const idx = Math.min(binCount - 1, Math.floor((value - min) / Math.max(binSize, 1e-9)));
    const bin = bins[idx];
    if (bin !== undefined) {
      bin.count += 1;
    }
  }

  const maxCount = Math.max(1, ...bins.map((b) => b.count));
  const barGap = 4;
  const barW = chartW / binCount - barGap;
  const zeroInRange = true;
  const zeroX = margin.left + ((0 - min) / Math.max(span, 1e-9)) * chartW;

  const bars = bins
    .map((bin, i) => {
      const x = margin.left + i * (barW + barGap);
      const h = (bin.count / maxCount) * chartH;
      const y = margin.top + chartH - h;
      const label = `${Math.round(bin.start)}-${Math.round(bin.end)}`;
      return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${barW.toFixed(2)}" height="${h.toFixed(2)}" fill="#1f6feb" opacity="0.85" />
<text x="${(x + barW / 2).toFixed(2)}" y="${(margin.top + chartH + 16).toFixed(2)}" font-size="9" text-anchor="middle" fill="#333">${label}</text>
<text x="${(x + barW / 2).toFixed(2)}" y="${(y - 4).toFixed(2)}" font-size="10" text-anchor="middle" fill="#333">${bin.count}</text>`;
    })
    .join('\n');

  const zeroLine = zeroInRange
    ? `<line x1="${zeroX.toFixed(2)}" y1="${margin.top}" x2="${zeroX.toFixed(2)}" y2="${
        margin.top + chartH
      }" stroke="#d1242f" stroke-width="2" stroke-dasharray="6 4" />
<text x="${(zeroX + 6).toFixed(2)}" y="${(margin.top + 14).toFixed(2)}" font-size="11" font-family="sans-serif" fill="#d1242f">±0ライン</text>`
    : `<text x="${(margin.left + chartW - 4).toFixed(2)}" y="${(margin.top + 14).toFixed(2)}" text-anchor="end" font-size="11" font-family="sans-serif" fill="#d1242f">±0ラインはレンジ外</text>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="#ffffff" />
  <text x="${width / 2}" y="30" text-anchor="middle" font-size="20" font-family="sans-serif" fill="#111">${title}</text>
  <text x="${width / 2}" y="50" text-anchor="middle" font-size="13" font-family="sans-serif" fill="#444">runs=${summary.runs}, min=${summary.min}, max=${summary.max}, mean=${summary.mean.toFixed(2)}, median=${summary.median.toFixed(2)}, sd=${summary.stddev.toFixed(2)}, plus=${positiveCount}/${values.length} (${positiveRatePct.toFixed(2)}%)</text>

  <line x1="${margin.left}" y1="${margin.top + chartH}" x2="${margin.left + chartW}" y2="${margin.top + chartH}" stroke="#333" />
  <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + chartH}" stroke="#333" />

  ${zeroLine}

  ${bars}

  <text x="${width / 2}" y="${height - 10}" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#333">差枚レンジ（bin）</text>
  <text x="18" y="${margin.top + chartH / 2}" transform="rotate(-90 18 ${margin.top + chartH / 2})" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#333">試行数</text>
</svg>`;
}

function main(): void {
  const options = parseCliArgs(process.argv.slice(2));

  const results: TrialResult[] = [];
  for (let run = 1; run <= options.runs; run += 1) {
    // totalGamesはconfig側の既定値をそのまま使う。
    const summary = runSimulation({ setting: options.setting });
    const netCoin = summary.coinOut - summary.coinIn;
    const payoutPct = summary.coinIn === 0 ? 0 : (summary.coinOut / summary.coinIn) * 100;

    results.push({
      run,
      setting: options.setting,
      totalGames: summary.totalGames,
      coinIn: summary.coinIn,
      coinOut: summary.coinOut,
      netCoin,
      payoutPct,
    });
  }

  const stats = calculateSummary(results);
  const csv = toCsv(results);
  const svg = createHistogramSvg(results, stats, `A-Type 差枚ヒストグラム (setting ${options.setting})`);

  const csvPath = resolve(`${options.outputPrefix}.csv`);
  const jsonPath = resolve(`${options.outputPrefix}.json`);
  const svgPath = resolve(`${options.outputPrefix}.svg`);

  writeFileSync(csvPath, csv, 'utf-8');
  writeFileSync(jsonPath, JSON.stringify({ options, stats, results }, null, 2), 'utf-8');
  writeFileSync(svgPath, svg, 'utf-8');

  console.log('=== Diff Coin Stats ===');
  console.log(`runs: ${stats.runs}`);
  console.log(`setting: ${options.setting}`);
  console.log(`min: ${stats.min}`);
  console.log(`max: ${stats.max}`);
  console.log(`mean: ${stats.mean.toFixed(2)}`);
  console.log(`median: ${stats.median.toFixed(2)}`);
  console.log(`stddev: ${stats.stddev.toFixed(2)}`);
  console.log(`CSV: ${csvPath}`);
  console.log(`JSON: ${jsonPath}`);
  console.log(`SVG: ${svgPath}`);
}

main();
