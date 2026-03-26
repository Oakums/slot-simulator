import { describe, expect, it, vi } from 'vitest';
import { displayResults } from './display';

describe('displayResults', () => {
  it('prints summary lines including key metrics', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    displayResults({
      totalGames: 100,
      normalGames: 70,
      coinIn: 300,
      coinOut: 330,
      counts: {
        big: 1,
        reg: 1,
        cherry: 3,
        cherryBonus: 1,
        ichimaiA: 2,
        ichimaiB: 1,
        ichimaiACherry: 1,
        ichimaiBCherry: 1,
        grape: 4,
        pierrot: 2,
        bell: 5,
        replay: 6,
        stopControlCaught: 10,
        stopControlMissed: 2,
        stopControlMissCherry: 1,
        stopControlMissGrape: 0,
        stopControlMissPierrot: 0,
        stopControlMissBell: 1,
        stopControlMissReplay: 0,
        stopControlMissCherryLossCoins: 4,
        stopControlMissLossCoins: 18,
        bonusGames: 48,
      },
    });

    const joined = logSpy.mock.calls.flat().join('\n');
    expect(joined).toContain('総試行回数: 100 G');
    expect(joined).toContain('通常時G  : 70 G');
    expect(joined).toContain('ボーナスG: 30 G');
    expect(joined).toContain('BB回数  : 1 回');
    expect(joined).toContain('RB回数  : 1 回');
    expect(joined).toContain('BB当選確率: 1/70.0 (1.43%)');
    expect(joined).toContain('RB当選確率: 1/70.0 (1.43%)');
    expect(joined).toContain('チェリー: 3 回');
    expect(joined).toContain('1枚役A : 2 回');
    expect(joined).toContain('  └ チェリー重複: 1 回 (重複率: 50.00%)');
    expect(joined).toContain('1枚役B : 1 回');
    expect(joined).toContain('  └ チェリー重複: 1 回 (重複率: 100.00%)');
    expect(joined).toContain('ピエロ  : 2 回');
    expect(joined).toContain('ベル    : 5 回');
    expect(joined).toContain('リプレイ: 6 回');
    expect(joined).toContain('停止制御 成功: 10 回');
    expect(joined).toContain('  └ 成功内訳 CHERRY : 2 回');
    expect(joined).toContain('  └ 成功内訳 GRAPE  : 4 回');
    expect(joined).toContain('  └ 成功内訳 PIERROT: 2 回');
    expect(joined).toContain('  └ 成功内訳 BELL   : 4 回');
    expect(joined).toContain('  └ 成功内訳 REPLAY : 6 回');
    expect(joined).toContain('停止制御 失敗: 2 回');
    expect(joined).toContain('  └ 失敗内訳 CHERRY : 1 回');
    expect(joined).toContain('  └ 失敗内訳 BELL   : 1 回');
    expect(joined).toContain('停止制御ロス: -18 枚');
    expect(joined).toContain('最終差枚(実績): +30 枚');
    expect(joined).toContain('機械割(実績)  : 110.00 %');
    expect(joined).toContain('最終差枚(チェリー完全): +34 枚');
    expect(joined).toContain('機械割(チェリー完全)  : 111.33 %');
    expect(joined).toContain('最終差枚(全成功): +48 枚');
    expect(joined).toContain('機械割(全成功)  : 116.00 %');

    logSpy.mockRestore();
  });

  it('shows N/A for zero-hit rates', () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);

    displayResults({
      totalGames: 100,
      normalGames: 0,
      coinIn: 300,
      coinOut: 300,
      counts: {
        big: 0,
        reg: 0,
        cherry: 0,
        cherryBonus: 0,
        ichimaiA: 0,
        ichimaiB: 0,
        ichimaiACherry: 0,
        ichimaiBCherry: 0,
        grape: 0,
        pierrot: 0,
        bell: 0,
        replay: 0,
        stopControlCaught: 0,
        stopControlMissed: 0,
        stopControlMissCherry: 0,
        stopControlMissGrape: 0,
        stopControlMissPierrot: 0,
        stopControlMissBell: 0,
        stopControlMissReplay: 0,
        stopControlMissCherryLossCoins: 0,
        stopControlMissLossCoins: 0,
        bonusGames: 0,
      },
    });

    const joined = logSpy.mock.calls.flat().join('\n');
    expect(joined).toContain('BB回数  : 0 回');
    expect(joined).toContain('RB回数  : 0 回');
    expect(joined).toContain('BB当選確率: N/A (N/A)');
    expect(joined).toContain('RB当選確率: N/A (N/A)');
    expect(joined).toContain('合算確率: N/A');
    expect(joined).toContain('  └ 成功内訳 CHERRY : 0 回');
    expect(joined).toContain('重複率: N/A');

    logSpy.mockRestore();
  });
});
