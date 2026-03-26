import { describe, expect, it } from 'vitest';
import { BonusManager } from './BonusManager';

describe('BonusManager', () => {
  it('initializes BB with 3 JAC and remainingPay 12', () => {
    const manager = new BonusManager();

    manager.startBonus('BB');

    expect(manager.state).toBe('BB_CONTINUOUS');
    expect(manager.jacCount).toBe(3);
    expect(manager.remainingPay).toBe(12);
  });

  it('moves to next JAC after 12 bonus games', () => {
    const manager = new BonusManager();
    manager.startBonus('BB');

    for (let i = 0; i < 12; i++) {
      manager.playOneBonusGame();
    }

    expect(manager.state).toBe('BB_CONTINUOUS');
    expect(manager.jacCount).toBe(2);
    expect(manager.remainingPay).toBe(12);
  });

  it('consumes full BB and returns to NORMAL', () => {
    const manager = new BonusManager();
    manager.startBonus('BB');

    const result = manager.consumeAll();

    expect(result).toEqual({
      coinIn: 40,
      coinOut: 280,
      bonusGames: 20,
    });
    expect(manager.state).toBe('NORMAL');
    expect(manager.jacCount).toBe(0);
    expect(manager.remainingPay).toBe(0);
  });

  it('consumes full RB and returns to NORMAL', () => {
    const manager = new BonusManager();
    manager.startBonus('RB');

    const result = manager.consumeAll();

    expect(result).toEqual({
      coinIn: 16,
      coinOut: 112,
      bonusGames: 8,
    });
    expect(manager.state).toBe('NORMAL');
    expect(manager.jacCount).toBe(0);
    expect(manager.remainingPay).toBe(0);
  });

  it('consumes bonus partially when max game cap is set', () => {
    const manager = new BonusManager();
    manager.startBonus('BB');

    const result = manager.consumeUpTo(2);

    expect(result).toEqual({
      coinIn: 4,
      coinOut: 28,
      bonusGames: 2,
    });
    expect(manager.state).toBe('BB_CONTINUOUS');
    expect(manager.jacCount).toBe(3);
    expect(manager.remainingPay).toBe(10);
  });

  it('throws when bonus game is played while NORMAL', () => {
    const manager = new BonusManager();

    expect(() => manager.playOneBonusGame()).toThrow('Bonus is not active.');
  });
});
