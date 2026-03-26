import type { SimulationSummary } from '../../core/types';

function formatHitRate(totalGames: number, hitCount: number): string {
  if (hitCount === 0) return 'N/A';
  return `1/${(totalGames / hitCount).toFixed(1)}`;
}

function formatProbability(totalGames: number, hitCount: number): string {
  if (totalGames === 0) return 'N/A';
  return `${((hitCount / totalGames) * 100).toFixed(2)}%`;
}

export function displayResults(summary: SimulationSummary): void {
  const { counts, totalGames, normalGames, coinIn, coinOut } = summary;
  const bonusGames = totalGames - normalGames;
  const actualDiff = coinOut - coinIn;
  const actualMachineRate = (coinOut / coinIn) * 100;
  const cherryPerfectCoinOut = coinOut + counts.stopControlMissCherryLossCoins;
  const cherryPerfectDiff = cherryPerfectCoinOut - coinIn;
  const cherryPerfectMachineRate = (cherryPerfectCoinOut / coinIn) * 100;
  const allCaughtCoinOut = coinOut + counts.stopControlMissLossCoins;
  const allCaughtDiff = allCaughtCoinOut - coinIn;
  const allCaughtMachineRate = (allCaughtCoinOut / coinIn) * 100;
  const stopControlHitCherry = counts.cherry - counts.stopControlMissCherry;
  const stopControlHitGrape = counts.grape - counts.stopControlMissGrape;
  const stopControlHitPierrot = counts.pierrot - counts.stopControlMissPierrot;
  const stopControlHitBell = counts.bell - counts.stopControlMissBell;
  const stopControlHitReplay = counts.replay - counts.stopControlMissReplay;

  console.log(`\n====================================`);
  console.log(`   🎰 Aタイプ シミュレーション結果   `);
  console.log(`====================================`);
  console.log(`総試行回数: ${totalGames.toLocaleString()} G`);
  console.log(`通常時G  : ${normalGames.toLocaleString()} G`);
  console.log(`ボーナスG: ${bonusGames.toLocaleString()} G`);
  console.log(`------------------------------------`);

  // ボーナス確率の表示（逆算 + 実確率）
  console.log(`BB回数  : ${counts.big.toLocaleString()} 回`);
  console.log(`RB回数  : ${counts.reg.toLocaleString()} 回`);
  console.log(`BB当選確率: ${formatHitRate(normalGames, counts.big)} (${formatProbability(normalGames, counts.big)})`);
  console.log(`RB当選確率: ${formatHitRate(normalGames, counts.reg)} (${formatProbability(normalGames, counts.reg)})`);
  console.log(`合算確率: ${formatHitRate(normalGames, counts.big + counts.reg)}`);

  console.log(`------------------------------------`);

  // 小役・重複の表示
  console.log(`チェリー: ${counts.cherry.toLocaleString()} 回 (${formatHitRate(normalGames, counts.cherry)})`);
  console.log(`  └ 重複: ${counts.cherryBonus.toLocaleString()} 回 (重複率: ${counts.cherry === 0 ? 'N/A' : `${((counts.cherryBonus / counts.cherry) * 100).toFixed(2)}%`})`);
  console.log(`1枚役A : ${counts.ichimaiA.toLocaleString()} 回 (${formatHitRate(normalGames, counts.ichimaiA)})`);
  console.log(`  └ チェリー重複: ${counts.ichimaiACherry.toLocaleString()} 回 (重複率: ${counts.ichimaiA === 0 ? 'N/A' : `${((counts.ichimaiACherry / counts.ichimaiA) * 100).toFixed(2)}%`})`);
  console.log(`1枚役B : ${counts.ichimaiB.toLocaleString()} 回 (${formatHitRate(normalGames, counts.ichimaiB)})`);
  console.log(`  └ チェリー重複: ${counts.ichimaiBCherry.toLocaleString()} 回 (重複率: ${counts.ichimaiB === 0 ? 'N/A' : `${((counts.ichimaiBCherry / counts.ichimaiB) * 100).toFixed(2)}%`})`);
  console.log(`ぶどう  : ${counts.grape.toLocaleString()} 回 (${formatHitRate(normalGames, counts.grape)})`);
  console.log(`ピエロ  : ${counts.pierrot.toLocaleString()} 回 (${formatHitRate(normalGames, counts.pierrot)})`);
  console.log(`ベル    : ${counts.bell.toLocaleString()} 回 (${formatHitRate(normalGames, counts.bell)})`);
  console.log(`リプレイ: ${counts.replay.toLocaleString()} 回 (${formatHitRate(normalGames, counts.replay)})`);
  console.log(`停止制御 成功: ${counts.stopControlCaught.toLocaleString()} 回`);
  console.log(`  └ 成功内訳 CHERRY : ${stopControlHitCherry.toLocaleString()} 回`);
  console.log(`  └ 成功内訳 GRAPE  : ${stopControlHitGrape.toLocaleString()} 回`);
  console.log(`  └ 成功内訳 PIERROT: ${stopControlHitPierrot.toLocaleString()} 回`);
  console.log(`  └ 成功内訳 BELL   : ${stopControlHitBell.toLocaleString()} 回`);
  console.log(`  └ 成功内訳 REPLAY : ${stopControlHitReplay.toLocaleString()} 回`);
  console.log(`停止制御 失敗: ${counts.stopControlMissed.toLocaleString()} 回`);
  console.log(`  └ 失敗内訳 CHERRY : ${counts.stopControlMissCherry.toLocaleString()} 回`);
  console.log(`  └ 失敗内訳 GRAPE  : ${counts.stopControlMissGrape.toLocaleString()} 回`);
  console.log(`  └ 失敗内訳 PIERROT: ${counts.stopControlMissPierrot.toLocaleString()} 回`);
  console.log(`  └ 失敗内訳 BELL   : ${counts.stopControlMissBell.toLocaleString()} 回`);
  console.log(`  └ 失敗内訳 REPLAY : ${counts.stopControlMissReplay.toLocaleString()} 回`);
  console.log(`停止制御ロス: -${counts.stopControlMissLossCoins.toLocaleString()} 枚`);

  console.log(`------------------------------------`);

  // 出玉関係（実績 / 取りこぼしなし仮定）
  console.log(`最終差枚(実績): ${actualDiff > 0 ? '+' : ''}${actualDiff.toLocaleString()} 枚`);
  console.log(`機械割(実績)  : ${actualMachineRate.toFixed(2)} %`);
  console.log(`最終差枚(チェリー完全): ${cherryPerfectDiff > 0 ? '+' : ''}${cherryPerfectDiff.toLocaleString()} 枚`);
  console.log(`機械割(チェリー完全)  : ${cherryPerfectMachineRate.toFixed(2)} %`);
  console.log(`最終差枚(全成功): ${allCaughtDiff > 0 ? '+' : ''}${allCaughtDiff.toLocaleString()} 枚`);
  console.log(`機械割(全成功)  : ${allCaughtMachineRate.toFixed(2)} %`);
  console.log(`====================================\n`);
}
