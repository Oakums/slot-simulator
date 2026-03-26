import { describe, expect, it } from 'vitest';
import { BonusManager } from '../bonus/BonusManager';
import type { LotteryResult } from '../../core/types';
import { createInitialCounts } from './createInitialCounts';
import { applyLotteryResult } from './applyLotteryResult';

describe('applyLotteryResult', () => {
  it('applies CHERRY payout and increments cherry count', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'CHERRY' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 4, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.cherry).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.grape).toBe(0);
  });

  it('applies GRAPE payout and increments grape count', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'GRAPE' };

    const delta = applyLotteryResult(result, counts, manager, 2, 100);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 14, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.grape).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.cherry).toBe(0);
  });

  it('applies PIERROT payout and increments pierrot count', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'PIERROT' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 10, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.pierrot).toBe(1);
    expect(counts.bell).toBe(0);
  });

  it('applies BELL payout and increments bell count', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'BELL' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 14, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.bell).toBe(1);
    expect(counts.pierrot).toBe(0);
  });

  it('increments replay count on REPLAY', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'REPLAY' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 3, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.replay).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
  });

  it('marks miss and pays 0 when stop control fails', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'BELL' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100, () => false);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 0, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.bell).toBe(1);
    expect(counts.stopControlCaught).toBe(0);
    expect(counts.stopControlMissed).toBe(1);
    expect(counts.stopControlMissBell).toBe(1);
    expect(counts.stopControlMissCherryLossCoins).toBe(0);
    expect(counts.stopControlMissLossCoins).toBe(14);
  });

  it('always catches GRAPE even when stop control callback returns false', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'GRAPE' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100, () => false);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 8, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.grape).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.stopControlMissed).toBe(0);
    expect(counts.stopControlMissGrape).toBe(0);
  });

  it('always catches REPLAY even when stop control callback returns false', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'NONE', reason: 'REPLAY' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100, () => false);

    expect(delta).toEqual({ coinInDelta: 0, coinOutDelta: 3, normalGamesDelta: 0, bonusGamesDelta: 0 });
    expect(counts.replay).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.stopControlMissed).toBe(0);
    expect(counts.stopControlMissReplay).toBe(0);
  });

  it('applies BB result with full bonus consumption and counters', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'CHERRY' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 284, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.big).toBe(1);
    expect(counts.cherry).toBe(1);
    expect(counts.cherryBonus).toBe(1);
    expect(counts.ichimaiA).toBe(0);
    expect(counts.ichimaiB).toBe(0);
    expect(counts.ichimaiACherry).toBe(0);
    expect(counts.ichimaiBCherry).toBe(0);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.bonusGames).toBe(20);
    expect(manager.state).toBe('NORMAL');
  });

  it('applies ICHIMAI_A overlap BIG with 1-coin payout and bonus', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'ICHIMAI_A' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 281, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.big).toBe(1);
    expect(counts.ichimaiA).toBe(1);
    expect(counts.ichimaiB).toBe(0);
    expect(counts.ichimaiACherry).toBe(0);
    expect(counts.ichimaiBCherry).toBe(0);
    expect(counts.bonusGames).toBe(20);
    expect(manager.state).toBe('NORMAL');
  });

  it('applies ICHIMAI_B overlap BIG with 1-coin payout and bonus', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'ICHIMAI_B' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 281, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.big).toBe(1);
    expect(counts.ichimaiA).toBe(0);
    expect(counts.ichimaiB).toBe(1);
    expect(counts.ichimaiACherry).toBe(0);
    expect(counts.ichimaiBCherry).toBe(0);
    expect(counts.bonusGames).toBe(20);
    expect(manager.state).toBe('NORMAL');
  });

  it('applies ICHIMAI_A+CHERRY overlap BIG with 1-coin payout and cherry overlap counters', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'ICHIMAI_A_CHERRY' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 282, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.big).toBe(1);
    expect(counts.ichimaiA).toBe(1);
    expect(counts.ichimaiACherry).toBe(1);
    expect(counts.cherry).toBe(1);
    expect(counts.cherryBonus).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.bonusGames).toBe(20);
    expect(manager.state).toBe('NORMAL');
  });

  it('applies ICHIMAI_B+CHERRY overlap BIG with 1-coin payout and cherry overlap counters', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'ICHIMAI_B_CHERRY' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 282, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.big).toBe(1);
    expect(counts.ichimaiB).toBe(1);
    expect(counts.ichimaiBCherry).toBe(1);
    expect(counts.cherry).toBe(1);
    expect(counts.cherryBonus).toBe(1);
    expect(counts.stopControlCaught).toBe(1);
    expect(counts.bonusGames).toBe(20);
    expect(manager.state).toBe('NORMAL');
  });

  it('pays 0 for ICHIMAI_A when stop control cannot capture the role', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'ICHIMAI_A' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100, () => false);

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 280, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.ichimaiA).toBe(1);
  });

  it('falls back to ICHIMAI_A payout when CHERRY misses in overlap', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'ICHIMAI_A_CHERRY' };

    const delta = applyLotteryResult(
      result,
      counts,
      manager,
      3,
      100,
      (flag) => flag === 'ICHIMAI_A',
    );

    expect(delta).toEqual({ coinInDelta: 40, coinOutDelta: 281, normalGamesDelta: 0, bonusGamesDelta: 20 });
    expect(counts.stopControlMissCherry).toBe(1);
    expect(counts.stopControlMissCherryLossCoins).toBe(2);
    expect(counts.stopControlMissLossCoins).toBe(2);
  });

  it('applies RB result with full bonus consumption and counters', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'REG', reason: 'SOLO' };

    const delta = applyLotteryResult(result, counts, manager, 3, 100);

    expect(delta).toEqual({ coinInDelta: 16, coinOutDelta: 112, normalGamesDelta: 0, bonusGamesDelta: 8 });
    expect(counts.reg).toBe(1);
    expect(counts.cherry).toBe(0);
    expect(counts.cherryBonus).toBe(0);
    expect(counts.bonusGames).toBe(8);
    expect(manager.state).toBe('NORMAL');
  });

  it('caps bonus consumption by remaining games', () => {
    const counts = createInitialCounts();
    const manager = new BonusManager();
    const result: LotteryResult = { type: 'BIG', reason: 'SOLO' };

    const delta = applyLotteryResult(result, counts, manager, 3, 2);

    expect(delta).toEqual({ coinInDelta: 4, coinOutDelta: 28, normalGamesDelta: 0, bonusGamesDelta: 2 });
    expect(counts.big).toBe(1);
    expect(counts.bonusGames).toBe(2);
    expect(manager.state).toBe('BB_CONTINUOUS');
    expect(manager.jacCount).toBe(3);
    expect(manager.remainingPay).toBe(10);
  });
});
