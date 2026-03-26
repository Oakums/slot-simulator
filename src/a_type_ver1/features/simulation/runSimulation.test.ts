import { describe, expect, it } from 'vitest';
import { TOTAL_GAMES } from '../../core/config';
import type { LotteryResult, OneCoinBonusAlignResult } from '../../core/types';
import { runSimulation } from './runSimulation';

function sequenceLottery(results: LotteryResult[]): () => LotteryResult {
  let index = 0;
  return () => {
    const result = results[index];
    if (!result) {
      throw new Error('Lottery sequence exhausted.');
    }
    index += 1;
    return result;
  };
}

function sequenceOneCoinAlign(results: OneCoinBonusAlignResult[]): () => OneCoinBonusAlignResult {
  let index = 0;
  return () => {
    const result = results[index];
    if (!result) {
      throw new Error('One-coin align sequence exhausted.');
    }
    index += 1;
    return result;
  };
}

describe('runSimulation', () => {
  it('computes deterministic summary for mixed outcomes (coinBet=3)', () => {
    const lotteryFn = sequenceLottery([
      { type: 'NONE', reason: 'CHERRY' },
      { type: 'NONE', reason: 'GRAPE' },
      { type: 'NONE', reason: 'PIERROT' },
      { type: 'NONE', reason: 'BELL' },
      { type: 'BIG', reason: 'SOLO' },
      { type: 'REG', reason: 'CHERRY' },
      { type: 'NONE', reason: 'HAZURE' },
    ]);

    const summary = runSimulation({
      totalGames: 7,
      coinBet: 3,
      lotteryFn,
      oneCoinBonusAlignLotteryFn: sequenceOneCoinAlign([{ reason: 'HAZURE' }]),
      isCaughtByStopControlFn: () => true,
    });

    expect(summary.totalGames).toBe(7);
    expect(summary.normalGames).toBe(6);
    expect(summary.coinIn).toBe(18);
    expect(summary.coinOut).toBe(50);
    expect(summary.counts).toEqual({
      big: 1,
      reg: 0,
      cherry: 1,
      cherryBonus: 0,
      ichimaiA: 0,
      ichimaiB: 0,
      ichimaiACherry: 0,
      ichimaiBCherry: 0,
      grape: 1,
      pierrot: 1,
      bell: 1,
      replay: 0,
      stopControlCaught: 4,
      stopControlMissed: 0,
      stopControlMissCherry: 0,
      stopControlMissGrape: 0,
      stopControlMissPierrot: 0,
      stopControlMissBell: 0,
      stopControlMissReplay: 0,
      stopControlMissCherryLossCoins: 0,
      stopControlMissLossCoins: 0,
      bonusGames: 1,
    });
  });

  it('keeps one-coin alignment until child role stops', () => {
    const lotteryFn = sequenceLottery([{ type: 'BIG', reason: 'SOLO' }]);
    const oneCoinBonusAlignLotteryFn = sequenceOneCoinAlign([
      { reason: 'GRAPE' },
      { reason: 'REPLAY' },
      { reason: 'BELL' },
      { reason: 'HAZURE' },
    ]);

    const summary = runSimulation({
      totalGames: 6,
      coinBet: 3,
      lotteryFn,
      oneCoinBonusAlignLotteryFn,
      isCaughtByStopControlFn: () => true,
    });

    expect(summary.totalGames).toBe(6);
    expect(summary.normalGames).toBe(5);
    expect(summary.coinIn).toBe(9);
    expect(summary.coinOut).toBe(37);
    expect(summary.counts.big).toBe(1);
    expect(summary.counts.grape).toBe(1);
    expect(summary.counts.replay).toBe(1);
    expect(summary.counts.bell).toBe(1);
    expect(summary.counts.stopControlCaught).toBe(3);
    expect(summary.counts.stopControlMissed).toBe(0);
    expect(summary.counts.stopControlMissCherryLossCoins).toBe(0);
    expect(summary.counts.stopControlMissLossCoins).toBe(0);
    expect(summary.counts.bonusGames).toBe(1);
  });

  it('uses 2-coin payout values for CHERRY and GRAPE', () => {
    const lotteryFn = sequenceLottery([
      { type: 'NONE', reason: 'CHERRY' },
      { type: 'NONE', reason: 'GRAPE' },
    ]);

    const summary = runSimulation({
      totalGames: 2,
      coinBet: 2,
      lotteryFn,
      isCaughtByStopControlFn: () => true,
    });

    expect(summary.coinIn).toBe(4);
    expect(summary.coinOut).toBe(18);
    expect(summary.normalGames).toBe(2);
    expect(summary.counts.cherry).toBe(1);
    expect(summary.counts.grape).toBe(1);
    expect(summary.counts.ichimaiA).toBe(0);
    expect(summary.counts.ichimaiB).toBe(0);
    expect(summary.counts.ichimaiACherry).toBe(0);
    expect(summary.counts.ichimaiBCherry).toBe(0);
    expect(summary.counts.pierrot).toBe(0);
    expect(summary.counts.bell).toBe(0);
    expect(summary.counts.replay).toBe(0);
    expect(summary.counts.stopControlCaught).toBe(2);
    expect(summary.counts.stopControlMissed).toBe(0);
    expect(summary.counts.stopControlMissCherryLossCoins).toBe(0);
    expect(summary.counts.stopControlMissLossCoins).toBe(0);
  });

  it('counts stop-control misses and reduces payout for stoppable roles', () => {
    const lotteryFn = sequenceLottery([
      { type: 'NONE', reason: 'CHERRY' },
      { type: 'NONE', reason: 'BELL' },
    ]);

    const summary = runSimulation({
      totalGames: 2,
      coinBet: 3,
      lotteryFn,
      isCaughtByStopControlFn: () => false,
    });

    expect(summary.coinIn).toBe(6);
    expect(summary.coinOut).toBe(0);
    expect(summary.counts.cherry).toBe(1);
    expect(summary.counts.bell).toBe(1);
    expect(summary.counts.stopControlCaught).toBe(0);
    expect(summary.counts.stopControlMissed).toBe(2);
    expect(summary.counts.stopControlMissCherry).toBe(1);
    expect(summary.counts.stopControlMissBell).toBe(1);
    expect(summary.counts.stopControlMissCherryLossCoins).toBe(4);
    expect(summary.counts.stopControlMissLossCoins).toBe(18);
  });

  it('works with default options and returns valid summary shape', () => {
    const summary = runSimulation();

    expect(summary.totalGames).toBe(TOTAL_GAMES);
    expect(summary.normalGames).toBeLessThanOrEqual(TOTAL_GAMES);
    expect(summary.coinIn).toBeGreaterThanOrEqual(TOTAL_GAMES * 2);
    expect(summary.coinIn).toBeLessThanOrEqual(TOTAL_GAMES * 3);
    expect(summary.coinOut).toBeGreaterThanOrEqual(0);
    expect(summary.counts.big + summary.counts.reg).toBeLessThanOrEqual(TOTAL_GAMES);
    expect(summary.counts.cherryBonus).toBeLessThanOrEqual(summary.counts.cherry);
  });
});
